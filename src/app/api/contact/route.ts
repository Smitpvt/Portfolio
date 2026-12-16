import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/utils";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  company?: string;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without sending email
  if ((body.company ?? "").trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || !email || !subject || message.length < 10) {
    return NextResponse.json(
      { error: "Please fill in all fields (message min 10 characters)." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const brevoKey = (
    process.env.BREVO_API_KEY ||
    process.env.Brevo ||
    process.env.BREVO
  )?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();

  if (!brevoKey && !resendKey) {
    return NextResponse.json(
      {
        error:
          "Email service not configured yet. Add BREVO_API_KEY or RESEND_API_KEY in .env.local.",
      },
      { status: 503 },
    );
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.emailPlaceholder;
  const textContent = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;

  try {
    if (brevoKey) {
      const senderEmail = process.env.CONTACT_FROM_EMAIL?.trim() || toEmail;
      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": brevoKey,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          sender: { name: "Portfolio Contact", email: senderEmail },
          to: [{ email: toEmail }],
          replyTo: { email, name },
          subject: `[Portfolio] ${subject}`,
          textContent,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Failed to deliver message via Brevo." },
          { status: 502 },
        );
      }

      return NextResponse.json({ sent: true });
    }

    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Portfolio Contact <onboarding@resend.dev>";

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: textContent,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to deliver message." },
        { status: 502 },
      );
    }

    return NextResponse.json({ sent: true });
  } catch {
    return NextResponse.json(
      { error: "Email service unavailable." },
      { status: 500 },
    );
  }
}

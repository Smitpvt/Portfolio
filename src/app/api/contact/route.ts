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

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { fallback: true, error: "Email service not configured." },
      { status: 503 },
    );
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.emailPlaceholder;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { fallback: true, error: "Failed to deliver message." },
        { status: 502 },
      );
    }

    return NextResponse.json({ sent: true });
  } catch {
    return NextResponse.json(
      { fallback: true, error: "Email service unavailable." },
      { status: 500 },
    );
  }
}

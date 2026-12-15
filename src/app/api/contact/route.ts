import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/utils";

/**
 * Contact form → email via Resend's HTTP API (no SDK needed).
 *
 * Env vars (set in .env.local / Vercel):
 *   RESEND_API_KEY      required to send; without it the route answers 503 and
 *                       the form falls back to opening the visitor's mail app
 *   CONTACT_TO_EMAIL    optional, defaults to SITE_CONFIG.emailPlaceholder
 *   CONTACT_FROM_EMAIL  optional, defaults to Resend's shared test sender
 *                       (which can only deliver to your own Resend account email;
 *                       verify a domain in Resend to send from your own address)
 */

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const rateLimitMap = new Map<string, number[]>();

const LIMITS = { name: 80, email: 120, subject: 140, message: 4000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
  return createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

function hasUpstash(): boolean {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
}

async function isRateLimitedUpstash(key: string): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL!;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;
  const redisKey = `portfolio:contact_rl:${key}`;
  const res = await fetch(`${url}/incr/${redisKey}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Upstash INCR failed");
  const data = (await res.json()) as { result?: number };
  const count = typeof data.result === "number" ? data.result : 0;
  if (count === 1) {
    await fetch(`${url}/expire/${redisKey}/${Math.round(RATE_LIMIT_WINDOW_MS / 1000)}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
  }
  return count > RATE_LIMIT_MAX;
}

function isRateLimitedMemory(key: string): boolean {
  const now = Date.now();
  const recent = (rateLimitMap.get(key) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(key, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(key, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function field(body: Record<string, unknown>, key: string): string {
  const value = body[key];
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Email sending is not configured.", fallback: true },
      { status: 503 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field
  if (field(body, "company")) {
    return NextResponse.json({ ok: true });
  }

  const name = field(body, "name");
  const email = field(body, "email");
  const subject = field(body, "subject");
  const message = field(body, "message");

  if (
    !name ||
    !subject ||
    message.length < 10 ||
    !EMAIL_RE.test(email) ||
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    subject.length > LIMITS.subject ||
    message.length > LIMITS.message
  ) {
    return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });
  }

  const key = getRateLimitKey(request);
  let limited: boolean;
  try {
    limited = hasUpstash() ? await isRateLimitedUpstash(key) : isRateLimitedMemory(key);
  } catch {
    limited = isRateLimitedMemory(key);
  }
  if (limited) {
    return NextResponse.json(
      { error: "Too many messages. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.emailPlaceholder;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  // Strip line breaks so a visitor can't inject extra headers into the subject
  const safeSubject = `[portfolio] ${subject.replace(/[\r\n]+/g, " ")}`;

  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6;color:#111">
      <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <hr style="border:none;border-top:1px solid #ddd" />
      <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
    </div>`;
  const text = `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: safeSubject,
        html,
        text,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Resend error", res.status, await res.text().catch(() => ""));
      return NextResponse.json(
        { error: "Couldn't send right now.", fallback: true },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Resend request failed", error);
    return NextResponse.json(
      { error: "Couldn't send right now.", fallback: true },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

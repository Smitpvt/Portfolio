import { NextRequest, NextResponse } from "next/server";
import { createHash, randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";

export interface StoredNote {
  id: string;
  text: string;
  createdAt: string;
  status: "approved" | "pending";
}

const LOCAL_NOTES_PATH = path.join(process.cwd(), ".notes-store.json");
const REDIS_NOTES_KEY = "portfolio:visitor_notes";
const MAX_NOTE_LENGTH = 120;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;

// Notes are held for review by default. Set NOTES_AUTO_APPROVE=true to publish
// notes that pass the blocklist immediately.
const AUTO_APPROVE = process.env.NOTES_AUTO_APPROVE === "true";

// In-memory fallback rate limit (per-process); Upstash is used when configured
const rateLimitMap = new Map<string, number[]>();

// Basic moderation blocklist for profanity, slurs, or spam links
const BLOCKED_PATTERNS = [
  /https?:\/\//i,
  /www\./i,
  /\b(fuck|shit|bitch|asshole|bastard|cunt|dick|porn|xxx|viagra|casino|crypto|forex)\b/i,
];

// Rate-limit by client IP: unlike a client-supplied ID, it can't be changed per request
function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
  return createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

async function isRateLimitedUpstash(key: string): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL!;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;
  const redisKey = `portfolio:notes_rl:${key}`;
  const res = await fetch(`${url}/incr/${redisKey}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Upstash INCR failed");
  const data = (await res.json()) as { result?: number };
  const count = typeof data.result === "number" ? data.result : 0;
  if (count === 1) {
    await fetch(
      `${url}/expire/${redisKey}/${Math.round(RATE_LIMIT_WINDOW_MS / 1000)}`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }
    );
  }
  return count > RATE_LIMIT_MAX;
}

function isRateLimited(visitorHash: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(visitorHash) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(visitorHash, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(visitorHash, timestamps);
  return false;
}

function checkModeration(text: string): "approved" | "pending" {
  if (!AUTO_APPROVE) return "pending";
  for (const pattern of BLOCKED_PATTERNS) {
    if (pattern.test(text)) {
      return "pending";
    }
  }
  return "approved";
}

function isUpstashConfigured(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  );
}

async function readNotesFromUpstash(): Promise<StoredNote[]> {
  const url = process.env.UPSTASH_REDIS_REST_URL!;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;
  const res = await fetch(`${url}/lrange/${REDIS_NOTES_KEY}/0/24`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Upstash LRANGE failed");
  const data = (await res.json()) as { result?: string[] };
  if (!Array.isArray(data.result)) return [];
  return data.result
    .map((item) => {
      try {
        return JSON.parse(item) as StoredNote;
      } catch {
        return null;
      }
    })
    .filter((n): n is StoredNote => n !== null);
}

async function saveNoteToUpstash(note: StoredNote): Promise<void> {
  const url = process.env.UPSTASH_REDIS_REST_URL!;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;
  const res = await fetch(`${url}/lpush/${REDIS_NOTES_KEY}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(JSON.stringify(note)),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Upstash LPUSH failed");
  await fetch(`${url}/ltrim/${REDIS_NOTES_KEY}/0/24`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
}

async function readNotesFromLocal(): Promise<StoredNote[] | null> {
  if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
    return null;
  }
  try {
    const raw = await fs.readFile(LOCAL_NOTES_PATH, "utf8");
    const parsed = JSON.parse(raw) as { notes?: StoredNote[] };
    return Array.isArray(parsed.notes) ? parsed.notes : [];
  } catch {
    return [];
  }
}

async function saveNoteToLocal(note: StoredNote): Promise<boolean> {
  if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
    return false;
  }
  const existing = (await readNotesFromLocal()) ?? [];
  const next = [note, ...existing].slice(0, 25);
  await fs.writeFile(
    LOCAL_NOTES_PATH,
    JSON.stringify({ notes: next }, null, 2),
    "utf8"
  );
  return true;
}

export async function GET() {
  try {
    if (isUpstashConfigured()) {
      const notes = await readNotesFromUpstash();
      return NextResponse.json({
        configured: true,
        notes: notes.filter((n) => n.status === "approved").slice(0, 6),
      });
    }

    const localNotes = await readNotesFromLocal();
    if (localNotes === null) {
      return NextResponse.json({ configured: false, notes: [] });
    }

    return NextResponse.json({
      configured: true,
      notes: localNotes.filter((n) => n.status === "approved").slice(0, 6),
    });
  } catch {
    return NextResponse.json(
      { configured: false, notes: [] },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      text?: unknown;
      website?: unknown; // Honeypot field
      visitorId?: unknown;
    };

    // Honeypot check: bots filling hidden field get silently rejected
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
    }

    const rawText = typeof body.text === "string" ? body.text.trim() : "";
    if (rawText.length < 2) {
      return NextResponse.json(
        { error: "Please write at least 2 characters." },
        { status: 400 }
      );
    }
    if (rawText.length > MAX_NOTE_LENGTH) {
      return NextResponse.json(
        { error: `Notes must be ${MAX_NOTE_LENGTH} characters or less.` },
        { status: 400 }
      );
    }

    const rateKey = getRateLimitKey(request);
    const limited = isUpstashConfigured()
      ? await isRateLimitedUpstash(rateKey)
      : isRateLimited(rateKey);
    if (limited) {
      return NextResponse.json(
        { error: "Too many notes right now. Try again in a few minutes." },
        { status: 429 }
      );
    }

    const status = checkModeration(rawText);
    const note: StoredNote = {
      id: randomUUID(),
      text: rawText,
      createdAt: new Date().toISOString(),
      status,
    };

    if (isUpstashConfigured()) {
      await saveNoteToUpstash(note);
    } else {
      const saved = await saveNoteToLocal(note);
      if (!saved) {
        return NextResponse.json(
          {
            configured: false,
            error: "Note storage is not configured in production yet.",
          },
          { status: 503 }
        );
      }
    }

    return NextResponse.json(
      {
        configured: true,
        status: note.status,
        note: note.status === "approved" ? note : null,
        message:
          note.status === "approved"
            ? "Note pinned!"
            : "Thanks! Your note will appear after a quick review.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Could not save your note right now." },
      { status: 500 }
    );
  }
}

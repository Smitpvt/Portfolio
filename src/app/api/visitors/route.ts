import { NextRequest, NextResponse } from "next/server";
import { createHash, randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";

const COOKIE_NAME = "sc_vid";
const LOCAL_STORE_PATH = path.join(process.cwd(), ".visitor-store.json");

function hashVisitorId(rawId: string): string {
  return createHash("sha256").update(rawId).digest("hex").slice(0, 24);
}

async function trackWithUpstash(
  hashedId: string
): Promise<{ count: number } | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const saddRes = await fetch(
    `${url}/sadd/portfolio:unique_visitors/${encodeURIComponent(hashedId)}`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    }
  );
  if (!saddRes.ok) {
    throw new Error("Upstash SADD failed");
  }

  const scardRes = await fetch(`${url}/scard/portfolio:unique_visitors`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!scardRes.ok) {
    throw new Error("Upstash SCARD failed");
  }

  const data = (await scardRes.json()) as { result?: number };
  if (typeof data.result !== "number") {
    throw new Error("Invalid Upstash SCARD response");
  }
  return { count: data.result };
}

async function trackWithLocalStore(
  hashedId: string
): Promise<{ count: number } | null> {
  if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
    return null;
  }

  let ids: string[] = [];
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as { visitors?: unknown };
    if (Array.isArray(parsed.visitors)) {
      ids = parsed.visitors.filter((v): v is string => typeof v === "string");
    }
  } catch {
    // Store does not exist yet
  }

  if (!ids.includes(hashedId)) {
    ids.push(hashedId);
    await fs.writeFile(
      LOCAL_STORE_PATH,
      JSON.stringify({ visitors: ids }, null, 2),
      "utf8"
    );
  }

  return { count: ids.length };
}

export async function POST(request: NextRequest) {
  try {
    let rawId = request.cookies.get(COOKIE_NAME)?.value;
    let isNewCookie = false;

    if (!rawId) {
      try {
        const body = (await request.json()) as { visitorId?: unknown };
        if (typeof body.visitorId === "string" && body.visitorId.length >= 8) {
          rawId = body.visitorId;
        }
      } catch {
        // Empty body is fine
      }
    }

    if (!rawId) {
      rawId = randomUUID();
      isNewCookie = true;
    }

    const hashedId = hashVisitorId(rawId);

    const upstashResult = await trackWithUpstash(hashedId);
    const result = upstashResult ?? (await trackWithLocalStore(hashedId));

    if (!result) {
      return NextResponse.json(
        { configured: false, count: null },
        { status: 200 }
      );
    }

    const response = NextResponse.json(
      { configured: true, count: result.count },
      { status: 200 }
    );

    if (isNewCookie) {
      response.cookies.set(COOKIE_NAME, rawId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
      });
    }

    return response;
  } catch {
    return NextResponse.json(
      { configured: false, count: null, error: "Unavailable" },
      { status: 500 }
    );
  }
}

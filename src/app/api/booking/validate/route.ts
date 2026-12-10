import { NextRequest, NextResponse } from "next/server";

const ALLOWED_SERVICES = new Set([
  "Painless Root Canal Treatment",
  "Teeth Polishing & Cleaning",
  "Gentle Tooth Extraction",
  "Teeth Restoration & Crowns",
  "Pediatric / Kids Dental Care",
  "Cosmetic Smile Consultation",
]);

const ALLOWED_SLOTS = new Set([
  "09:30 AM", "11:00 AM", "12:30 PM",
  "02:00 PM", "03:30 PM", "05:00 PM",
  "06:30 PM", "08:00 PM",
]);

// Sliding-window rate limiter (stateless per-instance edge protection)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 6;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  // Prevent unbounded memory growth
  if (ipHits.size > 1000) {
    const firstKey = ipHits.keys().next().value;
    if (firstKey) ipHits.delete(firstKey);
  }
  return false;
}

function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[<>"'`\\/\x00-\x1F\x7F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many booking attempts. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": "60" } }
      );
    }

    const body = await req.json();

    // 1. Honeypot check (bots fill hidden 'company' field)
    if (typeof body?.company === "string" && body.company.trim().length > 0) {
      return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
    }

    // 2. Minimum human interaction time check (>= 1.2s)
    const loadedAt = Number(body?.loadedAt || 0);
    if (!Number.isFinite(loadedAt) || Date.now() - loadedAt < 1200) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment to complete the form." },
        { status: 400 }
      );
    }

    // 3. Strict field sanitization & allowlist validation
    const name = sanitizeText(body?.name, 50).replace(/[^a-zA-Z\s.'-]/g, "").trim();
    const service = sanitizeText(body?.service, 80);
    const date = sanitizeText(body?.date, 40);
    const time = sanitizeText(body?.time, 20);

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!ALLOWED_SERVICES.has(service)) {
      return NextResponse.json(
        { ok: false, error: "Please select a valid dental treatment." },
        { status: 400 }
      );
    }

    if (!date || date.length < 6) {
      return NextResponse.json(
        { ok: false, error: "Please select a valid appointment date." },
        { status: 400 }
      );
    }

    if (!ALLOWED_SLOTS.has(time)) {
      return NextResponse.json(
        { ok: false, error: "Please select a valid time slot." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: true, sanitized: { name, service, date, time } },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

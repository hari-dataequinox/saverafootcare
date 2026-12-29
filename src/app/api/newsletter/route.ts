import { NextRequest, NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload/client";
import { isEmail, isHoneypot, rateLimit } from "@/lib/forms";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!rateLimit(`nl:${ip}`)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  const body = await req.json().catch(() => ({}));
  if (isHoneypot(body)) return NextResponse.json({ ok: true });
  if (!isEmail(body.email) || body.consent !== true) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const payload = await getPayloadClient();
  await payload.create({
    collection: "newsletter-signups",
    data: {
      email: body.email,
      consent: true,
      source: typeof body.source === "string" ? body.source : "site",
      campaign: typeof body.campaign === "string" ? body.campaign : undefined,
    },
  });
  return NextResponse.json({ ok: true });
}

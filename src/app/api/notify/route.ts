import { NextRequest, NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload/client";
import { resolveLeadProduct } from "@/lib/payload/lead-product";
import { isEmail, isHoneypot, rateLimit } from "@/lib/forms";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!rateLimit(`nt:${ip}`)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  const body = await req.json().catch(() => null);
  if (body && isHoneypot(body)) return NextResponse.json({ ok: true });
  if (!isEmail(body?.email) || body.consent !== true) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const payload = await getPayloadClient();
  const product = await resolveLeadProduct(payload, body.productId);
  if (product === null) {
    return NextResponse.json({ error: "Invalid product" }, { status: 400 });
  }
  await payload.create({
    collection: "product-interests",
    data: {
      email: body.email,
      consent: true,
      product,
      selectedColor: typeof body.selectedColor === "string" ? body.selectedColor : undefined,
      selectedSize: typeof body.selectedSize === "string" ? body.selectedSize : undefined,
      source: "pdp",
      status: "new",
    },
  });
  return NextResponse.json({ ok: true });
}

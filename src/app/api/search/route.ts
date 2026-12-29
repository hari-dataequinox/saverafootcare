import { NextRequest, NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload/client";
import { toProductCard } from "@/lib/payload/mappers";
import { buildProductWhere } from "@/lib/catalog/filters";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") || "";
  const ids = req.nextUrl.searchParams.get("ids");
  const payload = await getPayloadClient();

  if (ids) {
    const list = ids.split(",").filter(Boolean);
    const res = await payload.find({
      collection: "products",
      where: { id: { in: list } },
      depth: 1,
      limit: 50,
    });
    return NextResponse.json({ docs: res.docs.map((d) => toProductCard(d as never)) });
  }

  const res = await payload.find({
    collection: "products",
    where: buildProductWhere({ q, page: 1 }),
    depth: 1,
    limit: 8,
  });
  return NextResponse.json({ docs: res.docs.map((d) => toProductCard(d as never)) });
}

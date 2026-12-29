import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret") || req.headers.get("x-preview-secret");
  if (secret !== process.env.PREVIEW_SECRET) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }
  const body = await req.json().catch(() => ({}));
  if (typeof body.tag === "string") revalidateTag(body.tag, "max");
  if (typeof body.path === "string") revalidatePath(body.path);
  revalidateTag("home", "max");
  return NextResponse.json({ revalidated: true });
}

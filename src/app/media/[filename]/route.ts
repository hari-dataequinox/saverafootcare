import { getCachedMedia } from "@/lib/media-cache";
import { isSafeMediaFilename } from "@/lib/media-url";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename: raw } = await context.params;
  const filename = decodeURIComponent(raw);
  if (!isSafeMediaFilename(filename)) {
    return new Response("Not Found", { status: 404 });
  }

  const file = await getCachedMedia(filename);
  if (!file) return new Response("Not Found", { status: 404 });

  return new Response(new Uint8Array(file.body), {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Type": file.contentType,
      "Content-Length": String(file.body.byteLength),
    },
  });
}

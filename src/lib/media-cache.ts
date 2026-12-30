import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { isSafeMediaFilename } from "@/lib/media-url";

export { isSafeMediaFilename, mediaFilenameFromUrl, storefrontMediaUrl } from "@/lib/media-url";

const memory = new Map<string, { body: Buffer; contentType: string }>();

const TYPES: Record<string, string> = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function contentTypeFor(filename: string) {
  return TYPES[path.extname(filename).toLowerCase()] || "application/octet-stream";
}

function cacheDir() {
  return process.env.VERCEL ? path.join("/tmp", "savera-media") : path.join(process.cwd(), ".cache", "media");
}

function cachePath(filename: string) {
  return path.join(cacheDir(), filename);
}

function s3Client() {
  if (!process.env.S3_BUCKET) return null;
  return new S3Client({
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
    },
    region: process.env.S3_REGION,
    endpoint: process.env.S3_ENDPOINT,
    forcePathStyle: true,
  });
}

async function readDisk(filename: string) {
  const candidates = [
    cachePath(filename),
    path.join(process.cwd(), "media", filename),
    path.join(process.cwd(), "public", "media", filename),
  ];
  for (const file of candidates) {
    try {
      return await readFile(file);
    } catch {
      // try the next location
    }
  }
  return null;
}

async function writeCache(filename: string, body: Buffer) {
  memory.set(filename, { body, contentType: contentTypeFor(filename) });
  try {
    await mkdir(cacheDir(), { recursive: true });
    await writeFile(cachePath(filename), body);
  } catch {
    // Disk cache is best-effort; memory still serves later hits in this process.
  }
}

async function downloadFromS3(filename: string) {
  const client = s3Client();
  const bucket = process.env.S3_BUCKET;
  if (!client || !bucket) return null;
  const object = await client.send(
    new GetObjectCommand({
      Bucket: bucket,
      Key: filename,
    })
  );
  if (!object.Body) return null;
  const bytes = await object.Body.transformToByteArray();
  return Buffer.from(bytes);
}

export async function getCachedMedia(filename: string) {
  if (!isSafeMediaFilename(filename)) return null;
  const hit = memory.get(filename);
  if (hit) return hit;

  const disk = await readDisk(filename);
  if (disk) {
    const entry = { body: disk, contentType: contentTypeFor(filename) };
    memory.set(filename, entry);
    return entry;
  }

  const downloaded = await downloadFromS3(filename);
  if (!downloaded) return null;
  await writeCache(filename, downloaded);
  return { body: downloaded, contentType: contentTypeFor(filename) };
}

export async function ensureMediaCached(filename: string) {
  await getCachedMedia(filename);
}

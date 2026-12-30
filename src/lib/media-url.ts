const FILENAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

export function isSafeMediaFilename(filename: string) {
  return FILENAME.test(filename);
}

export function storefrontMediaUrl(url: string) {
  const prefix = "/api/media/file/";
  if (!url.startsWith(prefix)) return url;
  const filename = decodeURIComponent(url.slice(prefix.length).split("?")[0] || "");
  if (!isSafeMediaFilename(filename)) return url;
  return `/media/${filename}`;
}

export function mediaFilenameFromUrl(url?: string) {
  if (!url) return undefined;
  const storefront = storefrontMediaUrl(url);
  if (!storefront.startsWith("/media/")) return undefined;
  const filename = decodeURIComponent(storefront.slice("/media/".length));
  return isSafeMediaFilename(filename) ? filename : undefined;
}

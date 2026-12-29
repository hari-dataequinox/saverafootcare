import { revalidatePath, revalidateTag } from "next/cache";
import type { CollectionAfterChangeHook, GlobalAfterChangeHook } from "payload";

function safeRevalidate(run: () => void) {
  try {
    run();
  } catch {
    // Outside a Next.js request (seed/CLI) cache APIs are unavailable.
  }
}

export const revalidateCollection =
  (tags: string[], paths: string[] = []): CollectionAfterChangeHook =>
  ({ doc }) => {
    safeRevalidate(() => {
      for (const tag of tags) {
        revalidateTag(tag, "max");
      }
      if (doc?.slug) {
        revalidateTag(`${tags[0]}:${doc.slug}`, "max");
      }
      for (const path of paths) {
        revalidatePath(path);
      }
    });
    return doc;
  };

export const revalidateGlobal =
  (tag: string, paths: string[] = ["/"]): GlobalAfterChangeHook =>
  ({ doc }) => {
    safeRevalidate(() => {
      revalidateTag(tag, "max");
      revalidateTag("home", "max");
      for (const path of paths) {
        revalidatePath(path);
      }
    });
    return doc;
  };

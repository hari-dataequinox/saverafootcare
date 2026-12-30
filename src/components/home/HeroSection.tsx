import { preload } from "react-dom";
import { HeroCarousel } from "./HeroCarousel";
import { HeroCarouselImmersive } from "./HeroCarouselImmersive";
import { resolveHeroVariant } from "@/lib/catalog/hero-variants";
import { ensureMediaCached } from "@/lib/media-cache";
import { mediaFilenameFromUrl } from "@/lib/media-url";
import type { HeroSlide } from "@/types/catalog";

export async function HeroSection({
  variant,
  slides,
}: {
  variant?: string | null;
  slides: HeroSlide[];
}) {
  const firstImage = slides[0]?.image?.url;
  const firstFilename = mediaFilenameFromUrl(firstImage);
  if (firstFilename) {
    await ensureMediaCached(firstFilename).catch(() => undefined);
  }
  if (firstImage) {
    preload(firstImage, { as: "image", fetchPriority: "high" });
  }
  for (const slide of slides.slice(1)) {
    const filename = mediaFilenameFromUrl(slide.image?.url);
    if (filename) void ensureMediaCached(filename).catch(() => undefined);
  }

  const resolved = resolveHeroVariant(variant);
  if (resolved === "immersive") {
    return <HeroCarouselImmersive slides={slides} />;
  }
  return <HeroCarousel slides={slides} />;
}

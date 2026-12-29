import { HeroCarousel } from "./HeroCarousel";
import { HeroCarouselImmersive } from "./HeroCarouselImmersive";
import { resolveHeroVariant } from "@/lib/catalog/hero-variants";
import type { HeroSlide } from "@/types/catalog";

export function HeroSection({
  variant,
  slides,
}: {
  variant?: string | null;
  slides: HeroSlide[];
}) {
  const resolved = resolveHeroVariant(variant);
  if (resolved === "immersive") {
    return <HeroCarouselImmersive slides={slides} />;
  }
  return <HeroCarousel slides={slides} />;
}

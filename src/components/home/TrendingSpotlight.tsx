"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { ShowcaseProductCard } from "./ShowcaseProductCard";
import { SlideTransition } from "@/components/shared/SlideTransition";
import { useSlideCarousel } from "@/hooks/useSlideCarousel";
import { cn } from "@/lib/utils";
import type { ProductCard } from "@/types/catalog";

export function TrendingSpotlight({
  kicker,
  heading,
  subtitle,
  spotlight,
  products,
}: {
  kicker?: string;
  heading?: string;
  subtitle?: string;
  spotlight: ProductCard;
  products: ProductCard[];
}) {
  const all = [spotlight, ...products.filter((p) => p.id !== spotlight.id)];
  const pages = Math.max(1, Math.ceil(all.length / 5));
  const { index: page, direction, reduced, goNext, goPrev } = useSlideCarousel(pages);
  const canPrev = page > 0;
  const canNext = page < pages - 1;

  const sliceStart = page * 5;
  const currentSpotlight = all[sliceStart] || spotlight;
  const gridItems = all.slice(sliceStart + 1, sliceStart + 5);
  const pageItems = [currentSpotlight, ...gridItems];

  return (
    <section className="shell section">
      <div className="mb-8 flex items-end justify-between gap-4 max-md:flex-col max-md:items-start">
        <div className="max-w-[640px]">
          {kicker ? <span className="kicker">{kicker}</span> : null}
          {heading ? (
            <h2 className="my-3 text-[clamp(28px,4vw,48px)] font-bold leading-[0.98] tracking-tight">
              {heading}
            </h2>
          ) : null}
          {subtitle ? <p className="m-0 text-muted-foreground">{subtitle}</p> : null}
        </div>
        {pages > 1 ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!canPrev}
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full border border-[#dfe1df] bg-white transition hover:scale-105",
                !canPrev && "opacity-40"
              )}
              aria-label="Previous"
              onClick={goPrev}
            >
              <ChevronLeft className="h-4 w-4 text-primary" />
            </button>
            <button
              type="button"
              disabled={!canNext}
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full bg-primary text-white shadow-[var(--shadow-glow)] transition hover:scale-105",
                !canNext && "opacity-40"
              )}
              aria-label="Next"
              onClick={goNext}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>

      <SlideTransition
        slideKey={`spotlight-page-${page}`}
        direction={direction}
        variant="grid"
        reduced={reduced}
      >
        <div className="grid grid-cols-2 gap-2.5 md:hidden">
          {pageItems.map((product, i) => (
            <ShowcaseProductCard
              key={product.id}
              product={product}
              variant="standard"
              priority={i === 0}
            />
          ))}
        </div>
        <div className="hidden gap-3.5 md:grid md:grid-cols-[1.12fr_1fr] md:grid-rows-2 md:items-stretch">
          <div className="h-full min-h-[min(600px,76vh)] md:row-span-2">
            <ShowcaseProductCard product={currentSpotlight} variant="spotlight" priority />
          </div>
          {gridItems.map((product, i) => (
            <div key={product.id} className="h-full min-h-[295px]">
              <ShowcaseProductCard product={product} variant="standard" priority={i === 0} />
            </div>
          ))}
        </div>
      </SlideTransition>
    </section>
  );
}

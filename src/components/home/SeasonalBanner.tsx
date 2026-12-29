"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CMSImage } from "@/components/shared/CMSImage";
import { SlideTransition } from "@/components/shared/SlideTransition";
import { useSlideCarousel } from "@/hooks/useSlideCarousel";
import { track } from "@/lib/analytics";
import type { CampaignCard } from "@/types/catalog";

export function SeasonalBanner({ campaigns }: { campaigns: CampaignCard[] }) {
  const { index, direction, reduced, goNext, goPrev } = useSlideCarousel(campaigns.length, 8000);
  const c = campaigns[index];
  if (!c) return null;

  return (
    <section className="shell section !p-0 grid h-[480px] overflow-hidden rounded-[30px] bg-navy max-md:h-auto max-md:grid-cols-1 md:grid-cols-[1.25fr_0.75fr]">
      <div className="relative flex min-h-0 items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#718e9f,#152b3d)] p-8 max-md:h-[260px] max-md:p-6">
        <SlideTransition
          slideKey={`seasonal-media-${index}`}
          direction={direction}
          variant="image"
          reduced={reduced}
          className="relative h-full w-full max-h-[360px]"
        >
          <CMSImage asset={c.image} fill className="object-contain" sizes="60vw" />
        </SlideTransition>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent_50%,rgba(11,23,34,0.7))]" />
        <div className="absolute bottom-5 left-[25px] z-2 text-[9px] tracking-[0.16em] text-white">
          {c.eyebrow || "SEASONAL"}
        </div>
      </div>

      <SlideTransition
        slideKey={`seasonal-copy-${index}`}
        direction={direction}
        variant="content"
        reduced={reduced}
        className="relative flex flex-col items-start p-[54px] text-white max-md:p-[30px]"
      >
        <span className="kicker kicker--light">{c.eyebrow || "SEASONAL UPDATE"}</span>
        <h2 className="my-4 text-[54px] font-bold leading-[0.98] tracking-[-0.055em] max-md:text-[40px]">
          {c.headline || c.title}
        </h2>
        {c.body ? <p className="mb-[26px] leading-relaxed text-[#b8c1c8]">{c.body}</p> : null}
        {c.ctaLabel ? (
          <Link
            href={c.ctaDestination || `/seasonal/${c.slug}`}
            onClick={() => track("campaign_click", { id: c.id })}
          >
            <Button variant="light">{c.ctaLabel} →</Button>
          </Link>
        ) : null}
        {campaigns.length > 1 ? (
          <div className="mt-auto flex items-center gap-2 pt-8">
            <button
              type="button"
              className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#1e2d38] text-white transition hover:scale-105"
              aria-label="Previous campaign"
              onClick={goPrev}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <strong className="text-xl">{String(index + 1).padStart(2, "0")}</strong>
            <span className="text-xs text-[#84919a]">/ {String(campaigns.length).padStart(2, "0")}</span>
            <button
              type="button"
              className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#1e2d38] text-white transition hover:scale-105"
              aria-label="Next campaign"
              onClick={goNext}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </SlideTransition>
    </section>
  );
}

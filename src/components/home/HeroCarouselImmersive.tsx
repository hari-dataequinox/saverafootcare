"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CMSImage } from "@/components/shared/CMSImage";
import { HeroGlassChip } from "./HeroGlassChip";
import { SlideTransition } from "@/components/shared/SlideTransition";
import { useSlideCarousel } from "@/hooks/useSlideCarousel";
import { immersivePalette, splitHeroHeadline } from "@/lib/catalog/hero-variants";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import type { HeroSlide } from "@/types/catalog";

export function HeroCarouselImmersive({ slides }: { slides: HeroSlide[] }) {
  const { index, direction, reduced, goNext, goPrev } = useSlideCarousel(slides.length, 7000);
  const slide = slides[index];
  const firstSlide = useRef(true);
  const [animateSlide, setAnimateSlide] = useState(false);
  const [prefetchRest, setPrefetchRest] = useState(false);
  useEffect(() => {
    if (firstSlide.current) {
      firstSlide.current = false;
      return;
    }
    setAnimateSlide(true);
  }, [index]);
  useEffect(() => {
    const id = window.setTimeout(() => setPrefetchRest(true), 200);
    return () => window.clearTimeout(id);
  }, []);
  const palette = immersivePalette(slide?.theme);
  const [headlineA, headlineB] = splitHeroHeadline(slide?.headline || "");

  useEffect(() => {
    track("hero_view", { index, variant: "immersive" });
  }, [index]);

  if (!slide) return null;

  return (
    <div className="shell--hero mx-auto">
      <section className="hero-immersive relative overflow-hidden bg-background px-2 pb-12 pt-4 max-md:px-0 max-md:pb-10">
        <div
          className="pointer-events-none absolute inset-0 transition duration-700"
          style={{ background: palette.glow }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1180px]">
          {/* Header */}
          <div className="mb-2 grid items-start gap-6 md:grid-cols-[1fr_minmax(220px,280px)] md:gap-10">
            <SlideTransition
              slideKey={`immersive-copy-a-${index}`}
              direction={direction}
              variant="content"
              reduced={reduced}
            >
              <h1 className="m-0 text-[clamp(40px,6.2vw,92px)] font-bold leading-[0.9] tracking-[-0.06em] text-[#111419]">
                {headlineA}
              </h1>
            </SlideTransition>

            {slide.supportingText ? (
              <SlideTransition
                slideKey={`immersive-spec-${index}`}
                direction={direction}
                variant="fade"
                reduced={reduced}
                className="max-md:hidden"
              >
                <div className="hero-glass-chip rounded-[20px] border border-white/60 bg-white/40 p-4 backdrop-blur-xl">
                  <div className="mb-2 flex items-center gap-2 text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span className="text-[9px] font-bold tracking-[0.16em] uppercase">Craft detail</span>
                  </div>
                  <p className="m-0 text-[11px] leading-relaxed text-[#5f6770]">{slide.supportingText}</p>
                </div>
              </SlideTransition>
            ) : null}
          </div>

          {/* Product stage — labels anchor here, not the viewport */}
          <div className="relative mx-auto w-full max-w-[960px]">
            <div className="relative min-h-[min(520px,58vh)] w-full max-md:min-h-[min(400px,52vh)]">
              <div
                className="pointer-events-none absolute inset-[4%] rounded-full transition duration-700"
                style={{ background: palette.halo }}
              />
              <div
                className="pointer-events-none absolute inset-[4%] rounded-full opacity-70"
                style={{
                  background: `conic-gradient(from 205deg at 50% 50%, transparent 0deg, ${palette.streakA} 36deg, transparent 78deg, ${palette.streakB} 132deg, transparent 205deg)`,
                  maskImage: "radial-gradient(circle, black 38%, transparent 68%)",
                  WebkitMaskImage: "radial-gradient(circle, black 38%, transparent 68%)",
                }}
              />

              {slide.eyebrow ? (
                <svg
                  className="pointer-events-none absolute inset-[4%] -rotate-[18deg]"
                  viewBox="0 0 500 500"
                  aria-hidden
                >
                  <defs>
                    <path id={`hero-arc-${index}`} d="M 110,248 A 140,140 0 0,1 390,248" />
                  </defs>
                  <text
                    fill="currentColor"
                    className="text-[10px] font-bold tracking-[0.24em] text-[#9a9fa6] uppercase"
                  >
                    <textPath href={`#hero-arc-${index}`} startOffset="10%">
                      {slide.eyebrow} · {slide.eyebrow}
                    </textPath>
                  </text>
                </svg>
              ) : null}

              <div className="absolute inset-[0%] z-2 flex items-center justify-center">
                <div className="relative h-[min(560px,56vh)] w-[min(720px,88vw)] max-md:h-[min(380px,48vh)] max-md:w-[95vw]">
                  {slides.map((item, slideIndex) => {
                    if (slideIndex !== 0 && slideIndex !== index && !prefetchRest) return null;
                    const visible = slideIndex === index;
                    const motion =
                      visible && animateSlide && !reduced
                        ? direction >= 0
                          ? "slide-enter-image-forward"
                          : "slide-enter-image-back"
                        : "";
                    return (
                      <CMSImage
                        key={item.image?.url || slideIndex}
                        asset={item.image}
                        fill
                        className={
                          visible
                            ? `object-contain object-center drop-shadow-[0_44px_40px_rgba(32,35,37,0.2)] -rotate-[14deg] scale-[1.38] max-md:-rotate-[8deg] max-md:scale-[1.22] ${motion}`
                            : "pointer-events-none object-contain object-center opacity-0"
                        }
                        sizes="(max-width: 760px) 92vw, 55vw"
                        priority={slideIndex === 0}
                        loading={slideIndex === 0 ? "eager" : "lazy"}
                      />
                    );
                  })}
                </div>
              </div>

              {slide.pills[0] ? (
                <SlideTransition
                  slideKey={`immersive-pill-0-${index}`}
                  direction={direction}
                  variant="fade"
                  reduced={reduced}
                  className="absolute top-[18%] right-[4%] z-10 max-md:top-[14%] max-md:right-[2%]"
                >
                  <HeroGlassChip
                    title={slide.pills[0].title}
                    subtitle={slide.pills[0].subtitle}
                    accent
                    className="max-w-[200px]"
                  />
                </SlideTransition>
              ) : null}

              {slide.pills[1] ? (
                <SlideTransition
                  slideKey={`immersive-pill-1-${index}`}
                  direction={direction}
                  variant="fade"
                  reduced={reduced}
                  className="absolute bottom-[22%] left-[2%] z-10 max-md:bottom-[18%] max-md:left-[0%]"
                >
                  <HeroGlassChip
                    title={slide.pills[1].title}
                    subtitle={slide.pills[1].subtitle}
                    className="max-w-[200px]"
                  />
                </SlideTransition>
              ) : null}
            </div>
          </div>

          {headlineB ? (
            <SlideTransition
              slideKey={`immersive-copy-b-${index}`}
              direction={direction}
              variant="content"
              reduced={reduced}
              className="relative z-10 -mt-2 flex justify-end pr-[2%] max-md:mt-2 max-md:justify-start max-md:pr-0"
            >
              <h2 className="m-0 max-w-[min(560px,70%)] text-right text-[clamp(32px,5vw,76px)] font-bold leading-[0.92] tracking-[-0.05em] text-[#111419] max-md:text-left">
                {headlineB}
              </h2>
            </SlideTransition>
          ) : null}

          {slide.supportingText ? (
            <p className="relative z-10 mt-3 text-xs leading-relaxed text-[#70757e] md:hidden">
              {slide.supportingText}
            </p>
          ) : null}

          {/* Footer */}
          <div className="relative z-10 mt-8 flex flex-wrap items-end justify-between gap-4 max-md:mt-6">
            <div className="flex flex-wrap items-center gap-3">
              {slide.ctaLabel ? (
                <Link
                  href={slide.ctaUrl || "/collections"}
                  onClick={() => track("hero_cta_click", { label: slide.ctaLabel, variant: "immersive" })}
                >
                  <Button size="lg" className="shadow-[0_12px_28px_rgba(17,20,25,0.16)]">
                    {slide.ctaLabel} <b>→</b>
                  </Button>
                </Link>
              ) : null}
              {slide.secondaryCtaLabel ? (
                <Link href={slide.secondaryCtaUrl || "/stores"}>
                  <Button variant="outline" size="lg" className="border-[#d5d8d6] bg-white/60 backdrop-blur-md">
                    {slide.secondaryCtaLabel}
                  </Button>
                </Link>
              ) : null}
            </div>

            {slide.stats.length > 0 ? (
              <div className="hidden flex-wrap items-center justify-center gap-2 md:flex">
                {slide.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="hero-glass-chip rounded-full border border-white/60 bg-white/35 px-4 py-2 text-center backdrop-blur-xl"
                  >
                    <strong className="block text-[13px] tracking-tight text-[#111419]">{stat.value}</strong>
                    <span className="block text-[9px] text-[#70757e]">{stat.label}</span>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {palette.swatches.map((color) => (
                  <span
                    key={color}
                    className="h-3 w-3 rounded-full border border-black/10"
                    style={{ background: color }}
                  />
                ))}
              </div>
              {slides.length > 1 ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/60 bg-white/50 backdrop-blur-md transition hover:scale-105"
                    aria-label="Previous slide"
                    onClick={goPrev}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-[10px] tracking-[0.12em] text-[#70757e]">
                    {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    className={cn(
                      "grid h-10 w-10 place-items-center rounded-full bg-navy text-white shadow-[0_10px_24px_rgba(11,23,34,0.22)] transition hover:scale-105"
                    )}
                    aria-label="Next slide"
                    onClick={goNext}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

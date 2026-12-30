"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CMSImage } from "@/components/shared/CMSImage";
import { SlideTransition } from "@/components/shared/SlideTransition";
import { useSlideCarousel } from "@/hooks/useSlideCarousel";
import { classicHeroPalette } from "@/lib/catalog/hero-variants";
import { track } from "@/lib/analytics";
import type { HeroSlide } from "@/types/catalog";
import { useEffect, useRef, useState } from "react";

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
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

  useEffect(() => {
    track("hero_view", { index });
  }, [index]);

  if (!slide) return null;

  const palette = classicHeroPalette(slide.theme);

  return (
    <div className="shell--hero mx-auto">
      <section
        className="hero-slide-bg relative grid min-h-[620px] overflow-hidden rounded-[34px] max-md:min-h-0 max-md:grid-cols-1 max-md:grid-rows-[auto_auto_auto] md:h-[min(710px,calc(100vh-100px))] md:grid-cols-[1.02fr_0.98fr]"
        style={{ background: palette.background }}
      >
        <div
          className="pointer-events-none absolute right-[13%] bottom-[-28%] hidden h-[560px] w-[560px] rounded-full blur-[10px] md:block"
          style={{ background: palette.cornerGlow }}
        />

        <SlideTransition
          slideKey={`hero-copy-${index}`}
          direction={direction}
          variant="content"
          reduced={reduced}
          className="relative z-2 flex flex-col items-start justify-center py-14 pl-[72px] max-md:px-5 max-md:pb-2 max-md:pt-8 lg:pl-[72px] max-lg:pl-[42px]"
        >
          {slide.eyebrow ? (
            <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.17em] text-[#7b828b]">
              <span className="block h-px w-[34px] bg-[#7b828b]" />
              {slide.eyebrow}
            </div>
          ) : null}
          <h1 className="my-6 max-w-[820px] text-[clamp(44px,6vw,92px)] font-bold leading-[0.91] tracking-[-0.065em] max-md:my-4 max-md:text-[clamp(34px,10vw,44px)]">
            {slide.headline}
          </h1>
          {slide.supportingText ? (
            <p className="m-0 max-w-[570px] text-[17px] leading-[1.65] text-[#5f6770] max-md:text-sm">
              {slide.supportingText}
            </p>
          ) : null}
          <div className="mt-[30px] flex flex-wrap gap-3 max-md:mt-5 max-md:gap-2">
            {slide.ctaLabel ? (
              <Link
                href={slide.ctaUrl || "/collections"}
                onClick={() => track("hero_cta_click", { label: slide.ctaLabel })}
              >
                <Button size="lg" className="max-md:h-10 max-md:px-4 max-md:text-xs">
                  {slide.ctaLabel} <b>→</b>
                </Button>
              </Link>
            ) : null}
            {slide.secondaryCtaLabel ? (
              <Link href={slide.secondaryCtaUrl || "/our-story"}>
                <Button variant="ghost" size="lg" className="max-md:h-10 max-md:px-4 max-md:text-xs">
                  {slide.secondaryCtaLabel}
                </Button>
              </Link>
            ) : null}
          </div>
          {slide.stats.length > 0 ? (
            <div className="mt-14 grid w-[min(560px,100%)] grid-cols-3 border-t border-foreground/10 pt-[22px] max-md:mt-6 max-md:pt-4">
              {slide.stats.map((s) => (
                <div
                  key={s.label}
                  className="flex min-w-0 flex-col border-r border-foreground/10 pr-[22px] mr-[22px] last:mr-0 last:border-0 last:pr-0 max-md:mr-2 max-md:pr-2"
                >
                  <strong className="text-xl tracking-tight max-md:text-base">{s.value}</strong>
                  <span className="mt-1 text-[10px] text-[#81868c]">{s.label}</span>
                </div>
              ))}
            </div>
          ) : null}
        </SlideTransition>

        <div className="relative grid place-items-center max-md:px-3 max-md:pb-1 max-md:pt-1">
          <div
            className="absolute aspect-square w-[76%] rounded-full max-md:w-[62%]"
            style={{ background: palette.productHalo }}
          />
          <div className="relative w-full">
            <div className="relative mx-auto w-[88%] max-h-[520px] rotate-[-6deg] drop-shadow-[0_38px_30px_rgba(56,41,31,0.18)] max-md:w-[min(300px,82%)] max-md:rotate-0">
              {slides.map((item, slideIndex) => {
                if (slideIndex !== 0 && slideIndex !== index && !prefetchRest) return null;
                const visible = slideIndex === index;
                const motion =
                  visible && animateSlide && !reduced
                    ? direction >= 0
                      ? "slide-enter-media-forward"
                      : "slide-enter-media-back"
                    : "";
                return (
                  <CMSImage
                    key={item.image?.url || slideIndex}
                    asset={item.image}
                    className={
                      visible
                        ? `max-h-[520px] w-full object-contain max-md:mx-auto max-md:h-[250px] max-md:w-auto max-md:max-w-full ${motion}`
                        : "pointer-events-none absolute inset-0 max-h-[520px] w-full object-contain opacity-0 max-md:mx-auto max-md:h-[250px] max-md:w-auto max-md:max-w-full"
                    }
                    sizes="(max-width: 760px) 90vw, 45vw"
                    priority={slideIndex === 0}
                    loading={slideIndex === 0 ? "eager" : "lazy"}
                  />
                );
              })}
            </div>
            {slide.pills[0] ? (
              <div className="feature-pill absolute right-[7%] top-[24%] hidden items-center gap-2 rounded-2xl border border-foreground/6 bg-white/92 px-3 py-2.5 shadow-[var(--shadow-soft)] backdrop-blur lg:flex">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#fff2ec] text-primary">◌</span>
                <div>
                  <strong className="text-[11px]">{slide.pills[0].title}</strong>
                  <small className="mt-0.5 block text-[9px] text-[#8c9198]">
                    {slide.pills[0].subtitle}
                  </small>
                </div>
              </div>
            ) : null}
            {slide.pills[1] ? (
              <div className="absolute bottom-[22%] left-[5%] hidden items-center gap-2 rounded-2xl border border-foreground/6 bg-white/92 px-3 py-2.5 shadow-[var(--shadow-soft)] backdrop-blur lg:flex">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#fff2ec] text-primary">↗</span>
                <div>
                  <strong className="text-[11px]">{slide.pills[1].title}</strong>
                  <small className="mt-0.5 block text-[9px] text-[#8c9198]">
                    {slide.pills[1].subtitle}
                  </small>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {slides.length > 1 ? (
          <div className="absolute inset-x-0 bottom-7 z-3 flex items-center justify-between px-5 max-md:relative max-md:inset-auto max-md:bottom-auto max-md:px-5 max-md:pb-5 max-md:pt-2 md:inset-x-auto md:right-9 md:justify-end md:gap-2.5 md:px-0">
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition hover:scale-105"
              aria-label="Previous slide"
              onClick={goPrev}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="mx-1.5 text-[10px] tracking-[0.12em] max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2">
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full bg-navy text-white transition hover:scale-105"
              aria-label="Next slide"
              onClick={goNext}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}

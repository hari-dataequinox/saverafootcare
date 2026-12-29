"use client";

import { useEffect, useState } from "react";
import { CMSImage } from "@/components/shared/CMSImage";
import { SlideTransition } from "@/components/shared/SlideTransition";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { selectItemClass } from "@/lib/selection";
import { track } from "@/lib/analytics";
import type { MediaAsset } from "@/types/catalog";

export function ProductGallery({ images }: { images: MediaAsset[] }) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = usePrefersReducedMotion();
  const current = images[active] || images[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setDirection(1);
        setActive((i) => Math.min(i + 1, images.length - 1));
      }
      if (e.key === "ArrowLeft") {
        setDirection(-1);
        setActive((i) => Math.max(i - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length]);

  if (!current) {
    return <div className="min-h-[420px] rounded-[26px] bg-[#f2f4f4]" />;
  }

  return (
    <div className="grid gap-3 max-md:grid-cols-1 md:grid-cols-[78px_1fr]">
      <div className="flex flex-col gap-2 max-md:order-2 max-md:flex-row">
        {images.map((img, i) => (
          <button
            key={img.url + i}
            type="button"
            className={selectItemClass(
              i === active,
              "h-[78px] w-[78px] max-md:w-[70px]",
              "thumb"
            )}
            onClick={() => {
              setDirection(i > active ? 1 : -1);
              setActive(i);
              track("product_image_change", { index: i });
            }}
            aria-label={`View image ${i + 1}`}
            aria-pressed={i === active}
          >
            <CMSImage asset={img} className="h-full w-full object-contain" sizes="78px" />
          </button>
        ))}
      </div>
      <div className="relative grid min-h-[620px] place-items-center overflow-hidden rounded-[26px] bg-[linear-gradient(145deg,#f2f4f4,#faf7f2)] max-md:min-h-[420px]">
        <div className="absolute aspect-square w-[70%] rounded-full bg-[radial-gradient(circle,#fff4ec,#f7e9df_65%,transparent_66%)]" />
        <SlideTransition
          slideKey={`product-image-${active}`}
          direction={direction}
          variant="fade"
          reduced={reduced}
          className="relative h-[76%] w-[82%]"
        >
          <CMSImage
            asset={current}
            className="h-full w-full object-contain drop-shadow-[0_26px_24px_rgba(33,35,38,0.16)]"
            sizes="(max-width: 760px) 90vw, 50vw"
            priority
          />
        </SlideTransition>
      </div>
    </div>
  );
}

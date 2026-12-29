"use client";

import { useEffect, useRef, useState } from "react";
import { ShowcaseProductCard } from "./ShowcaseProductCard";
import { cn } from "@/lib/utils";
import type { ProductCard } from "@/types/catalog";

export function StyleCarousel({
  kicker,
  heading,
  subtitle,
  products,
}: {
  kicker?: string;
  heading?: string;
  subtitle?: string;
  products: ProductCard[];
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scroller.current;
    if (!el || products.length < 2) return;

    const onScroll = () => {
      const children = Array.from(el.children) as HTMLElement[];
      const center = el.scrollLeft + el.clientWidth / 2;
      let closest = 0;
      let min = Number.POSITIVE_INFINITY;
      children.forEach((child, i) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(center - childCenter);
        if (dist < min) {
          min = dist;
          closest = i;
        }
      });
      setActive(closest);
    };

    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [products.length]);

  function scrollTo(index: number) {
    const el = scroller.current;
    const child = el?.children[index] as HTMLElement | undefined;
    if (!el || !child) return;
    el.scrollTo({
      left: child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2,
      behavior: "smooth",
    });
  }

  return (
    <section className="section overflow-hidden">
      <div className="shell mb-8 text-center">
        {kicker ? <span className="kicker justify-center">{kicker}</span> : null}
        {heading ? (
          <h2 className="my-3 text-[clamp(30px,5vw,56px)] font-bold uppercase leading-[0.95] tracking-[-0.04em]">
            {heading}
          </h2>
        ) : null}
        {subtitle ? (
          <p className="mx-auto m-0 max-w-[520px] text-muted-foreground">{subtitle}</p>
        ) : null}
      </div>

      <div className="shell min-w-0 overflow-x-clip">
        <div
          ref={scroller}
          className="flex w-full max-w-full min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scrollbar-none"
        >
          {products.map((product, i) => (
            <div
              key={product.id}
              className={cn(
                "shrink-0 origin-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                i === active
                  ? "scale-100 opacity-100 translate-y-0"
                  : "scale-[0.94] opacity-75 translate-y-1 max-md:scale-100 max-md:opacity-100 max-md:translate-y-0"
              )}
            >
              <ShowcaseProductCard product={product} variant="carousel" priority={i === 0} />
            </div>
          ))}
        </div>
      </div>

      {products.length > 1 ? (
        <div className="mt-6 flex justify-center gap-2">
          {products.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-label={`Go to ${p.name}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-primary" : "w-2 bg-[#d5d8d6]"
              )}
              onClick={() => scrollTo(i)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

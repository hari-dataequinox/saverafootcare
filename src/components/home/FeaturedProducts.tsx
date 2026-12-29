"use client";

import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { SlideTransition } from "@/components/shared/SlideTransition";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { selectItemClass } from "@/lib/selection";
import type { ProductCard } from "@/types/catalog";

export function FeaturedProducts({
  kicker,
  heading,
  subtitle,
  tabs,
  products,
}: {
  kicker?: string;
  heading?: string;
  subtitle?: string;
  tabs: { label: string; audience?: string; productType?: string }[];
  products: ProductCard[];
}) {
  const [tab, setTab] = useState(0);
  const reduced = usePrefersReducedMotion();
  const active = tabs[tab];
  const filtered = useMemo(() => {
    if (!active || active.audience === "all" || !active.audience) {
      if (active?.productType) return products.filter((p) => p.productType === active.productType);
      return products;
    }
    return products.filter((p) => {
      if (active.audience && p.audience !== active.audience) return false;
      if (active.productType && p.productType !== active.productType) return false;
      return true;
    });
  }, [active, products]);

  return (
    <section className="shell section">
      <div className="mb-[30px] flex items-center justify-between gap-[30px] max-md:flex-col max-md:items-start">
        <div className="max-w-[760px]">
          {kicker ? <span className="kicker">{kicker}</span> : null}
          {heading ? (
            <h2 className="my-3 text-[clamp(32px,4vw,54px)] font-bold leading-[0.98] tracking-tight">
              {heading}
            </h2>
          ) : null}
          {subtitle ? <p className="m-0 text-muted-foreground">{subtitle}</p> : null}
        </div>
        {tabs.length > 0 ? (
          <div className="flex flex-wrap justify-end gap-1.5">
            {tabs.map((t, i) => (
              <button
                key={t.label}
                type="button"
                onClick={() => setTab(i)}
                aria-pressed={i === tab}
                className={selectItemClass(i === tab, undefined, "chip")}
              >
                {t.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <SlideTransition slideKey={`featured-tab-${tab}`} variant="fade" reduced={reduced}>
        <ProductGrid products={filtered} variant="home" />
      </SlideTransition>
    </section>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { CMSImage } from "@/components/shared/CMSImage";
import { formatPrice } from "@/lib/commerce/price";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { track } from "@/lib/analytics";
import type { ProductCard } from "@/types/catalog";

const variantStyles = {
  spotlight: {
    card: "min-h-[min(580px,74vh)] max-md:min-h-[440px]",
    imageZone: "min-h-[340px] max-md:min-h-[270px]",
    imageScale: "scale-[1.1] max-md:scale-[1.06]",
    sizes: "(max-width: 760px) 90vw, 42vw",
  },
  standard: {
    card: "min-h-[295px] max-md:min-h-[228px]",
    imageZone: "min-h-[175px] max-md:min-h-[118px]",
    imageScale: "scale-[1.1] max-md:scale-100",
    sizes: "(max-width: 760px) 45vw, 22vw",
  },
  carousel: {
    card: "min-h-[420px] w-[min(300px,calc(100vw-3.5rem))] max-md:min-h-[390px] shrink-0 snap-center",
    imageZone: "min-h-[220px] max-md:min-h-[200px]",
    imageScale: "",
    sizes: "(max-width: 760px) 78vw, 28vw",
  },
} as const;

export function ShowcaseProductCard({
  product,
  variant = "standard",
  priority,
}: {
  product: ProductCard;
  variant?: keyof typeof variantStyles;
  priority?: boolean;
}) {
  const { has, toggle } = useWishlist();
  const wished = has(product.id);
  const sizes = product.sizes?.slice(0, 3) ?? [];
  const styles = variantStyles[variant];
  const compact = variant === "standard";

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[#ececea] bg-[#f3f4f3] shadow-[0_14px_40px_rgba(17,20,25,0.06)]",
        styles.card
      )}
    >
      <div
        className={cn(
          "relative z-2 flex items-start justify-between gap-2 px-4 pt-4 pb-1",
          compact && "max-md:gap-1 max-md:px-2.5 max-md:pt-2.5"
        )}
      >
        <div className="min-w-0">
          <h3
            className={cn(
              "truncate text-[15px] font-bold tracking-tight",
              compact ? "max-md:text-[12px]" : "max-md:text-sm"
            )}
          >
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
          {variant === "carousel" && product.shortDescription ? (
            <p className="mt-0.5 line-clamp-2 text-[10px] leading-relaxed text-[#7a8087]">
              {product.shortDescription}
            </p>
          ) : null}
          <p className={cn("mt-0.5 text-sm font-bold text-primary", compact && "max-md:text-[12px]")}>
            {formatPrice(product.displayPrice, product.currency)}
          </p>
        </div>
        <div className={cn("flex shrink-0 items-center gap-1.5", compact && "max-md:gap-1")}>
          {product.badge ? (
            <span
              className={cn(
                "rounded-full bg-[#1a232c] px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-white",
                compact && "max-md:hidden"
              )}
            >
              {product.badge}
            </span>
          ) : null}
          <button
            type="button"
            className={cn(
              "grid h-8 w-8 place-items-center rounded-full border-0 bg-white/90 text-[#6d737a] shadow-sm",
              compact && "max-md:h-7 max-md:w-7",
              wished && "text-primary"
            )}
            aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
            onClick={() => toggle(product.id)}
          >
            <Heart className={cn("h-3.5 w-3.5", wished && "fill-current")} />
          </button>
        </div>
      </div>

      <Link
        href={`/products/${product.slug}`}
        className={cn(
          "relative mx-auto flex w-full flex-1 items-center justify-center overflow-hidden px-1 py-0",
          styles.imageZone
        )}
        onClick={() => track("product_card_click", { product_id: product.id, surface: variant })}
      >
        <div className="relative h-full w-full">
          <CMSImage
            asset={product.primaryImage}
            fill
            className={cn(
              "object-contain object-center drop-shadow-[0_22px_20px_rgba(32,35,37,0.18)] transition duration-300",
              styles.imageScale
            )}
            sizes={styles.sizes}
            priority={priority}
          />
        </div>
      </Link>

      <div
        className={cn(
          "relative z-2 flex items-end justify-between gap-2 px-4 pb-4 pt-1",
          compact && "max-md:px-2.5 max-md:pb-2.5"
        )}
      >
        <div className={cn("flex flex-wrap items-center gap-1.5", compact && "max-md:gap-1")}>
          {sizes.map((s) => (
            <span
              key={s}
              className={cn(
                "grid h-7 min-w-[28px] place-items-center rounded-full border border-[#dfe1df] bg-white px-2 text-[9px] font-semibold text-[#5f656c]",
                compact && "max-md:hidden"
              )}
            >
              {s}
            </span>
          ))}
          <div className={cn("ml-0.5 flex gap-1", compact && "max-md:ml-0")}>
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                className={cn(
                  "h-3 w-3 rounded-full border border-black/10",
                  compact && "max-md:h-2.5 max-md:w-2.5"
                )}
                style={{ background: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>
        <Link
          href={`/products/${product.slug}`}
          className={cn(
            "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-white shadow-[var(--shadow-glow)] transition hover:scale-105",
            compact && "max-md:h-8 max-md:w-8"
          )}
          aria-label={`View ${product.name}`}
        >
          <ArrowRight className={cn("h-4 w-4", compact && "max-md:h-3.5 max-md:w-3.5")} />
        </Link>
      </div>
    </article>
  );
}

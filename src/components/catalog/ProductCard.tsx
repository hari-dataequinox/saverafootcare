"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { CMSImage } from "@/components/shared/CMSImage";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/commerce/price";
import { useWishlist } from "@/context/WishlistContext";
import { track } from "@/lib/analytics";
import type { ProductCard } from "@/types/catalog";

export function ProductCardView({
  product,
  priority,
}: {
  product: ProductCard;
  priority?: boolean;
}) {
  const { has, toggle } = useWishlist();
  const wished = has(product.id);

  return (
    <article className="product-card">
      <div className="relative h-[290px] overflow-hidden bg-gradient-to-b from-[#fafbfb] to-[#f4f4f2] max-md:h-[148px]">
        {product.badge ? (
          <span className="absolute left-3.5 top-3.5 z-2 max-md:left-2 max-md:top-2">
            <Badge>{product.badge}</Badge>
          </span>
        ) : null}
        <button
          type="button"
          className={cn(
            "absolute right-3 top-2.5 z-3 grid h-[35px] w-[35px] place-items-center rounded-full border-0 bg-white/82 text-[#58616a] max-md:right-2 max-md:top-2 max-md:h-8 max-md:w-8",
            wished && "text-primary"
          )}
          aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
          onClick={() => toggle(product.id)}
        >
          <Heart className={cn("h-4 w-4", wished && "fill-current")} />
        </button>
        <Link
          href={`/products/${product.slug}`}
          className="block h-full px-[26px] pb-5 pt-[34px] max-md:px-3 max-md:pb-2 max-md:pt-8"
          onClick={() => track("product_card_click", { product_id: product.id })}
        >
          <CMSImage
            asset={product.primaryImage}
            className="h-full w-full object-contain drop-shadow-[0_17px_14px_rgba(32,35,37,0.14)] transition-transform duration-350"
            sizes="(max-width: 760px) 50vw, 25vw"
            priority={priority}
          />
        </Link>
        <Link
          href={`/products/${product.slug}`}
          className="product-card__quick absolute right-3 bottom-3 z-3 flex h-[38px] translate-y-[55px] items-center gap-1.5 rounded-full bg-[#111820] px-3 text-white opacity-0 transition duration-250 max-md:hidden"
        >
          <span className="text-[10px]">View details</span>
        </Link>
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-x-2.5 gap-y-1 p-4 max-md:gap-x-1.5 max-md:p-2.5">
        <div>
          <div className="text-[9px] uppercase tracking-[0.08em] text-[#8d9297] max-md:truncate">
            {product.productType} · {product.audience}
          </div>
          <h3 className="mt-1 text-base font-semibold max-md:text-[13px] max-md:leading-tight">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
        </div>
        <div className="pt-3 text-sm font-bold max-md:pt-3.5 max-md:text-[12px]">
          {formatPrice(product.displayPrice, product.currency)}
        </div>
        <div className="col-span-full mt-2.5 flex items-center justify-between">
          <div className="flex gap-1.5">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                className="h-2.5 w-2.5 rounded-full border border-black/8"
                style={{ background: c.hex }}
                title={c.name}
              />
            ))}
          </div>
          {product.rating ? (
            <span className="text-[10px] text-[#7c838a]">★ {product.rating.toFixed(1)}</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

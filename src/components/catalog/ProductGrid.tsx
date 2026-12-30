import { ProductCardView } from "./ProductCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import type { ProductCard } from "@/types/catalog";

export function ProductGrid({
  products,
  variant = "home",
}: {
  products: ProductCard[];
  variant?: "home" | "catalog";
}) {
  if (products.length === 0) {
    return (
      <EmptyState
        title="No styles in this view"
        description="Try clearing filters or browsing another collection."
      />
    );
  }
  return (
    <div
      className={cn(
        "grid gap-3.5 max-md:gap-2.5",
        variant === "home"
          ? "grid-cols-4 max-[1100px]:grid-cols-2"
          : "grid-cols-3 max-[1100px]:grid-cols-2"
      )}
    >
      {products.map((p, i) => (
        <ProductCardView key={p.id} product={p} priority={i < 4} />
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-4 gap-3.5 max-[1100px]:grid-cols-2 max-md:gap-2.5">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-[20px] bg-white">
          <Skeleton className="h-[290px] w-full max-md:h-[148px]" />
          <div className="space-y-2 p-4">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-5 w-40" />
          </div>
        </div>
      ))}
    </div>
  );
}

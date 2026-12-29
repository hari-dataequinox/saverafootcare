"use client";

import { useEffect, useState } from "react";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { EmptyState } from "@/components/ui/Badge";
import { useWishlist } from "@/context/WishlistContext";
import type { ProductCard } from "@/types/catalog";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function WishlistPage() {
  const { ids } = useWishlist();
  const [products, setProducts] = useState<ProductCard[]>([]);

  useEffect(() => {
    if (ids.length === 0) {
      setProducts([]);
      return;
    }
    fetch(`/api/search?ids=${ids.join(",")}`)
      .then((r) => r.json())
      .then((d: { docs?: ProductCard[] }) => setProducts(d.docs ?? []))
      .catch(() => setProducts([]));
  }, [ids]);

  return (
    <div className="shell pb-20 pt-10">
      <span className="kicker">SAVED</span>
      <h1 className="mt-3 mb-8 text-[clamp(36px,5vw,64px)] font-bold tracking-tight">Wishlist</h1>
      {ids.length === 0 ? (
        <EmptyState
          title="Nothing saved yet"
          description="Tap the heart on a product card to keep it here on this device."
          action={
            <Link href="/collections">
              <Button>Browse collections</Button>
            </Link>
          }
        />
      ) : (
        <ProductGrid products={products} variant="catalog" />
      )}
    </div>
  );
}

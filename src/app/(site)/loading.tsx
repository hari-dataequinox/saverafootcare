import { ProductGridSkeleton } from "@/components/catalog/ProductGrid";

export default function Loading() {
  return (
    <div className="shell py-16">
      <ProductGridSkeleton />
    </div>
  );
}

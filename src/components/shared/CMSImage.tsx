import Image from "next/image";
import type { MediaAsset } from "@/types/catalog";
import { cn } from "@/lib/utils";

export function CMSImage({
  asset,
  className,
  sizes,
  priority,
  fill,
  loading,
}: {
  asset?: MediaAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  loading?: "eager" | "lazy";
}) {
  if (!asset?.url) return null;
  // Hero/card files are already sized WebP, so skip a second optimizer hop.
  const unoptimized =
    asset.url.startsWith("/api/media/file/") || asset.url.startsWith("/media/");
  const fetchPriority = priority ? "high" : undefined;
  if (fill) {
    return (
      <Image
        src={asset.url}
        alt={asset.alt || ""}
        fill
        className={cn("object-contain", className)}
        sizes={sizes}
        priority={priority}
        fetchPriority={fetchPriority}
        loading={priority ? "eager" : loading}
        unoptimized={unoptimized}
      />
    );
  }
  return (
    <Image
      src={asset.url}
      alt={asset.alt || ""}
      width={asset.width || 800}
      height={asset.height || 800}
      className={className}
      sizes={sizes}
      priority={priority}
      fetchPriority={fetchPriority}
      loading={priority ? "eager" : loading}
      unoptimized={unoptimized}
    />
  );
}

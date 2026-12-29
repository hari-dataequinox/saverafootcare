import Image from "next/image";
import type { MediaAsset } from "@/types/catalog";
import { cn } from "@/lib/utils";

export function CMSImage({
  asset,
  className,
  sizes,
  priority,
  fill,
}: {
  asset?: MediaAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
}) {
  if (!asset?.url) return null;
  if (fill) {
    return (
      <Image
        src={asset.url}
        alt={asset.alt || ""}
        fill
        className={cn("object-contain", className)}
        sizes={sizes}
        priority={priority}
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
    />
  );
}

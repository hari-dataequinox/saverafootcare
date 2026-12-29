"use client";

import { cn } from "@/lib/utils";

type SlideVariant = "fade" | "content" | "media" | "image" | "grid";

export function SlideTransition({
  slideKey,
  direction = 1,
  variant = "fade",
  reduced = false,
  className,
  children,
}: {
  slideKey: string | number;
  direction?: number;
  variant?: SlideVariant;
  reduced?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const motionClass =
    variant === "content"
      ? "slide-enter-content"
      : variant === "media"
        ? direction >= 0
          ? "slide-enter-media-forward"
          : "slide-enter-media-back"
        : variant === "image"
          ? direction >= 0
            ? "slide-enter-image-forward"
            : "slide-enter-image-back"
        : variant === "grid"
          ? "slide-enter-grid"
          : "slide-enter-fade";

  return (
    <div key={slideKey} className={cn(!reduced && motionClass, className)}>
      {children}
    </div>
  );
}

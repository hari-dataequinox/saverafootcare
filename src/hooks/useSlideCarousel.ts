"use client";

import { useCallback, useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export function useSlideCarousel(length: number, autoMs?: number) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (next: number) => {
      if (length < 1) return;
      const normalized = ((next % length) + length) % length;
      setIndex((current) => {
        if (current === normalized) return current;
        setDirection(normalized > current ? 1 : -1);
        return normalized;
      });
    },
    [length]
  );

  const goNext = useCallback(() => {
    if (length < 2) return;
    setDirection(1);
    setIndex((i) => (i + 1) % length);
  }, [length]);

  const goPrev = useCallback(() => {
    if (length < 2) return;
    setDirection(-1);
    setIndex((i) => (i - 1 + length) % length);
  }, [length]);

  useEffect(() => {
    if (!autoMs || length < 2 || reduced) return;
    const id = window.setInterval(goNext, autoMs);
    return () => window.clearInterval(id);
  }, [autoMs, goNext, length, reduced]);

  return { index, direction, reduced, goTo, goNext, goPrev };
}

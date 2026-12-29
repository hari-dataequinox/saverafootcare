"use client";

import { useEffect, useState } from "react";

const LG_MIN_WIDTH = 1024;

/** True when viewport is at least Tailwind `lg` (1024px). */
export function useIsLgUp(): boolean {
  const [lgUp, setLgUp] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${LG_MIN_WIDTH}px)`);
    const onChange = () => setLgUp(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return lgUp;
}

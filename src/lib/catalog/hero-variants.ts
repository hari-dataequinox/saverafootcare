export type HeroVariant = "classic" | "immersive";

const PAGE_BG = "247, 247, 244";

export function resolveHeroVariant(cmsVariant?: string | null): HeroVariant {
  const env = process.env.NEXT_PUBLIC_HERO_VARIANT;
  if (env === "classic" || env === "immersive") return env;
  return cmsVariant === "immersive" ? "immersive" : "classic";
}

export function splitHeroHeadline(headline: string): [string, string] {
  const bySentence = headline.split(/(?<=[.!?])\s+/);
  if (bySentence.length >= 2) {
    return [bySentence[0], bySentence.slice(1).join(" ")];
  }
  const words = headline.trim().split(/\s+/);
  if (words.length <= 2) return [headline, ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

type ClassicHeroPalette = {
  background: string;
  cornerGlow: string;
  productHalo: string;
};

/** Shared page tones — every slide uses the same gradient structure with a whisper of theme colour. */
const HERO_BASE = "#f7f7f4";
const HERO_MID = "#faf9f7";

function classicPalette(
  tint: string,
  cornerRgb: string,
  halo: [string, string, string, string],
): ClassicHeroPalette {
  const [center, mid, edge, fade] = halo;
  return {
    background: `linear-gradient(125deg, ${HERO_BASE} 0%, ${HERO_MID} 46%, ${tint} 100%)`,
    cornerGlow: `radial-gradient(circle, rgba(${cornerRgb}, 0.14), rgba(${cornerRgb}, 0) 70%)`,
    productHalo: `radial-gradient(circle at 42% 38%, ${center}, ${mid} 46%, ${edge} 48%, ${fade} 74%)`,
  };
}

export const classicHeroPalettes: Record<string, ClassicHeroPalette> = {
  peach: classicPalette(
    "#f6f2ec",
    "195, 175, 155",
    ["#f3ece4", "#e8ddd2", "#ddd0c4", "rgba(221, 208, 196, 0.06)"],
  ),
  storm: classicPalette(
    "#f2f3f1",
    "172, 178, 170",
    ["#eceee8", "#e0e4dc", "#d4d9d0", "rgba(212, 217, 208, 0.06)"],
  ),
  rose: classicPalette(
    "#f6f0ed",
    "190, 168, 158",
    ["#f0e6e2", "#e6d6ce", "#dcc8be", "rgba(220, 200, 190, 0.06)"],
  ),
  sand: classicPalette(
    "#f5f1ea",
    "185, 168, 145",
    ["#efe8de", "#e4d9ca", "#d9ccb8", "rgba(217, 204, 184, 0.06)"],
  ),
  mint: classicPalette(
    "#f1f3f0",
    "165, 180, 168",
    ["#e8eeea", "#dce8e0", "#d0ddd4", "rgba(208, 221, 212, 0.06)"],
  ),
};

export function classicHeroPalette(theme?: string) {
  return classicHeroPalettes[theme || "peach"] ?? classicHeroPalettes.peach;
}

type ImmersivePalette = {
  /** Center glow — always fades to page background */
  glow: string;
  halo: string;
  streakA: string;
  streakB: string;
  swatches: string[];
};

export const immersivePalettes: Record<string, ImmersivePalette> = {
  peach: {
    glow: `radial-gradient(ellipse 90% 85% at 52% 42%, rgba(255, 196, 150, 0.38) 0%, rgba(${PAGE_BG}, 0.55) 52%, rgba(${PAGE_BG}, 1) 78%)`,
    halo: `radial-gradient(circle at 50% 50%, rgba(212, 247, 160, 0.38) 0%, rgba(255, 220, 180, 0.14) 42%, rgba(${PAGE_BG}, 0) 72%)`,
    streakA: "rgba(255, 130, 80, 0.32)",
    streakB: "rgba(255, 210, 140, 0.28)",
    swatches: ["#4a6275", "#ff6233", "#d4f7a0"],
  },
  storm: {
    glow: `radial-gradient(ellipse 90% 85% at 52% 42%, rgba(210, 222, 232, 0.34) 0%, rgba(${PAGE_BG}, 0.5) 54%, rgba(${PAGE_BG}, 1) 80%)`,
    halo: `radial-gradient(circle at 50% 50%, rgba(196, 218, 232, 0.32) 0%, rgba(230, 225, 218, 0.12) 44%, rgba(${PAGE_BG}, 0) 74%)`,
    streakA: "rgba(140, 175, 205, 0.28)",
    streakB: "rgba(255, 190, 140, 0.22)",
    swatches: ["#4a6275", "#8fa9b8", "#f0c89a"],
  },
};

export function immersivePalette(theme?: string) {
  return immersivePalettes[theme || "peach"] ?? immersivePalettes.peach;
}

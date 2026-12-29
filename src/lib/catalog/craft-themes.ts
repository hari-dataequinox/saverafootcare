export type CraftThemeKey = "outdoor" | "everyday" | "weather" | "indoor" | "play";

export const CRAFT_THEME_ORDER: CraftThemeKey[] = ["outdoor", "everyday", "weather", "indoor", "play"];

export const craftThemeStyles: Record<
  CraftThemeKey,
  { scene: string; glow: string; floor: string; chip: string; chipClass: string }
> = {
  outdoor: {
    scene: "bg-[linear-gradient(155deg,#243a2f_0%,#3f5f4a_38%,#7fa383_72%,#c8dcc0_100%)]",
    glow: "bg-[radial-gradient(circle_at_78%_22%,rgba(255,228,170,0.42),transparent_52%)]",
    floor: "bg-[radial-gradient(ellipse_at_50%_100%,rgba(18,32,24,0.28),transparent_68%)]",
    chip: "Trail & terrain",
    chipClass: "border-white/35 bg-white/22 text-white",
  },
  everyday: {
    scene: "bg-[linear-gradient(145deg,#f8ece4_0%,#efd9cf_45%,#e8c9bb_100%)]",
    glow: "bg-[radial-gradient(circle_at_24%_18%,rgba(255,255,255,0.75),transparent_48%)]",
    floor: "bg-[radial-gradient(ellipse_at_50%_100%,rgba(120,78,58,0.12),transparent_70%)]",
    chip: "Everyday ease",
    chipClass: "border-[#d8c3b6]/80 bg-white/72 text-[#5c4a3f]",
  },
  weather: {
    scene: "bg-[linear-gradient(160deg,#2c3f4f_0%,#4f6c7f_42%,#8fa9b8_78%,#c5d5de_100%)]",
    glow: "bg-[radial-gradient(circle_at_30%_24%,rgba(220,232,240,0.5),transparent_50%)]",
    floor: "bg-[radial-gradient(ellipse_at_50%_100%,rgba(20,35,48,0.25),transparent_68%)]",
    chip: "All-weather",
    chipClass: "border-white/35 bg-white/22 text-white",
  },
  indoor: {
    scene: "bg-[linear-gradient(145deg,#f3efe8_0%,#e7dfd4_50%,#d9cfc2_100%)]",
    glow: "bg-[radial-gradient(circle_at_70%_20%,rgba(255,252,246,0.9),transparent_45%)]",
    floor: "bg-[radial-gradient(ellipse_at_50%_100%,rgba(90,74,58,0.1),transparent_72%)]",
    chip: "Indoor comfort",
    chipClass: "border-[#d5cdc2]/90 bg-white/78 text-[#5f574f]",
  },
  play: {
    scene: "bg-[linear-gradient(145deg,#dff3f0_0%,#b9e8df_38%,#8fd4c8_72%,#f6e7a2_100%)]",
    glow: "bg-[radial-gradient(circle_at_82%_18%,rgba(255,248,210,0.65),transparent_50%)]",
    floor: "bg-[radial-gradient(ellipse_at_50%_100%,rgba(42,110,100,0.14),transparent_70%)]",
    chip: "Active days",
    chipClass: "border-white/70 bg-white/75 text-[#2f6f66]",
  },
};

export function resolveCraftTheme(theme: string | undefined, index: number): CraftThemeKey {
  if (theme && theme in craftThemeStyles) return theme as CraftThemeKey;
  return CRAFT_THEME_ORDER[index % CRAFT_THEME_ORDER.length];
}

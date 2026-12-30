import { Check } from "lucide-react";
import { CMSImage } from "@/components/shared/CMSImage";
import { craftThemeStyles, resolveCraftTheme } from "@/lib/catalog/craft-themes";
import { cn } from "@/lib/utils";
import type { CraftHighlight } from "@/types/catalog";

export function CraftHighlights({
  kicker,
  heading,
  subtitle,
  highlights,
}: {
  kicker?: string;
  heading?: string;
  subtitle?: string;
  highlights: CraftHighlight[];
}) {
  return (
    <section className="shell section">
      <div className="mb-10 text-center">
        {kicker ? <span className="kicker justify-center">{kicker}</span> : null}
        {heading ? (
          <h2 className="my-3 text-[clamp(28px,4vw,48px)] font-bold leading-[0.98] tracking-tight">
            {heading}
          </h2>
        ) : null}
        {subtitle ? (
          <p className="mx-auto m-0 max-w-[560px] text-muted-foreground">{subtitle}</p>
        ) : null}
      </div>

      <div className="grid gap-4 max-md:grid-cols-2 max-md:gap-2.5 md:grid-cols-3 md:grid-rows-2">
        {highlights.map((item, i) => {
          const themeKey = resolveCraftTheme(item.theme, i);
          const theme = craftThemeStyles[themeKey];
          const isWide = item.span === "wide";

          return (
            <article
              key={`${item.title}-${i}`}
              className={cn(
                "group flex flex-col overflow-hidden rounded-[24px] border border-[#ececea] bg-white shadow-[0_16px_40px_rgba(17,20,25,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(17,20,25,0.08)] max-md:rounded-[18px]",
                isWide && "md:col-span-2",
                item.span === "compact" && "md:col-span-1",
                item.span === "standard" && "md:col-span-1"
              )}
            >
              <div
                className={cn(
                  "relative overflow-hidden",
                  isWide ? "min-h-[240px] max-md:min-h-[128px] md:min-h-[280px]" : "min-h-[205px] max-md:min-h-[128px] md:min-h-[230px]"
                )}
              >
                <div className={cn("absolute inset-0", theme.scene)} />
                <div className={cn("absolute inset-0", theme.glow)} />
                <div className={cn("absolute inset-x-0 bottom-0 h-[42%]", theme.floor)} />

                <span
                  className={cn(
                    "absolute top-4 left-4 rounded-full border px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] uppercase backdrop-blur-sm max-md:top-2 max-md:left-2 max-md:px-2 max-md:py-0.5 max-md:text-[8px]",
                    theme.chipClass
                  )}
                >
                  {theme.chip}
                </span>

                <div
                  className={cn(
                    "absolute inset-x-[5%] top-[8%] bottom-[2%]",
                    isWide ? "md:inset-x-[10%]" : "md:inset-x-[7%]"
                  )}
                >
                  <CMSImage
                    asset={item.image}
                    fill
                    className="object-contain object-bottom drop-shadow-[0_20px_18px_rgba(18,24,28,0.22)] scale-[1.1] transition duration-500 group-hover:scale-[1.14]"
                    sizes={isWide ? "(max-width: 760px) 45vw, 50vw" : "(max-width: 760px) 45vw, 28vw"}
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-center border-t border-[#f0f1f0] px-5 py-4 max-md:px-3 max-md:py-3">
                <div className="flex items-start gap-2.5 max-md:gap-1.5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#fff2ec] text-primary max-md:hidden">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold leading-tight text-[#1a232c] max-md:text-[13px]">{item.title}</h3>
                    <p className="mt-1.5 mb-0 text-[12px] leading-relaxed text-[#6d737a] max-md:line-clamp-3 max-md:text-[11px]">{item.body}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

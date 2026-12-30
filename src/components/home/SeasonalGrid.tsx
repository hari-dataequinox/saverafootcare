import Link from "next/link";
import { CMSImage } from "@/components/shared/CMSImage";
import { cn } from "@/lib/utils";
import type { CampaignCard } from "@/types/catalog";

export function SeasonalGrid({
  kicker,
  heading,
  subtitle,
  campaigns,
}: {
  kicker?: string;
  heading?: string;
  subtitle?: string;
  campaigns: CampaignCard[];
}) {
  return (
    <section className="shell section">
      <div className="mb-[30px] max-w-[760px]">
        {kicker ? <span className="kicker">{kicker}</span> : null}
        {heading ? (
          <h2 className="my-3 text-[clamp(32px,4vw,54px)] font-bold leading-[0.98] tracking-tight">
            {heading}
          </h2>
        ) : null}
        {subtitle ? <p className="m-0 text-muted-foreground">{subtitle}</p> : null}
      </div>
      <div className="grid grid-cols-[1.15fr_1fr_1fr] gap-3.5 max-[1100px]:grid-cols-2 max-md:gap-2.5">
        {campaigns.map((c, i) => (
          <article
            key={c.id}
            className={cn(
              "relative flex h-[330px] overflow-hidden rounded-[22px] max-md:h-auto max-md:min-h-0 max-md:flex-col max-md:rounded-[18px]",
              i === 0 && "max-[1100px]:col-span-2 max-md:col-span-1"
            )}
          >
            <div
              className={cn(
                "absolute inset-0 max-md:relative max-md:order-2 max-md:min-h-[110px]",
                c.theme === "aqua"
                  ? "bg-[linear-gradient(120deg,#1a6b78,#6fa8b0_55%,#d7e8ea)]"
                  : c.theme === "sand"
                    ? "bg-[linear-gradient(120deg,#4a2c1a,#8b6548_55%,#e8d9c8)]"
                    : "bg-[linear-gradient(120deg,#0a1520,#1e3648_55%,#9eb0bc)]"
              )}
            >
              <div className="absolute inset-0 max-md:static max-md:flex max-md:h-full max-md:items-center max-md:justify-center max-md:p-5">
                <div className="absolute right-[-2%] bottom-[-6%] h-[82%] w-[56%] max-md:relative max-md:right-0 max-md:bottom-0 max-md:h-[96px] max-md:w-[70%]">
                  <CMSImage
                    asset={c.image}
                    className="h-full w-full object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,0.28)]"
                    sizes="(max-width: 760px) 45vw, 30vw"
                  />
                </div>
              </div>
              <div
                className={cn(
                  "pointer-events-none absolute inset-0 max-md:hidden",
                  c.theme === "aqua"
                    ? "bg-[linear-gradient(90deg,rgba(21,87,102,0.9),rgba(21,87,102,0.5)_40%,rgba(21,87,102,0.06)_78%)]"
                    : c.theme === "sand"
                      ? "bg-[linear-gradient(90deg,rgba(71,42,25,0.9),rgba(71,42,25,0.48)_40%,rgba(71,42,25,0.06)_78%)]"
                      : "bg-[linear-gradient(90deg,rgba(9,20,29,0.94),rgba(9,20,29,0.55)_40%,rgba(9,20,29,0.06)_75%)]"
                )}
              />
            </div>

            <div className="relative z-2 flex max-w-[56%] flex-col justify-start p-7 text-white max-md:order-1 max-md:max-w-none max-md:bg-[#111a23] max-md:p-3">
              <span className="text-[9px] tracking-[0.14em] text-white/75">
                {c.eyebrow || c.title}
              </span>
              <h3 className="my-3 text-[26px] leading-[1.03] font-bold max-md:my-1.5 max-md:text-[15px]">
                {c.headline || c.title}
              </h3>
              {c.body ? (
                <p className="text-[11px] leading-relaxed text-white/78 max-md:line-clamp-2 max-md:text-[11px]">
                  {c.body}
                </p>
              ) : null}
              <Link
                href={c.ctaDestination || `/seasonal/${c.slug}`}
                className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold"
              >
                {c.ctaLabel || "Explore"} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

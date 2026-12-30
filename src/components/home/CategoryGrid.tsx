import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CMSImage } from "@/components/shared/CMSImage";
import { cn } from "@/lib/utils";
import type { CategoryTile } from "@/types/catalog";

const themeClass: Record<string, string> = {
  blue: "bg-soft-blue",
  rose: "bg-soft-rose",
  mint: "bg-soft-mint",
  sand: "bg-soft-sand",
};

export function CategoryGrid({
  kicker,
  heading,
  subtitle,
  viewAllUrl,
  viewAllLabel,
  categories,
}: {
  kicker?: string;
  heading?: string;
  subtitle?: string;
  viewAllUrl?: string;
  viewAllLabel?: string;
  categories: CategoryTile[];
}) {
  return (
    <section className="shell section">
      <div className="mb-[30px] flex items-end justify-between gap-[30px] max-md:flex-col max-md:items-start">
        <div className="max-w-[760px]">
          {kicker ? <span className="kicker">{kicker}</span> : null}
          {heading ? (
            <h2 className="my-3 text-[clamp(32px,4vw,54px)] font-bold leading-[0.98] tracking-[-0.05em]">
              {heading}
            </h2>
          ) : null}
          {subtitle ? <p className="m-0 text-base leading-relaxed text-muted-foreground">{subtitle}</p> : null}
        </div>
        {viewAllUrl ? (
          <Link href={viewAllUrl} className="inline-flex items-center gap-2 text-sm font-bold whitespace-nowrap">
            {viewAllLabel || "View all"} →
          </Link>
        ) : null}
      </div>
      <div className="grid grid-cols-4 gap-3.5 max-[1100px]:grid-cols-2 max-md:gap-2.5">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={cat.href}
            className={cn(
              "relative flex min-h-[285px] overflow-hidden rounded-[22px] border border-foreground/4 p-6 max-md:min-h-[188px] max-md:rounded-[18px] max-md:p-3.5",
              themeClass[cat.theme || "blue"] || "bg-soft-blue"
            )}
          >
            <div className="relative z-2">
              <span className="text-[10px] text-[#8d9298] max-md:text-[9px]">Collection</span>
              <h3 className="my-1 text-[26px] font-bold max-md:text-[18px]">{cat.name}</h3>
              {cat.subtitle ? (
                <p className="m-0 max-w-[180px] text-xs text-[#6d737b] max-md:line-clamp-2 max-md:max-w-none max-md:pr-7 max-md:text-[11px]">
                  {cat.subtitle}
                </p>
              ) : null}
            </div>
            <div className="absolute inset-x-3 bottom-3 top-[34%] max-md:inset-x-2 max-md:bottom-2 max-md:top-[42%]">
              <div className="relative h-full w-full">
                <CMSImage
                  asset={cat.image}
                  fill
                  className="object-contain object-bottom drop-shadow-[0_14px_15px_rgba(48,49,50,0.12)]"
                  sizes="(max-width: 760px) 45vw, 25vw"
                />
              </div>
            </div>
            <span className="absolute right-[18px] bottom-[18px] z-3 grid h-[38px] w-[38px] place-items-center rounded-full bg-navy text-white max-md:right-2.5 max-md:bottom-2.5 max-md:h-8 max-md:w-8">
              <ArrowUpRight className="h-4 w-4 max-md:h-3.5 max-md:w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

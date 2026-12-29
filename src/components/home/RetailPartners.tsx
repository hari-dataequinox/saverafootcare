import Link from "next/link";
import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function RetailPartners({
  kicker,
  heading,
  subtitle,
  body,
  brands,
  highlights,
  ctaLabel,
  ctaUrl,
  secondaryCtaLabel,
  secondaryCtaUrl,
}: {
  kicker?: string;
  heading?: string;
  subtitle?: string;
  body?: string;
  brands: string[];
  highlights?: { value: string; label: string }[];
  ctaLabel?: string;
  ctaUrl?: string;
  secondaryCtaLabel?: string;
  secondaryCtaUrl?: string;
}) {
  return (
    <section className="section">
      <div className="shell">
        <div className="grid gap-10 overflow-hidden rounded-[28px] border border-[#ececea] bg-[linear-gradient(135deg,#fff8f4_0%,#f4f7f6_52%,#eef3f6_100%)] p-8 max-md:p-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:p-12">
          <div>
            {kicker ? <span className="kicker">{kicker}</span> : null}
            {heading ? (
              <h2 className="my-4 text-[clamp(30px,4.5vw,52px)] font-bold uppercase leading-[0.95] tracking-[-0.04em]">
                {heading}
              </h2>
            ) : null}
            {subtitle ? <p className="mb-4 max-w-[560px] text-muted-foreground">{subtitle}</p> : null}
            {body ? <p className="max-w-[560px] text-sm leading-relaxed text-[#6d737a]">{body}</p> : null}

            {highlights && highlights.length > 0 ? (
              <div className="mt-8 flex flex-wrap gap-6">
                {highlights.map((item) => (
                  <div key={item.label}>
                    <p className="text-[28px] font-bold tracking-tight text-primary">{item.value}</p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-[#7a8087]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-3">
              {ctaLabel && ctaUrl ? (
                <Link href={ctaUrl}>
                  <Button className="gap-2">
                    <MapPin className="h-4 w-4" />
                    {ctaLabel}
                  </Button>
                </Link>
              ) : null}
              {secondaryCtaLabel && secondaryCtaUrl ? (
                <Link
                  href={secondaryCtaUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d9ddd9] bg-white px-5 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary"
                >
                  <Phone className="h-4 w-4" />
                  {secondaryCtaLabel}
                </Link>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="rounded-[22px] border border-white/80 bg-white/80 p-6 shadow-[0_18px_40px_rgba(17,20,25,0.06)] backdrop-blur-sm">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#1a232c]">
                <Star className="h-4 w-4 fill-primary text-primary" />
                Trusted brands in store
              </div>
              <p className="mb-5 text-xs leading-relaxed text-[#7a8087]">
                Alongside the Savera collection, our Kozhikode showroom stocks leading footwear names for
                men, women and kids.
              </p>
              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <span
                    key={brand}
                    className="rounded-full border border-[#e4e6e4] bg-[#f7f8f7] px-3 py-1.5 text-[11px] font-semibold text-[#4f565d]"
                  >
                    {brand}
                  </span>
                ))}
              </div>
              <Link
                href="/collections"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
              >
                Browse the Savera collection
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

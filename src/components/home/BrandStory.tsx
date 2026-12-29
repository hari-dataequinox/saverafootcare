import { CMSImage } from "@/components/shared/CMSImage";
import type { MediaAsset } from "@/types/catalog";

export function BrandStory({
  kicker,
  heading,
  body,
  image,
  features,
  miniCards,
}: {
  kicker?: string;
  heading?: string;
  body?: string;
  image?: MediaAsset;
  features: { index?: string; title?: string; body?: string }[];
  miniCards: { title?: string; subtitle?: string }[];
}) {
  return (
    <section className="shell section grid items-stretch gap-[60px] max-md:grid-cols-1 md:grid-cols-[0.88fr_1.12fr]">
      <div className="py-[30px]">
        {kicker ? <span className="kicker">{kicker}</span> : null}
        {heading ? (
          <h2 className="my-4 text-[clamp(42px,5vw,68px)] font-bold leading-[0.98] tracking-[-0.055em]">
            {heading}
          </h2>
        ) : null}
        {body ? <p className="max-w-[620px] leading-[1.7] text-[#6f747b]">{body}</p> : null}
        <div className="mt-[38px] grid grid-cols-2 border-t border-border max-md:grid-cols-1">
          {features.map((f) => (
            <div
              key={f.title}
              className="grid grid-cols-[34px_1fr] gap-x-2 border-b border-border py-5 pr-[18px] odd:border-r max-md:odd:border-r-0 max-md:even:pl-0 even:pl-[18px]"
            >
              <span className="pt-0.5 text-[10px] text-primary">{f.index}</span>
              <strong className="text-[13px]">{f.title}</strong>
              <p className="col-start-2 mt-1 text-[11px] text-[#8a9096]">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="grid min-h-[560px] grid-cols-[1fr_180px] gap-3 max-md:grid-cols-1 max-md:min-h-0">
        <div className="relative grid place-items-center overflow-hidden rounded-[25px] bg-[linear-gradient(145deg,#dfe9ee,#f7efe9)]">
          <div className="absolute inset-auto -right-[10%] bottom-[-17%] left-[30%] h-[60%] -skew-x-[18deg] bg-[linear-gradient(155deg,#ff8c63,#e04c27)]" />
          <div className="relative z-1 w-[88%]">
            <CMSImage asset={image} className="w-full object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.2)]" sizes="40vw" />
          </div>
        </div>
        <div className="grid grid-rows-2 gap-3 max-md:grid-cols-2 max-md:grid-rows-none">
          {miniCards.map((card, i) => (
            <div
              key={card.title}
              className="flex flex-col justify-end rounded-[20px] p-[22px]"
              style={{ background: i === 0 ? "#dceaf5" : "#f5e7da" }}
            >
              <span className="mb-auto grid h-[34px] w-[34px] place-items-center rounded-full bg-white/75">
                {i === 0 ? "↗" : "◌"}
              </span>
              <strong className="text-sm">{card.title}</strong>
              <small className="mt-1 text-[#747a80]">{card.subtitle}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

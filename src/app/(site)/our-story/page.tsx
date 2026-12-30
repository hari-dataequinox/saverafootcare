import { getOurStory } from "@/lib/payload/queries";
import { buildMetadata } from "@/lib/seo";
import { CMSImage } from "@/components/shared/CMSImage";
import { Button } from "@/components/ui/Button";
import { toMediaAsset } from "@/lib/payload/mappers";
import Link from "next/link";

export const revalidate = 120;

export async function generateMetadata() {
  const story = await getOurStory().catch(() => null);
  return buildMetadata({
    path: "/our-story",
    title: "Our story",
    description: story?.intro || "Comfort is not an extra. It is the starting point.",
  });
}

export default async function OurStoryPage() {
  const story = await getOurStory().catch(() => null);
  const values = story?.values ?? [];
  const partnerBrands = story?.partnerBrands ?? [];

  return (
    <div className="shell story-page pb-20">
      <section className="mt-[18px] grid min-h-[600px] overflow-hidden rounded-[28px] bg-[linear-gradient(110deg,#fff3ed,#f4f6f5)] max-md:min-h-0 max-md:grid-cols-1 md:grid-cols-[1.06fr_0.94fr]">
        <div className="flex flex-col justify-center p-[74px] max-md:p-11">
          <span className="kicker">{story?.eyebrow || "OUR STORY"}</span>
          <h1 className="my-[18px] text-[68px] font-bold leading-[0.93] tracking-[-0.06em] max-md:text-[48px]">
            {story?.headline || "Comfort is not an extra. It is the starting point."}
          </h1>
          <p className="max-w-[620px] text-base leading-[1.7] text-[#6d737a]">
            {story?.intro ||
              "Savera makes everyday footwear for men, women and kids — organized around fit, flexibility and how pairs need to perform in real conditions."}
          </p>
        </div>
        <div className="relative grid min-h-[330px] place-items-center">
          <div className="absolute aspect-square w-[82%] rounded-full bg-[#f8cdb8]" />
          <div className="relative w-[92%] -rotate-[5deg]">
            <CMSImage
              asset={toMediaAsset(story?.heroImage, "hero")}
              className="w-full object-contain drop-shadow-[0_30px_25px_rgba(0,0,0,0.16)]"
              sizes="45vw"
            />
          </div>
        </div>
      </section>

      {values.length > 0 ? (
        <div className="grid grid-cols-4 gap-0 py-[70px] max-md:grid-cols-2 max-[480px]:grid-cols-1">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`px-[30px] py-5 ${i === 0 ? "" : "border-l border-border"} max-md:[&:nth-child(3)]:border-l-0 max-[480px]:border-l-0 max-[480px]:border-t`}
            >
              <span className="text-[10px] text-primary">{v.index}</span>
              <h3 className="my-3 text-[19px] font-bold">{v.title}</h3>
              <p className="text-xs leading-relaxed text-[#7d8288]">{v.body}</p>
            </div>
          ))}
        </div>
      ) : null}

      <section className="grid overflow-hidden rounded-[28px] bg-white max-md:grid-cols-1 md:grid-cols-2">
        <div className="grid min-h-[520px] place-items-center bg-[#ede3dc] max-md:min-h-[330px]">
          <div className="w-[75%]">
            <CMSImage
              asset={toMediaAsset(story?.splitImage, "hero")}
              className="w-full object-contain drop-shadow-[0_26px_20px_rgba(0,0,0,0.16)]"
              sizes="40vw"
            />
          </div>
        </div>
        <div className="flex flex-col items-start justify-center p-[62px] max-md:p-9">
          <span className="kicker">THE SAVERA COLLECTION</span>
          <h2 className="my-4 text-[48px] font-bold leading-[0.98] tracking-tight max-md:text-[38px]">
            {story?.splitHeading || "A complete footwear family, not a single silhouette."}
          </h2>
          <p className="mb-6 leading-relaxed text-[#747a80]">
            {story?.splitBody ||
              "From monsoon-ready sandals to everyday formal loafers, the catalog is built to stay useful as seasons change."}
          </p>
          <Link href={story?.splitCtaUrl || "/collections"}>
            <Button>{story?.splitCtaLabel || "Explore the collection"} →</Button>
          </Link>
        </div>
      </section>

      {story?.retailHeading || partnerBrands.length > 0 ? (
        <section className="mt-10 overflow-hidden rounded-[28px] border border-[#ececea] bg-[linear-gradient(135deg,#f7faf9,#fff8f4)] p-8 max-md:p-6 md:p-12">
          <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
            <div>
              <span className="kicker">VISIT US</span>
              <h2 className="my-4 text-[40px] font-bold leading-[0.98] tracking-tight max-md:text-[32px]">
                {story?.retailHeading || "A trusted footwear destination on G.H Road."}
              </h2>
              <p className="max-w-xl leading-relaxed text-[#747a80]">
                {story?.retailBody ||
                  "Savera is also one of Kozhikode’s leading footwear retailers — stocking trusted partner brands for men, women and kids, alongside our own collection."}
              </p>
              <Link href="/stores" className="mt-6 inline-block">
                <Button variant="outline">Find our store →</Button>
              </Link>
            </div>
            {partnerBrands.length > 0 ? (
              <div>
                <p className="mb-4 text-sm font-semibold text-[#1a232c]">Brands available in store</p>
                <div className="flex flex-wrap gap-2">
                  {partnerBrands.map((brand) => (
                    <span
                      key={brand.name}
                      className="rounded-full border border-[#e4e6e4] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#4f565d]"
                    >
                      {brand.name}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}

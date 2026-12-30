import { notFound } from "next/navigation";
import Link from "next/link";
import { getCampaignBySlug, getProducts } from "@/lib/payload/queries";
import { isCampaignLive } from "@/lib/catalog/campaign";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { Button } from "@/components/ui/Button";
import { CMSImage } from "@/components/shared/CMSImage";
import { toMediaAsset, toProductCard } from "@/lib/payload/mappers";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const campaign = await getCampaignBySlug(slug);
  if (!campaign) return {};
  return buildMetadata({
    path: `/seasonal/${slug}`,
    title: campaign.title,
    description: campaign.body || undefined,
  });
}

export default async function SeasonalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const campaign = await getCampaignBySlug(slug);
  if (!campaign || !isCampaignLive(campaign)) notFound();
  const linked = Array.isArray(campaign.linkedProducts)
    ? campaign.linkedProducts.filter((p) => typeof p === "object").map((p) => toProductCard(p as never))
    : [];
  const fallback = linked.length ? { docs: linked } : await getProducts({ page: 1 }, 8);

  return (
    <div className="shell pb-20">
      <section className="mt-[18px] grid overflow-hidden rounded-[28px] bg-navy text-white max-md:grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[360px]">
          <CMSImage
            asset={toMediaAsset(campaign.desktopImage, "hero") || toMediaAsset(campaign.mobileImage, "hero")}
            className="h-full w-full object-cover"
            sizes="50vw"
          />
        </div>
        <div className="flex flex-col justify-center p-14 max-md:p-8">
          <span className="kicker kicker--light">{campaign.eyebrow || "SEASONAL"}</span>
          <h1 className="my-4 text-[54px] font-bold leading-[0.95] tracking-tight max-md:text-4xl">
            {campaign.headline || campaign.title}
          </h1>
          {campaign.body ? <p className="mb-6 text-[#b8c1c8]">{campaign.body}</p> : null}
          <Link href={campaign.ctaDestination || "/collections"}>
            <Button variant="light">{campaign.ctaLabel || "Explore"} →</Button>
          </Link>
        </div>
      </section>
      <section className="section">
        <h2 className="mb-6 text-4xl font-bold tracking-tight">In this edit</h2>
        <ProductGrid products={fallback.docs} variant="catalog" />
      </section>
    </div>
  );
}

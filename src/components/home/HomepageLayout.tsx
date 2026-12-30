import { HeroSection } from "./HeroSection";
import { CategoryGrid } from "./CategoryGrid";
import { SeasonalBanner } from "./SeasonalBanner";
import { FeaturedProducts } from "./FeaturedProducts";
import { TrendingSpotlight } from "./TrendingSpotlight";
import { CraftHighlights } from "./CraftHighlights";
import { StyleCarousel } from "./StyleCarousel";
import { RetailPartners } from "./RetailPartners";
import { BrandStory } from "./BrandStory";
import { SeasonalGrid } from "./SeasonalGrid";
import { toMediaAsset, toProductCard } from "@/lib/payload/mappers";
import { mapHeroSlides, relSlug } from "@/lib/payload/queries";
import { isCampaignLive } from "@/lib/catalog/campaign";
import type { CampaignCard, CategoryTile, CraftHighlight } from "@/types/catalog";

type LayoutBlock = {
  blockType: string;
  [key: string]: unknown;
};

export function HomepageLayout({
  layout,
}: {
  layout: LayoutBlock[];
}) {
  return (
    <>
      {layout.map((block, i) => {
        const key = `${block.blockType}-${i}`;
        switch (block.blockType) {
          case "hero":
            return (
              <HeroSection
                key={key}
                variant={block.variant as string}
                slides={mapHeroSlides(block as never)}
              />
            );
          case "categoryGrid": {
            const cats = Array.isArray(block.categories)
              ? (block.categories as Array<Record<string, unknown>>).map((c) => {
                  const audience = c.audience as string | undefined;
                  return {
                    id: String(c.id),
                    slug: String(c.slug || ""),
                    name: String(c.name || ""),
                    subtitle: (c.subtitle as string) || undefined,
                    theme: (c.theme as string) || undefined,
                    href: audience ? `/${audience}` : `/collections/${c.slug}`,
                    image: toMediaAsset(c.cardImage as never, "card"),
                  } satisfies CategoryTile;
                })
              : [];
            return (
              <CategoryGrid
                key={key}
                kicker={block.kicker as string}
                heading={block.heading as string}
                subtitle={block.subtitle as string}
                viewAllUrl={block.viewAllUrl as string}
                viewAllLabel={block.viewAllLabel as string}
                categories={cats}
              />
            );
          }
          case "seasonalBanner": {
            const campaigns = liveCampaigns(block.campaigns);
            return <SeasonalBanner key={key} campaigns={campaigns} />;
          }
          case "featuredProducts": {
            const products = Array.isArray(block.products)
              ? (block.products as never[]).map((p) => toProductCard(p))
              : [];
            const tabs = Array.isArray(block.tabs)
              ? (block.tabs as { label: string; audience?: string; productType?: string }[])
              : [];
            return (
              <FeaturedProducts
                key={key}
                kicker={block.kicker as string}
                heading={block.heading as string}
                subtitle={block.subtitle as string}
                tabs={tabs}
                products={products}
              />
            );
          }
          case "trendingSpotlight": {
            const spotlight = block.spotlightProduct
              ? toProductCard(block.spotlightProduct as never)
              : null;
            const products = Array.isArray(block.products)
              ? (block.products as never[]).map((p) => toProductCard(p))
              : [];
            if (!spotlight) return null;
            return (
              <TrendingSpotlight
                key={key}
                kicker={block.kicker as string}
                heading={block.heading as string}
                subtitle={block.subtitle as string}
                spotlight={spotlight}
                products={products}
              />
            );
          }
          case "craftHighlights": {
            const highlights = Array.isArray(block.highlights)
              ? (block.highlights as Array<Record<string, unknown>>).map((h) => ({
                  title: String(h.title || ""),
                  body: String(h.body || ""),
                  image: toMediaAsset(h.image as never, "card"),
                  theme: (h.theme as string) || undefined,
                  span: (h.span as CraftHighlight["span"]) || "standard",
                }))
              : [];
            return (
              <CraftHighlights
                key={key}
                kicker={block.kicker as string}
                heading={block.heading as string}
                subtitle={block.subtitle as string}
                highlights={highlights}
              />
            );
          }
          case "styleCarousel": {
            const products = Array.isArray(block.products)
              ? (block.products as never[]).map((p) => toProductCard(p))
              : [];
            if (products.length === 0) return null;
            return (
              <StyleCarousel
                key={key}
                kicker={block.kicker as string}
                heading={block.heading as string}
                subtitle={block.subtitle as string}
                products={products}
              />
            );
          }
          case "retailPartners": {
            const brands = Array.isArray(block.brands)
              ? (block.brands as { name?: string }[]).map((b) => String(b.name || "")).filter(Boolean)
              : [];
            const highlights = Array.isArray(block.highlights)
              ? (block.highlights as { value?: string; label?: string }[])
                  .filter((h) => h.value && h.label)
                  .map((h) => ({ value: String(h.value), label: String(h.label) }))
              : [];
            return (
              <RetailPartners
                key={key}
                kicker={block.kicker as string}
                heading={block.heading as string}
                subtitle={block.subtitle as string}
                body={block.body as string}
                brands={brands}
                highlights={highlights}
                ctaLabel={block.ctaLabel as string}
                ctaUrl={block.ctaUrl as string}
                secondaryCtaLabel={block.secondaryCtaLabel as string}
                secondaryCtaUrl={block.secondaryCtaUrl as string}
              />
            );
          }
          case "brandStory":
            return (
              <BrandStory
                key={key}
                kicker={block.kicker as string}
                heading={block.heading as string}
                body={block.body as string}
                image={toMediaAsset(block.image as never, "card")}
                features={Array.isArray(block.features) ? (block.features as never) : []}
                miniCards={Array.isArray(block.miniCards) ? (block.miniCards as never) : []}
              />
            );
          case "seasonalGrid":
            return (
              <SeasonalGrid
                key={key}
                kicker={block.kicker as string}
                heading={block.heading as string}
                subtitle={block.subtitle as string}
                campaigns={liveCampaigns(block.campaigns)}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}

function liveCampaigns(raw: unknown): CampaignCard[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((c) => c && typeof c === "object" && isCampaignLive(c as never))
    .map((c) => {
      const row = c as Record<string, unknown>;
      return {
        id: String(row.id),
        slug: String(row.slug || relSlug(row) || ""),
        title: String(row.title || ""),
        eyebrow: (row.eyebrow as string) || undefined,
        headline: (row.headline as string) || undefined,
        body: (row.body as string) || undefined,
        ctaLabel: (row.ctaLabel as string) || undefined,
        ctaDestination: (row.ctaDestination as string) || undefined,
        theme: (row.theme as string) || undefined,
        image: toMediaAsset(row.desktopImage as never, "card") || toMediaAsset(row.mobileImage as never, "card"),
      };
    });
}

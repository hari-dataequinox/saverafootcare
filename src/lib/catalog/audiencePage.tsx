import { CatalogPage } from "@/components/catalog/CatalogPage";
import { getCategoryBySlug, getProducts } from "@/lib/payload/queries";
import { parseCatalogParams, hasFacetedQuery } from "@/lib/catalog/filters";
import { toCatalogHeroAsset } from "@/lib/payload/mappers";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteUrl } from "@/lib/utils";
import type { Audience } from "@/lib/catalog/constants";

const copy: Record<Audience, { title: string; description: string }> = {
  men: {
    title: "Men",
    description: "Built for daily movement — sandals, slides, loafers and outdoor pairs.",
  },
  women: {
    title: "Women",
    description: "Comfort with an elevated finish across sandals, flats, wedges and slides.",
  },
  kids: {
    title: "Kids",
    description: "Flexible, playful and durable footwear for school and play.",
  },
  unisex: {
    title: "Unisex",
    description: "Shared silhouettes designed to move with everyone.",
  },
};

export const revalidate = 60;

export function makeAudiencePage(audience: Audience) {
  async function generateMetadata({
    searchParams,
  }: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
  }) {
    const query = parseCatalogParams(await searchParams);
    return buildMetadata({
      path: `/${audience}`,
      title: copy[audience].title,
      description: copy[audience].description,
      noIndex: hasFacetedQuery(query),
    });
  }

  async function Page({
    searchParams,
  }: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
  }) {
    const query = parseCatalogParams(await searchParams);
    const [result, category] = await Promise.all([
      getProducts({ ...query, audience }),
      getCategoryBySlug(audience),
    ]);
    const site = getSiteUrl();
    return (
      <>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: copy[audience].title,
            url: `${site}/${audience}`,
          }}
        />
        <CatalogPage
          title={copy[audience].title}
          description={copy[audience].description}
          image={toCatalogHeroAsset(category) || result.docs[0]?.primaryImage}
          basePath={`/${audience}`}
          query={{ ...query, audience }}
          result={result}
          tabs={[
            { label: "All", href: "/collections" },
            { label: "Men", href: "/men", active: audience === "men" },
            { label: "Women", href: "/women", active: audience === "women" },
            { label: "Kids", href: "/kids", active: audience === "kids" },
          ]}
        />
      </>
    );
  }

  return { generateMetadata, Page };
}

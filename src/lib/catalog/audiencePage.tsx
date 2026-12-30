import { CatalogPage } from "@/components/catalog/CatalogPage";
import { parseCatalogParams, hasFacetedQuery, queryCatalogProducts } from "@/lib/catalog/filters";
import { loadCatalogExperience } from "@/lib/catalog/loadCatalog";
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
    const query = { ...parseCatalogParams(await searchParams), audience };
    const catalog = await loadCatalogExperience();
    const result = queryCatalogProducts(catalog.products, query, 12);
    const view = catalog.views.find((item) => item.path === `/${audience}`);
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
          title={view?.title || copy[audience].title}
          description={view?.description || copy[audience].description}
          image={view?.image || result.docs[0]?.primaryImage}
          basePath={`/${audience}`}
          query={query}
          result={result}
          catalogProducts={catalog.products}
          catalogViews={catalog.views}
          tabs={catalog.views.map((item) => ({
            label: item.label,
            href: item.path,
            active: item.path === `/${audience}`,
          }))}
        />
      </>
    );
  }

  return { generateMetadata, Page };
}

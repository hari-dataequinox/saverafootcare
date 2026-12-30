import { CatalogPage } from "@/components/catalog/CatalogPage";
import { parseCatalogParams, hasFacetedQuery, queryCatalogProducts } from "@/lib/catalog/filters";
import { loadCatalogExperience } from "@/lib/catalog/loadCatalog";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteUrl } from "@/lib/utils";

export const revalidate = 60;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const query = parseCatalogParams(sp);
  return buildMetadata({
    path: "/collections",
    title: "Collections",
    description: "Browse the Savera footwear catalog by audience, type and occasion.",
    noIndex: hasFacetedQuery(query),
  });
}

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const query = parseCatalogParams(sp);
  const catalog = await loadCatalogExperience();
  const result = queryCatalogProducts(catalog.products, query, 12);
  const view = catalog.views[0];
  const site = getSiteUrl();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Collections",
          url: `${site}/collections`,
        }}
      />
      <CatalogPage
        title={view.title}
        description={view.description}
        image={view.image || result.docs[0]?.primaryImage}
        basePath="/collections"
        query={query}
        result={result}
        catalogProducts={catalog.products}
        catalogViews={catalog.views}
        tabs={catalog.views.map((item) => ({
          label: item.label,
          href: item.path,
          active: item.path === "/collections",
        }))}
      />
    </>
  );
}

import { CatalogPage } from "@/components/catalog/CatalogPage";
import { getProducts } from "@/lib/payload/queries";
import { parseCatalogParams, hasFacetedQuery } from "@/lib/catalog/filters";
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
  const result = await getProducts(query);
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
        title="All collections"
        description="Footwear for the way life actually moves — sandals, slides, loafers and more."
        image={result.docs[0]?.primaryImage}
        basePath="/collections"
        query={query}
        result={result}
        tabs={[
          { label: "All", href: "/collections", active: true },
          { label: "Men", href: "/men" },
          { label: "Women", href: "/women" },
          { label: "Kids", href: "/kids" },
        ]}
      />
    </>
  );
}

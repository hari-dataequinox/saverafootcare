import { CatalogPage } from "@/components/catalog/CatalogPage";
import { getProducts } from "@/lib/payload/queries";
import { parseCatalogParams } from "@/lib/catalog/filters";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const q = parseCatalogParams(await searchParams).q;
  return buildMetadata({
    path: "/search",
    title: q ? `Search: ${q}` : "Search",
    noIndex: true,
  });
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = parseCatalogParams(await searchParams);
  const result = await getProducts(query);
  return (
    <CatalogPage
      title={query.q ? `Results for “${query.q}”` : "Search"}
      description="Find pairs by name, SKU, type or audience."
      image={result.docs[0]?.primaryImage}
      basePath="/search"
      query={query}
      result={result}
    />
  );
}

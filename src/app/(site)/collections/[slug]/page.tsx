import { notFound } from "next/navigation";
import { CatalogPage } from "@/components/catalog/CatalogPage";
import { getCollectionBySlug, getCategoryBySlug, getProducts } from "@/lib/payload/queries";
import { parseCatalogParams, hasFacetedQuery } from "@/lib/catalog/filters";
import { buildMetadata } from "@/lib/seo";
import { toCatalogHeroAsset } from "@/lib/payload/mappers";

export const revalidate = 60;

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const query = parseCatalogParams(await searchParams);
  const collection = await getCollectionBySlug(slug);
  const category = collection ? null : await getCategoryBySlug(slug);
  const doc = collection || category;
  if (!doc) return {};
  return buildMetadata({
    path: `/collections/${slug}`,
    title: doc.name,
    description: doc.description || undefined,
    noIndex: hasFacetedQuery(query),
  });
}

export default async function CollectionSlugPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const query = parseCatalogParams(await searchParams);
  const collection = await getCollectionBySlug(slug);
  const category = collection ? null : await getCategoryBySlug(slug);
  const doc = collection || category;
  if (!doc) notFound();

  const result = await getProducts(
    collection ? { ...query, collection: slug } : { ...query }
  );

  return (
    <CatalogPage
      title={doc.name}
      description={
        ("description" in doc ? doc.description : undefined) ||
        ("headline" in doc ? doc.headline : undefined) ||
        undefined
      }
      image={toCatalogHeroAsset(doc) || result.docs[0]?.primaryImage}
      basePath={`/collections/${slug}`}
      query={query}
      result={result}
    />
  );
}

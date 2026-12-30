import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog/CatalogPage";
import { getCategoryBySlug, getProducts } from "@/lib/payload/queries";
import { hasFacetedQuery, parseCatalogParams } from "@/lib/catalog/filters";
import { toCatalogHeroAsset } from "@/lib/payload/mappers";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteUrl } from "@/lib/utils";

const copy: Record<string, { title: string; description: string }> = {
  men: {
    title: "Men",
    description: "Built for daily movement — sandals, slides, loafers and outdoor pairs.",
  },
  women: {
    title: "Women",
    description: "Comfort with an elevated finish across sandals, wedges, flats and slides.",
  },
  kids: {
    title: "Kids",
    description: "Flexible, playful and durable footwear for school and play.",
  },
};

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ audience?: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const { audience } = await params;
  const sp = await searchParams;
  const query = parseCatalogParams({ ...sp, audience: audience || (sp.audience as string) });
  const info = copy[audience || ""] || { title: "Collections", description: "Browse the Savera catalog." };
  return buildMetadata({
    path: audience ? `/${audience}` : "/collections",
    title: info.title,
    description: info.description,
    noIndex: hasFacetedQuery(query),
  });
}

export async function AudienceCatalog({
  audience,
  searchParams,
  basePath,
  title,
  description,
}: {
  audience?: string;
  searchParams: Record<string, string | string[] | undefined>;
  basePath: string;
  title: string;
  description?: string;
}) {
  const query = parseCatalogParams({ ...searchParams, audience: audience || (searchParams.audience as string) });
  const [result, category] = await Promise.all([
    getProducts(query, 12),
    audience ? getCategoryBySlug(audience) : Promise.resolve(null),
  ]);
  const site = getSiteUrl();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          url: `${site}${basePath}`,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: result.totalDocs,
            itemListElement: result.docs.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${site}/products/${p.slug}`,
              name: p.name,
            })),
          },
        }}
      />
      <CatalogPage
        title={title}
        description={description}
        image={toCatalogHeroAsset(category) || result.docs[0]?.primaryImage}
        basePath={basePath}
        query={query}
        result={result}
        tabs={[
          { label: "All", href: "/collections", active: basePath === "/collections" },
          { label: "Men", href: "/men", active: audience === "men" },
          { label: "Women", href: "/women", active: audience === "women" },
          { label: "Kids", href: "/kids", active: audience === "kids" },
        ]}
      />
    </>
  );
}

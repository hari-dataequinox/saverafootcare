import type { MetadataRoute } from "next";
import { getPayloadClient } from "@/lib/payload/client";
import { getSiteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSiteUrl();
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/collections",
    "/men",
    "/women",
    "/kids",
    "/seasonal",
    "/our-story",
    "/stores",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${site}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  try {
    const payload = await getPayloadClient();
    const [products, collections, categories, campaigns] = await Promise.all([
      payload.find({ collection: "products", limit: 500, depth: 0, select: { slug: true } }),
      payload.find({ collection: "collections", limit: 100, depth: 0, select: { slug: true } }),
      payload.find({ collection: "categories", limit: 100, depth: 0, select: { slug: true } }),
      payload.find({
        collection: "campaigns",
        limit: 100,
        depth: 0,
        select: { slug: true },
        where: { active: { equals: true } },
      }),
    ]);
    return [
      ...staticRoutes,
      ...products.docs.map((d) => ({ url: `${site}/products/${d.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
      ...collections.docs.map((d) => ({ url: `${site}/collections/${d.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
      ...categories.docs.map((d) => ({ url: `${site}/collections/${d.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
      ...campaigns.docs.map((d) => ({ url: `${site}/seasonal/${d.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
    ];
  } catch {
    return staticRoutes;
  }
}

import { cache } from "react";
import { unstable_cache } from "next/cache";
import { cookies, draftMode } from "next/headers";
import { getPayloadClient } from "./client";
import { toMediaAsset, toProductCard, toProductDetail, relSlug } from "./mappers";
import { buildProductWhere, sortToPayload } from "@/lib/catalog/filters";
import { isCampaignLive } from "@/lib/catalog/campaign";
import type {
  CampaignCard,
  CatalogQuery,
  CategoryTile,
  FooterData,
  HeaderData,
  HeroSlide,
  Paginated,
  ProductCard,
  ProductDetail,
  StoreLocation,
} from "@/types/catalog";

const DEPTH = 2;
const PUBLIC_REVALIDATE = 120;

async function draft() {
  try {
    const store = await cookies();
    if (!store.has("__prerender_bypass")) return false;
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}

const readHeader = unstable_cache(
  async () => {
    const payload = await getPayloadClient();
    return payload.findGlobal({ slug: "header", depth: 0 });
  },
  ["payload-header"],
  { tags: ["header"], revalidate: PUBLIC_REVALIDATE }
);

const readFooter = unstable_cache(
  async () => {
    const payload = await getPayloadClient();
    return payload.findGlobal({ slug: "footer", depth: 0 });
  },
  ["payload-footer"],
  { tags: ["footer"], revalidate: PUBLIC_REVALIDATE }
);

const readSeoDefaults = unstable_cache(
  async () => {
    const payload = await getPayloadClient();
    return payload.findGlobal({
      slug: "seo-defaults",
      depth: 1,
      select: {
        defaultTitle: true,
        titleTemplate: true,
        defaultDescription: true,
        ogImage: true,
      },
    });
  },
  ["payload-seo-defaults"],
  { tags: ["seo"], revalidate: PUBLIC_REVALIDATE }
);

const readHomepage = unstable_cache(
  async () => {
    const payload = await getPayloadClient();
    return payload.findGlobal({
      slug: "homepage",
      depth: DEPTH,
      draft: false,
    });
  },
  ["payload-homepage"],
  { tags: ["home"], revalidate: PUBLIC_REVALIDATE }
);

const readOurStory = unstable_cache(
  async () => {
    const payload = await getPayloadClient();
    return payload.findGlobal({
      slug: "our-story",
      depth: 1,
      draft: false,
    });
  },
  ["payload-our-story"],
  { tags: ["our-story"], revalidate: PUBLIC_REVALIDATE }
);

export const getHeader = cache(async (): Promise<HeaderData> => {
  const doc = await readHeader();
  return {
    navItems: (doc.navItems ?? []).map((n) => ({
      label: n.label,
      url: n.url,
    })),
    showSearch: doc.showSearch !== false,
    showWishlist: doc.showWishlist !== false,
  };
});

export const getFooter = cache(async (): Promise<FooterData> => {
  const doc = await readFooter();
  return {
    brandSummary: doc.brandSummary || undefined,
    newsletterEyebrow: doc.newsletterEyebrow || undefined,
    newsletterHeading: doc.newsletterHeading || undefined,
    columns: (doc.columns ?? []).map((c) => ({
      title: c.title,
      links: (c.links ?? []).map((l) => ({ label: l.label, url: l.url || "#" })),
    })),
    legalLinks: (doc.legalLinks ?? []).map((l) => ({ label: l.label, url: l.url })),
    socialLinks: (doc.socialLinks ?? []).map((l) => ({ label: l.label, url: l.url })),
    copyright: doc.copyright || undefined,
  };
});

export const getWebsiteSettings = cache(async () => {
  const payload = await getPayloadClient();
  return payload.findGlobal({ slug: "website-settings", depth: 1 });
});

export const getSeoDefaults = cache(async () => {
  return readSeoDefaults();
});

export const getHomepage = cache(async () => {
  if (await draft()) {
    const payload = await getPayloadClient();
    return payload.findGlobal({
      slug: "homepage",
      depth: DEPTH,
      draft: true,
    });
  }
  return readHomepage();
});

export const getOurStory = cache(async () => {
  if (await draft()) {
    const payload = await getPayloadClient();
    return payload.findGlobal({
      slug: "our-story",
      depth: 1,
      draft: true,
    });
  }
  return readOurStory();
});

export const getCategories = cache(async (): Promise<CategoryTile[]> => {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "categories",
    where: { isActive: { equals: true } },
    sort: "sortOrder",
    depth: 1,
    limit: 50,
  });
  return res.docs.map((doc) => {
    const audience = doc.audience as string | undefined;
    const href = audience ? `/${audience}` : `/collections/${doc.slug}`;
    return {
      id: String(doc.id),
      slug: doc.slug,
      name: doc.name,
      subtitle: doc.subtitle || undefined,
      theme: doc.theme || undefined,
      href,
      image: toMediaAsset(doc.cardImage, "card"),
    };
  });
});

const readCategoryBySlug = unstable_cache(
  async (slug: string) => {
    const payload = await getPayloadClient();
    const res = await payload.find({
      collection: "categories",
      where: { slug: { equals: slug }, isActive: { equals: true } },
      depth: 1,
      limit: 1,
    });
    return res.docs[0] ?? null;
  },
  ["payload-category-by-slug"],
  { tags: ["categories"], revalidate: PUBLIC_REVALIDATE }
);

const readCollectionBySlug = unstable_cache(
  async (slug: string) => {
    const payload = await getPayloadClient();
    const res = await payload.find({
      collection: "collections",
      where: { slug: { equals: slug }, isActive: { equals: true } },
      depth: 1,
      limit: 1,
    });
    return res.docs[0] ?? null;
  },
  ["payload-collection-by-slug"],
  { tags: ["collections"], revalidate: PUBLIC_REVALIDATE }
);

export const getCategoryBySlug = cache(async (slug: string) => {
  return readCategoryBySlug(slug);
});

export const getCollectionBySlug = cache(async (slug: string) => {
  return readCollectionBySlug(slug);
});

export async function getCollections() {
  const payload = await getPayloadClient();
  return payload.find({
    collection: "collections",
    where: { isActive: { equals: true } },
    sort: "sortOrder",
    depth: 1,
    limit: 50,
  });
}

async function fetchProducts(
  query: CatalogQuery = {},
  limit = 12
): Promise<Paginated<ProductCard>> {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "products",
    where: buildProductWhere(query),
    sort: sortToPayload(query.sort),
    page: query.page || 1,
    limit,
    depth: 1,
  });
  return {
    docs: res.docs.map((d) => toProductCard(d as never)),
    totalDocs: res.totalDocs,
    totalPages: res.totalPages,
    page: res.page || 1,
    hasNextPage: res.hasNextPage,
  };
}

const readProducts = unstable_cache(
  async (key: string) => {
    const { query, limit } = JSON.parse(key) as { query: CatalogQuery; limit: number };
    return fetchProducts(query, limit);
  },
  ["payload-products-v2"],
  { tags: ["products"], revalidate: PUBLIC_REVALIDATE }
);

const readCatalogProducts = unstable_cache(
  async () => {
    const result = await fetchProducts({ sort: "featured", page: 1 }, 100);
    return result.docs;
  },
  ["payload-catalog-products-v2"],
  { tags: ["products"], revalidate: PUBLIC_REVALIDATE }
);

export const getProducts = cache(async (
  query: CatalogQuery = {},
  limit = 12
): Promise<Paginated<ProductCard>> => {
  if (await draft()) return fetchProducts(query, limit);
  return readProducts(JSON.stringify({ query, limit }));
});

export const getCatalogProducts = cache(async (): Promise<ProductCard[]> => {
  if (await draft()) {
    const result = await fetchProducts({ sort: "featured", page: 1 }, 100);
    return result.docs;
  }
  return readCatalogProducts();
});

export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  const payload = await getPayloadClient();
  const draftEnabled = await draft();
  const res = await payload.find({
    collection: "products",
    where: { slug: { equals: slug } },
    depth: DEPTH,
    limit: 1,
    draft: draftEnabled,
  });
  const doc = res.docs[0];
  if (!doc) return null;
  return toProductDetail(doc as never);
}

export async function getRelatedProducts(
  product: ProductDetail,
  limit = 4
): Promise<ProductCard[]> {
  const payload = await getPayloadClient();
  const doc = await payload.find({
    collection: "products",
    where: { slug: { equals: product.slug } },
    depth: 1,
    limit: 1,
  });
  const related = doc.docs[0]?.relatedProducts;
  if (Array.isArray(related) && related.length > 0 && typeof related[0] === "object") {
    return related
      .filter((r) => typeof r === "object")
      .map((r) => toProductCard(r as never))
      .slice(0, limit);
  }
  const fallback = await payload.find({
    collection: "products",
    where: {
      and: [
        { slug: { not_equals: product.slug } },
        {
          or: [
            { audience: { equals: product.audience } },
            { productType: { equals: product.productType } },
          ],
        },
      ],
    },
    limit,
    depth: 1,
  });
  return fallback.docs.map((d) => toProductCard(d as never));
}

export async function searchProducts(q: string, limit = 8): Promise<ProductCard[]> {
  if (!q.trim()) return [];
  const res = await getProducts({ q: q.trim(), page: 1 }, limit);
  return res.docs;
}

export async function getCampaignBySlug(slug: string) {
  const payload = await getPayloadClient();
  const draftEnabled = await draft();
  const res = await payload.find({
    collection: "campaigns",
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    draft: draftEnabled,
  });
  return res.docs[0] ?? null;
}

export async function getLiveCampaigns(type?: string): Promise<CampaignCard[]> {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "campaigns",
    where: {
      and: [
        { active: { equals: true } },
        ...(type ? [{ campaignType: { equals: type } }] : []),
      ],
    },
    sort: "-priority,-startDate",
    depth: 1,
    limit: 20,
  });
  return res.docs
    .filter((c) => isCampaignLive(c))
    .map((c) => ({
      id: String(c.id),
      slug: c.slug,
      title: c.title,
      eyebrow: c.eyebrow || undefined,
      headline: c.headline || undefined,
      body: c.body || undefined,
      ctaLabel: c.ctaLabel || undefined,
      ctaDestination: c.ctaDestination || undefined,
      theme: c.theme || undefined,
      image: toMediaAsset(c.desktopImage, "card") || toMediaAsset(c.mobileImage, "card"),
    }));
}

export async function getStores(): Promise<StoreLocation[]> {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "stores",
    where: { active: { equals: true } },
    limit: 50,
  });
  return res.docs.map((s) => ({
    id: String(s.id),
    name: s.name,
    slug: s.slug,
    address: s.address || undefined,
    city: s.city || undefined,
    state: s.state || undefined,
    postalCode: s.postalCode || undefined,
    phone: s.phone || undefined,
    email: s.email || undefined,
    openingHours: s.openingHours || undefined,
    services: s.services?.length ? s.services : undefined,
  }));
}

export function mapHeroSlides(block: {
  slides?: Array<{
    eyebrow?: string | null;
    headline: string;
    supportingText?: string | null;
    ctaLabel?: string | null;
    ctaUrl?: string | null;
    secondaryCtaLabel?: string | null;
    secondaryCtaUrl?: string | null;
    image?: unknown;
    theme?: string | null;
    active?: boolean | null;
    startDate?: string | null;
    endDate?: string | null;
    pills?: { title?: string | null; subtitle?: string | null }[] | null;
    stats?: { value: string; label: string }[] | null;
  }>;
}): HeroSlide[] {
  return (block.slides ?? [])
    .filter((s) => isCampaignLive({ active: s.active, startDate: s.startDate, endDate: s.endDate }))
    .map((s) => ({
      eyebrow: s.eyebrow || undefined,
      headline: s.headline,
      supportingText: s.supportingText || undefined,
      ctaLabel: s.ctaLabel || undefined,
      ctaUrl: s.ctaUrl || undefined,
      secondaryCtaLabel: s.secondaryCtaLabel || undefined,
      secondaryCtaUrl: s.secondaryCtaUrl || undefined,
      image: toMediaAsset(s.image as never, "hero"),
      theme: s.theme || undefined,
      pills: (s.pills ?? []).map((p) => ({
        title: p.title || undefined,
        subtitle: p.subtitle || undefined,
      })),
      stats: s.stats ?? [],
    }));
}

export { relSlug };

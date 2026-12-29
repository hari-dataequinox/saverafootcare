import type { MediaAsset, ColorOption } from "@/types/catalog";

type MaybeMedia = {
  url?: string | null;
  filename?: string | null;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
  sizes?: { card?: { url?: string | null }; hero?: { url?: string | null } };
} | string | number | null | undefined;

export function mediaUrl(doc: MaybeMedia, size?: "card" | "hero"): string | undefined {
  if (!doc || typeof doc === "string" || typeof doc === "number") return undefined;
  if (size === "card" && doc.sizes?.card?.url) return doc.sizes.card.url;
  if (size === "hero" && doc.sizes?.hero?.url) return doc.sizes.hero.url;
  return doc.url ?? undefined;
}

export function toMediaAsset(doc: MaybeMedia, size?: "card" | "hero"): MediaAsset | undefined {
  if (!doc || typeof doc === "string" || typeof doc === "number") return undefined;
  const url = mediaUrl(doc, size);
  if (!url) return undefined;
  return {
    url,
    alt: doc.alt || "",
    width: doc.width ?? undefined,
    height: doc.height ?? undefined,
  };
}

export function relSlug(doc: unknown): string | undefined {
  if (doc && typeof doc === "object" && "slug" in doc) {
    return String((doc as { slug?: string }).slug);
  }
  return undefined;
}

export function relName(doc: unknown): string | undefined {
  if (doc && typeof doc === "object" && "name" in doc) {
    return String((doc as { name?: string }).name);
  }
  return undefined;
}

export function mapColors(colors: unknown): ColorOption[] {
  if (!Array.isArray(colors)) return [];
  return colors
    .map((c) => {
      if (!c || typeof c !== "object") return null;
      const row = c as { name?: string; hex?: string };
      if (!row.name || !row.hex) return null;
      return { name: row.name, hex: row.hex };
    })
    .filter((c): c is ColorOption => Boolean(c));
}

type ProductDoc = {
  id: string | number;
  slug?: string | null;
  name?: string | null;
  sku?: string | null;
  audience?: string | null;
  productType?: string | null;
  displayPrice?: number | null;
  currency?: string | null;
  badge?: string | null;
  rating?: number | null;
  colors?: unknown;
  primaryImage?: MaybeMedia;
  shortDescription?: string | null;
  description?: string | null;
  collections?: unknown;
  categories?: unknown;
  images?: { image?: MaybeMedia }[] | null;
  sizes?: { label?: string | null }[] | null;
  features?: { label?: string | null }[] | null;
  materials?: string | null;
  careInstructions?: string | null;
  useCases?: string[] | null;
  commerce?: { ctaMode?: string | null } | null;
  status?: string | null;
};

export function toProductCard(doc: ProductDoc) {
  return {
    id: String(doc.id),
    slug: doc.slug || "",
    name: doc.name || "",
    sku: doc.sku || "",
    audience: doc.audience || "",
    productType: doc.productType || "",
    displayPrice: doc.displayPrice ?? 0,
    currency: doc.currency || "INR",
    badge: doc.badge || undefined,
    rating: doc.rating ?? undefined,
    colors: mapColors(doc.colors),
    primaryImage: toMediaAsset(doc.primaryImage, "card"),
    shortDescription: doc.shortDescription || undefined,
    sizes: (doc.sizes ?? []).map((s) => s.label).filter((s): s is string => Boolean(s)),
  };
}

export function toProductDetail(doc: ProductDoc) {
  const gallery = (doc.images ?? [])
    .map((row) => toMediaAsset(row.image, "hero"))
    .filter((m): m is MediaAsset => Boolean(m));
  const primary = toMediaAsset(doc.primaryImage, "hero");
  return {
    ...toProductCard(doc),
    shortDescription: doc.shortDescription || undefined,
    description: doc.description || undefined,
    collectionName: Array.isArray(doc.collections)
      ? relName(doc.collections[0])
      : relName(doc.collections),
    categoryName: Array.isArray(doc.categories)
      ? relName(doc.categories[0])
      : relName(doc.categories),
    images: primary ? [primary, ...gallery.filter((g) => g.url !== primary.url)] : gallery,
    sizes: (doc.sizes ?? []).map((s) => s.label).filter((s): s is string => Boolean(s)),
    features: (doc.features ?? []).map((f) => f.label).filter((f): f is string => Boolean(f)),
    materials: doc.materials || undefined,
    careInstructions: doc.careInstructions || undefined,
    useCases: doc.useCases ?? [],
    ctaMode:
      (doc.commerce?.ctaMode as "CATALOG" | "FIND_STORE" | "ENQUIRE" | "NOTIFY") ||
      "FIND_STORE",
    status: doc.status || "catalog",
  };
}

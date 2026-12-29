import type { Where } from "payload";
import type { CatalogQuery } from "@/types/catalog";

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
] as const;

export function parseCatalogParams(
  searchParams: Record<string, string | string[] | undefined>
): CatalogQuery {
  const first = (key: string) => {
    const v = searchParams[key];
    return Array.isArray(v) ? v[0] : v;
  };
  const num = (key: string) => {
    const raw = first(key);
    if (!raw) return undefined;
    const n = Number(raw);
    return Number.isFinite(n) ? n : undefined;
  };
  const sort = first("sort");
  return {
    audience: first("audience"),
    productType: first("productType") || first("type"),
    minPrice: num("minPrice"),
    maxPrice: num("maxPrice"),
    useCase: first("useCase"),
    color: first("color"),
    size: first("size"),
    collection: first("collection"),
    q: first("q"),
    page: num("page") || 1,
    sort:
      sort === "newest" ||
      sort === "price-asc" ||
      sort === "price-desc" ||
      sort === "featured"
        ? sort
        : "featured",
  };
}

export function serializeCatalogParams(query: CatalogQuery): string {
  const params = new URLSearchParams();
  if (query.audience) params.set("audience", query.audience);
  if (query.productType) params.set("productType", query.productType);
  if (query.minPrice != null) params.set("minPrice", String(query.minPrice));
  if (query.maxPrice != null) params.set("maxPrice", String(query.maxPrice));
  if (query.useCase) params.set("useCase", query.useCase);
  if (query.color) params.set("color", query.color);
  if (query.size) params.set("size", query.size);
  if (query.collection) params.set("collection", query.collection);
  if (query.q) params.set("q", query.q);
  if (query.sort && query.sort !== "featured") params.set("sort", query.sort);
  if (query.page && query.page > 1) params.set("page", String(query.page));
  return params.toString();
}

export function countActiveFilters(query: CatalogQuery): number {
  return [
    query.audience,
    query.productType,
    query.minPrice,
    query.maxPrice,
    query.useCase,
    query.color,
    query.size,
    query.collection,
  ].filter((v) => v != null && v !== "").length;
}

export function hasFacetedQuery(query: CatalogQuery): boolean {
  return Boolean(
    query.productType ||
      query.minPrice ||
      query.maxPrice ||
      query.useCase ||
      query.color ||
      query.size ||
      query.collection ||
      query.q
  );
}

export function buildProductWhere(query: CatalogQuery): Where {
  const and: Where[] = [
    {
      or: [
        { status: { equals: "catalog" } },
        { status: { equals: "commerce-ready" } },
        { status: { equals: "coming-soon" } },
      ],
    },
  ];

  if (query.audience) and.push({ audience: { equals: query.audience } });
  if (query.productType) and.push({ productType: { equals: query.productType } });
  if (query.useCase) and.push({ useCases: { contains: query.useCase } });
  if (query.collection) and.push({ "collections.slug": { equals: query.collection } });
  if (query.color) and.push({ "colors.name": { like: query.color } });
  if (query.size) and.push({ "sizes.label": { equals: query.size } });
  if (query.minPrice != null) and.push({ displayPrice: { greater_than_equal: query.minPrice } });
  if (query.maxPrice != null) and.push({ displayPrice: { less_than_equal: query.maxPrice } });
  if (query.q) {
    and.push({
      or: [
        { name: { like: query.q } },
        { sku: { like: query.q } },
        { tags: { contains: query.q } },
        { productType: { like: query.q } },
        { audience: { like: query.q } },
        { shortDescription: { like: query.q } },
      ],
    });
  }

  return { and };
}

export function sortToPayload(sort?: CatalogQuery["sort"]): string {
  switch (sort) {
    case "newest":
      return "-createdAt";
    case "price-asc":
      return "displayPrice";
    case "price-desc":
      return "-displayPrice";
    default:
      return "-isFeatured,-createdAt";
  }
}

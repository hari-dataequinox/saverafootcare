import type { Where } from "payload";
import type { CatalogQuery, Paginated, ProductCard } from "@/types/catalog";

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

function includesText(value: string | undefined, needle: string) {
  return (value || "").toLowerCase().includes(needle);
}

export function matchesCatalogQuery(product: ProductCard, query: CatalogQuery): boolean {
  if (query.audience && product.audience !== query.audience) return false;
  if (query.productType && product.productType !== query.productType) return false;
  if (query.useCase && !(product.useCases ?? []).includes(query.useCase)) return false;
  if (query.collection && !(product.collections ?? []).includes(query.collection)) return false;
  if (query.color) {
    const needle = query.color.toLowerCase();
    if (!product.colors.some((color) => includesText(color.name, needle))) return false;
  }
  if (query.size && !(product.sizes ?? []).includes(query.size)) return false;
  if (query.minPrice != null && product.displayPrice < query.minPrice) return false;
  if (query.maxPrice != null && product.displayPrice > query.maxPrice) return false;
  if (query.q) {
    const needle = query.q.toLowerCase();
    const haystack = [
      product.name,
      product.sku,
      product.productType,
      product.audience,
      product.shortDescription,
      ...(product.tags ?? []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(needle)) return false;
  }
  return true;
}

export function sortCatalogProducts(products: ProductCard[], sort?: CatalogQuery["sort"]) {
  const copy = [...products];
  switch (sort) {
    case "newest":
      return copy.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    case "price-asc":
      return copy.sort((a, b) => a.displayPrice - b.displayPrice);
    case "price-desc":
      return copy.sort((a, b) => b.displayPrice - a.displayPrice);
    default:
      return copy.sort(
        (a, b) =>
          Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) ||
          (b.createdAt || "").localeCompare(a.createdAt || "")
      );
  }
}

export function paginateCatalogProducts(
  products: ProductCard[],
  page = 1,
  limit = 12
): Paginated<ProductCard> {
  const totalDocs = products.length;
  const totalPages = Math.max(1, Math.ceil(totalDocs / limit) || 1);
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * limit;
  return {
    docs: products.slice(start, start + limit),
    totalDocs,
    totalPages: totalDocs === 0 ? 0 : totalPages,
    page: safePage,
    hasNextPage: safePage < totalPages,
  };
}

export function queryCatalogProducts(
  products: ProductCard[],
  query: CatalogQuery,
  limit = 12
): Paginated<ProductCard> {
  const matched = products.filter((product) => matchesCatalogQuery(product, query));
  const sorted =
    query.sort && query.sort !== "featured" ? sortCatalogProducts(matched, query.sort) : matched;
  return paginateCatalogProducts(sorted, query.page || 1, limit);
}

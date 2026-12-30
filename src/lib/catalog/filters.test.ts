import { describe, expect, it } from "vitest";
import {
  buildProductWhere,
  countActiveFilters,
  hasFacetedQuery,
  parseCatalogParams,
  serializeCatalogParams,
  sortToPayload,
} from "./filters";

describe("catalog filters", () => {
  it("parses search params", () => {
    const q = parseCatalogParams({
      audience: "women",
      sort: "price-asc",
      page: "2",
      minPrice: "500",
    });
    expect(q.audience).toBe("women");
    expect(q.sort).toBe("price-asc");
    expect(q.page).toBe(2);
    expect(q.minPrice).toBe(500);
  });

  it("serializes shareable URLs without default sort/page", () => {
    const qs = serializeCatalogParams({
      audience: "men",
      sort: "featured",
      page: 1,
    });
    expect(qs).toBe("audience=men");
  });

  it("counts active filters", () => {
    expect(countActiveFilters({ audience: "men", color: "tan" })).toBe(2);
  });

  it("marks faceted queries for noindex", () => {
    expect(hasFacetedQuery({ audience: "men" })).toBe(false);
    expect(hasFacetedQuery({ audience: "men", color: "navy" })).toBe(true);
  });

  it("maps sort keys", () => {
    expect(sortToPayload("price-desc")).toBe("-displayPrice");
    expect(sortToPayload("featured")).toBe("-isFeatured,-createdAt");
  });

  it("builds a where clause", () => {
    const where = buildProductWhere({ audience: "kids", q: "sandal" });
    expect(where.and).toBeTruthy();
  });
});

describe("client catalog query", () => {
  const products = [
    {
      id: "1",
      slug: "trail-sandal",
      name: "Trail Sandal",
      sku: "SV-M-TS-01",
      audience: "men",
      productType: "sandals",
      displayPrice: 1499,
      currency: "INR",
      colors: [{ name: "navy", hex: "#001" }],
      sizes: ["8"],
      useCases: ["outdoor"],
      collections: ["monsoon"],
      isFeatured: true,
      createdAt: "2026-01-02",
    },
    {
      id: "2",
      slug: "comfort-slide",
      name: "Comfort Slide",
      sku: "SV-W-CS-01",
      audience: "women",
      productType: "slides",
      displayPrice: 899,
      currency: "INR",
      colors: [{ name: "blush", hex: "#f00" }],
      sizes: ["6"],
      useCases: ["daily-wear"],
      collections: ["summer"],
      isFeatured: false,
      createdAt: "2026-01-03",
    },
  ];

  it("filters and paginates locally", async () => {
    const { queryCatalogProducts } = await import("./filters");
    const result = queryCatalogProducts(products, { audience: "women", sort: "featured" }, 12);
    expect(result.totalDocs).toBe(1);
    expect(result.docs[0]?.name).toBe("Comfort Slide");
    const priced = queryCatalogProducts(products, { sort: "price-asc" }, 12);
    expect(priced.docs.map((product) => product.name)).toEqual(["Comfort Slide", "Trail Sandal"]);
  });
});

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

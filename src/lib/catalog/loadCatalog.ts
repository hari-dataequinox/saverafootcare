import { getCatalogProducts, getCategoryBySlug } from "@/lib/payload/queries";
import { buildCatalogViews } from "@/lib/catalog/views";

export async function loadCatalogExperience() {
  const [products, men, women, kids] = await Promise.all([
    getCatalogProducts(),
    getCategoryBySlug("men"),
    getCategoryBySlug("women"),
    getCategoryBySlug("kids"),
  ]);
  return {
    products,
    views: buildCatalogViews({
      products,
      categories: { men, women, kids },
    }),
  };
}

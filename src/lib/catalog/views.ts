import { toCatalogHeroAsset } from "@/lib/payload/mappers";
import type { MediaAsset, ProductCard } from "@/types/catalog";

type CategoryHeroDoc = Parameters<typeof toCatalogHeroAsset>[0];

export type CatalogView = {
  path: string;
  label: string;
  title: string;
  description: string;
  audience?: string;
  image?: MediaAsset;
};

export const CATALOG_TAB_PATHS = ["/collections", "/men", "/women", "/kids"] as const;

export function isCatalogTabPath(path: string) {
  return (CATALOG_TAB_PATHS as readonly string[]).includes(path);
}

export function audienceFromCatalogPath(path: string) {
  if (path === "/men" || path === "/women" || path === "/kids") return path.slice(1);
  return undefined;
}

export function buildCatalogViews({
  products,
  categories,
}: {
  products: ProductCard[];
  categories: Record<string, CategoryHeroDoc>;
}): CatalogView[] {
  const firstImage = (audience?: string) =>
    products.find((product) => !audience || product.audience === audience)?.primaryImage;

  return [
    {
      path: "/collections",
      label: "All",
      title: "All collections",
      description: "Footwear for the way life actually moves — sandals, slides, loafers and more.",
      image: firstImage(),
    },
    {
      path: "/men",
      label: "Men",
      title: "Men",
      description: "Built for daily movement — sandals, slides, loafers and outdoor pairs.",
      audience: "men",
      image: toCatalogHeroAsset(categories.men) || firstImage("men"),
    },
    {
      path: "/women",
      label: "Women",
      title: "Women",
      description: "Comfort with an elevated finish across sandals, flats, wedges and slides.",
      audience: "women",
      image: toCatalogHeroAsset(categories.women) || firstImage("women"),
    },
    {
      path: "/kids",
      label: "Kids",
      title: "Kids",
      description: "Flexible, playful and durable footwear for school and play.",
      audience: "kids",
      image: toCatalogHeroAsset(categories.kids) || firstImage("kids"),
    },
  ];
}

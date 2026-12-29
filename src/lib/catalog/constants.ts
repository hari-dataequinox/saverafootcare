export const AUDIENCES = [
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
  { label: "Kids", value: "kids" },
  { label: "Unisex", value: "unisex" },
] as const;

export const PRODUCT_TYPES = [
  { label: "Sandals", value: "sandals" },
  { label: "Slides", value: "slides" },
  { label: "Loafers", value: "loafers" },
  { label: "Boots", value: "boots" },
  { label: "Active", value: "active" },
  { label: "Formal", value: "formal" },
  { label: "Casual", value: "casual" },
  { label: "Flats", value: "flats" },
  { label: "Wedges", value: "wedges" },
] as const;

export const USE_CASES = [
  { label: "Daily Wear", value: "daily-wear" },
  { label: "Office", value: "office" },
  { label: "Outdoor", value: "outdoor" },
  { label: "Travel", value: "travel" },
  { label: "Occasion", value: "occasion" },
  { label: "School", value: "school" },
  { label: "Comfort", value: "comfort" },
  { label: "Rain / Monsoon", value: "monsoon" },
] as const;

export const PRODUCT_STATUSES = [
  { label: "Draft", value: "draft" },
  { label: "Catalog", value: "catalog" },
  { label: "Coming soon", value: "coming-soon" },
  { label: "Hidden", value: "hidden" },
  { label: "Commerce-ready", value: "commerce-ready" },
  { label: "Discontinued", value: "discontinued" },
] as const;

export const CTA_MODES = [
  { label: "Catalog", value: "CATALOG" },
  { label: "Find a store", value: "FIND_STORE" },
  { label: "Enquire", value: "ENQUIRE" },
  { label: "Notify me", value: "NOTIFY" },
] as const;

export const CAMPAIGN_TYPES = [
  { label: "Hero", value: "hero" },
  { label: "Seasonal", value: "seasonal" },
  { label: "Category highlight", value: "category-highlight" },
  { label: "Product launch", value: "product-launch" },
  { label: "Editorial story", value: "editorial" },
  { label: "Announcement", value: "announcement" },
] as const;

export const THEMES = [
  { label: "Peach", value: "peach" },
  { label: "Storm", value: "storm" },
  { label: "Navy", value: "navy" },
  { label: "Aqua", value: "aqua" },
  { label: "Sand", value: "sand" },
  { label: "Rose", value: "rose" },
  { label: "Mint", value: "mint" },
] as const;

export type Audience = (typeof AUDIENCES)[number]["value"];
export type ProductType = (typeof PRODUCT_TYPES)[number]["value"];
export type UseCase = (typeof USE_CASES)[number]["value"];
export type CtaMode = (typeof CTA_MODES)[number]["value"];

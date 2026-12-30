export type MediaAsset = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
};

export type ColorOption = { name: string; hex: string };

export type ProductCard = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  audience: string;
  productType: string;
  displayPrice: number;
  currency: string;
  badge?: string;
  rating?: number;
  colors: ColorOption[];
  primaryImage?: MediaAsset;
  shortDescription?: string;
  sizes?: string[];
  useCases?: string[];
  collections?: string[];
  tags?: string[];
  isFeatured?: boolean;
  createdAt?: string;
};

export type ProductDetail = ProductCard & {
  shortDescription?: string;
  description?: string;
  collectionName?: string;
  categoryName?: string;
  images: MediaAsset[];
  sizes: string[];
  features: string[];
  materials?: string;
  careInstructions?: string;
  useCases: string[];
  ctaMode: "CATALOG" | "FIND_STORE" | "ENQUIRE" | "NOTIFY";
  status: string;
};

export type CategoryTile = {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  theme?: string;
  href: string;
  image?: MediaAsset;
};

export type NavItem = { label: string; url: string };

export type HeaderData = {
  navItems: NavItem[];
  showSearch: boolean;
  showWishlist: boolean;
};

export type FooterColumn = { title: string; links: NavItem[] };

export type FooterData = {
  brandSummary?: string;
  newsletterEyebrow?: string;
  newsletterHeading?: string;
  columns: FooterColumn[];
  legalLinks: NavItem[];
  socialLinks: NavItem[];
  copyright?: string;
};

export type SeoData = {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  noIndex?: boolean;
};

export type CampaignCard = {
  id: string;
  slug: string;
  title: string;
  eyebrow?: string;
  headline?: string;
  body?: string;
  ctaLabel?: string;
  ctaDestination?: string;
  theme?: string;
  image?: MediaAsset;
};

export type CraftHighlight = {
  title: string;
  body: string;
  image?: MediaAsset;
  theme?: string;
  span: "wide" | "compact" | "standard";
};

export type HeroSlide = {
  eyebrow?: string;
  headline: string;
  supportingText?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  secondaryCtaLabel?: string;
  secondaryCtaUrl?: string;
  image?: MediaAsset;
  theme?: string;
  pills: { title?: string; subtitle?: string }[];
  stats: { value: string; label: string }[];
};

export type StoreLocation = {
  id: string;
  name: string;
  slug: string;
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  phone?: string;
  email?: string;
  openingHours?: string;
  services?: string[];
};

export type CatalogQuery = {
  audience?: string;
  productType?: string;
  minPrice?: number;
  maxPrice?: number;
  useCase?: string;
  color?: string;
  size?: string;
  collection?: string;
  sort?: "featured" | "newest" | "price-asc" | "price-desc";
  page?: number;
  q?: string;
};

export type Paginated<T> = {
  docs: T[];
  totalDocs: number;
  totalPages: number;
  page: number;
  hasNextPage: boolean;
};

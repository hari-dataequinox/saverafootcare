import type { Block } from "payload";
import { THEMES } from "@/lib/catalog/constants";

export const HeroBlock: Block = {
  slug: "hero",
  labels: { singular: "Hero", plural: "Heroes" },
  fields: [
    {
      name: "variant",
      type: "select",
      defaultValue: "classic",
      options: [
        { label: "Classic (v1)", value: "classic" },
        { label: "Immersive glass (v2)", value: "immersive" },
      ],
      admin: {
        description:
          "Classic is the rounded split layout. Immersive is the full-bleed glass highlight slider. Env NEXT_PUBLIC_HERO_VARIANT overrides this.",
      },
    },
    {
      name: "slides",
      type: "array",
      minRows: 1,
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "headline", type: "text", required: true },
        { name: "supportingText", type: "textarea" },
        { name: "ctaLabel", type: "text" },
        { name: "ctaUrl", type: "text" },
        { name: "secondaryCtaLabel", type: "text" },
        { name: "secondaryCtaUrl", type: "text" },
        { name: "image", type: "upload", relationTo: "media" },
        {
          name: "theme",
          type: "select",
          defaultValue: "peach",
          options: [...THEMES],
        },
        { name: "startDate", type: "date" },
        { name: "endDate", type: "date" },
        { name: "active", type: "checkbox", defaultValue: true },
        {
          name: "pills",
          type: "array",
          maxRows: 2,
          fields: [
            { name: "title", type: "text" },
            { name: "subtitle", type: "text" },
          ],
        },
        {
          name: "stats",
          type: "array",
          maxRows: 3,
          fields: [
            { name: "value", type: "text", required: true },
            { name: "label", type: "text", required: true },
          ],
        },
      ],
    },
  ],
};

export const CategoryGridBlock: Block = {
  slug: "categoryGrid",
  labels: { singular: "Category grid", plural: "Category grids" },
  fields: [
    { name: "kicker", type: "text" },
    { name: "heading", type: "text" },
    { name: "subtitle", type: "textarea" },
    { name: "viewAllLabel", type: "text", defaultValue: "View all" },
    { name: "viewAllUrl", type: "text", defaultValue: "/collections" },
    {
      name: "categories",
      type: "relationship",
      relationTo: "categories",
      hasMany: true,
    },
  ],
};

export const SeasonalBannerBlock: Block = {
  slug: "seasonalBanner",
  labels: { singular: "Seasonal banner", plural: "Seasonal banners" },
  fields: [
    {
      name: "campaigns",
      type: "relationship",
      relationTo: "campaigns",
      hasMany: true,
    },
  ],
};

export const FeaturedProductsBlock: Block = {
  slug: "featuredProducts",
  labels: { singular: "Featured products", plural: "Featured products" },
  fields: [
    { name: "kicker", type: "text" },
    { name: "heading", type: "text" },
    { name: "subtitle", type: "textarea" },
    {
      name: "tabs",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        {
          name: "audience",
          type: "select",
          options: [
            { label: "All", value: "all" },
            { label: "Men", value: "men" },
            { label: "Women", value: "women" },
            { label: "Kids", value: "kids" },
          ],
        },
        {
          name: "productType",
          type: "select",
          options: [
            { label: "Any", value: "" },
            { label: "Sandals", value: "sandals" },
            { label: "Casual", value: "casual" },
          ],
        },
      ],
    },
    {
      name: "products",
      type: "relationship",
      relationTo: "products",
      hasMany: true,
    },
  ],
};

export const BrandStoryBlock: Block = {
  slug: "brandStory",
  labels: { singular: "Brand story", plural: "Brand stories" },
  fields: [
    { name: "kicker", type: "text" },
    { name: "heading", type: "text" },
    { name: "body", type: "textarea" },
    { name: "image", type: "upload", relationTo: "media" },
    {
      name: "features",
      type: "array",
      maxRows: 4,
      fields: [
        { name: "index", type: "text" },
        { name: "title", type: "text" },
        { name: "body", type: "text" },
      ],
    },
    {
      name: "miniCards",
      type: "array",
      maxRows: 2,
      fields: [
        { name: "title", type: "text" },
        { name: "subtitle", type: "text" },
      ],
    },
  ],
};

export const SeasonalGridBlock: Block = {
  slug: "seasonalGrid",
  labels: { singular: "Seasonal grid", plural: "Seasonal grids" },
  fields: [
    { name: "kicker", type: "text" },
    { name: "heading", type: "text" },
    { name: "subtitle", type: "textarea" },
    {
      name: "campaigns",
      type: "relationship",
      relationTo: "campaigns",
      hasMany: true,
    },
  ],
};

export const NewsletterBlock: Block = {
  slug: "newsletter",
  labels: { singular: "Newsletter", plural: "Newsletters" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text" },
  ],
};

export const TrendingSpotlightBlock: Block = {
  slug: "trendingSpotlight",
  labels: { singular: "Trending spotlight", plural: "Trending spotlights" },
  fields: [
    { name: "kicker", type: "text" },
    { name: "heading", type: "text" },
    { name: "subtitle", type: "textarea" },
    {
      name: "spotlightProduct",
      type: "relationship",
      relationTo: "products",
      required: true,
    },
    {
      name: "products",
      type: "relationship",
      relationTo: "products",
      hasMany: true,
      minRows: 1,
      maxRows: 4,
    },
  ],
};

export const CraftHighlightsBlock: Block = {
  slug: "craftHighlights",
  labels: { singular: "Craft highlights", plural: "Craft highlights" },
  fields: [
    { name: "kicker", type: "text" },
    { name: "heading", type: "text" },
    { name: "subtitle", type: "textarea" },
    {
      name: "highlights",
      type: "array",
      minRows: 3,
      maxRows: 6,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        { name: "image", type: "upload", relationTo: "media", required: true },
        {
          name: "theme",
          type: "select",
          defaultValue: "outdoor",
          options: [
            { label: "Outdoor / trail", value: "outdoor" },
            { label: "Everyday ease", value: "everyday" },
            { label: "Weather-ready", value: "weather" },
            { label: "Indoor comfort", value: "indoor" },
            { label: "Play / active", value: "play" },
          ],
        },
        {
          name: "span",
          type: "select",
          defaultValue: "standard",
          options: [
            { label: "Wide (top left)", value: "wide" },
            { label: "Compact (top right)", value: "compact" },
            { label: "Standard", value: "standard" },
          ],
        },
      ],
    },
  ],
};

export const StyleCarouselBlock: Block = {
  slug: "styleCarousel",
  labels: { singular: "Style carousel", plural: "Style carousels" },
  fields: [
    { name: "kicker", type: "text" },
    { name: "heading", type: "text" },
    { name: "subtitle", type: "textarea" },
    {
      name: "products",
      type: "relationship",
      relationTo: "products",
      hasMany: true,
      minRows: 3,
    },
  ],
};

export const RetailPartnersBlock: Block = {
  slug: "retailPartners",
  labels: { singular: "Retail partners", plural: "Retail partners" },
  fields: [
    { name: "kicker", type: "text" },
    { name: "heading", type: "text" },
    { name: "subtitle", type: "textarea" },
    { name: "body", type: "textarea" },
    {
      name: "brands",
      type: "array",
      minRows: 1,
      fields: [{ name: "name", type: "text", required: true }],
    },
    {
      name: "highlights",
      type: "array",
      maxRows: 3,
      fields: [
        { name: "value", type: "text", required: true },
        { name: "label", type: "text", required: true },
      ],
    },
    { name: "ctaLabel", type: "text", defaultValue: "Visit our store" },
    { name: "ctaUrl", type: "text", defaultValue: "/stores" },
    { name: "secondaryCtaLabel", type: "text" },
    { name: "secondaryCtaUrl", type: "text" },
  ],
};

import type { GlobalConfig } from "payload";
import { contentEditor } from "@/access";
import { revalidateGlobal } from "@/hooks/revalidate";
import {
  BrandStoryBlock,
  CategoryGridBlock,
  CraftHighlightsBlock,
  FeaturedProductsBlock,
  HeroBlock,
  NewsletterBlock,
  SeasonalBannerBlock,
  SeasonalGridBlock,
  StyleCarouselBlock,
  TrendingSpotlightBlock,
  RetailPartnersBlock,
} from "@/blocks";

export const Homepage: GlobalConfig = {
  slug: "homepage",
  access: {
    read: () => true,
    update: contentEditor,
  },
  versions: { drafts: true },
  hooks: {
    afterChange: [revalidateGlobal("home", ["/"])],
  },
  fields: [
    {
      name: "layout",
      type: "blocks",
      blocks: [
        HeroBlock,
        CategoryGridBlock,
        SeasonalBannerBlock,
        FeaturedProductsBlock,
        TrendingSpotlightBlock,
        CraftHighlightsBlock,
        StyleCarouselBlock,
        RetailPartnersBlock,
        BrandStoryBlock,
        SeasonalGridBlock,
        NewsletterBlock,
      ],
    },
  ],
};

import type { CollectionConfig } from "payload";
import { anyone, authenticated } from "@/access";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    group: "Content",
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
    },
    {
      name: "kind",
      type: "select",
      defaultValue: "product-packshot",
      options: [
        { label: "Product packshot", value: "product-packshot" },
        { label: "Product gallery", value: "product-gallery" },
        { label: "Category card", value: "category-card" },
        { label: "Hero", value: "hero" },
        { label: "Seasonal", value: "seasonal" },
        { label: "Editorial", value: "editorial" },
        { label: "Story", value: "story" },
        { label: "Social share", value: "social-share" },
      ],
    },
    {
      name: "attribution",
      type: "text",
    },
  ],
  upload: {
    mimeTypes: ["image/*"],
    focalPoint: true,
    imageSizes: [
      { name: "card", width: 640, height: 800, position: "centre" },
      { name: "hero", width: 1600, height: 1200, position: "centre" },
      { name: "og", width: 1200, height: 630, position: "centre" },
    ],
  },
};

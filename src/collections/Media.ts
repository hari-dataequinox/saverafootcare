import type { CollectionConfig } from "payload";
import { anyone, authenticated } from "@/access";
import { revalidateCollection } from "@/hooks/revalidate";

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
  hooks: {
    afterChange: [revalidateCollection(["media", "home"], ["/", "/collections", "/seasonal", "/our-story"])],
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
    modifyResponseHeaders: ({ headers }) => {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
      return headers;
    },
    imageSizes: [
      {
        name: "card",
        width: 640,
        height: 800,
        position: "centre",
        withoutEnlargement: true,
        formatOptions: { format: "webp", options: { quality: 78 } },
      },
      {
        name: "hero",
        width: 1200,
        height: 1500,
        position: "centre",
        withoutEnlargement: true,
        formatOptions: { format: "webp", options: { quality: 80 } },
      },
      {
        name: "og",
        width: 1200,
        height: 630,
        position: "centre",
        withoutEnlargement: true,
        formatOptions: { format: "webp", options: { quality: 78 } },
      },
    ],
  },
};

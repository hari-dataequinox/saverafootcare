import type { CollectionConfig } from "payload";
import { anyone, marketingEditor } from "@/access";
import { slugField } from "@/fields/slug";
import { CAMPAIGN_TYPES, THEMES } from "@/lib/catalog/constants";
import { revalidateCollection } from "@/hooks/revalidate";

export const Campaigns: CollectionConfig = {
  slug: "campaigns",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "campaignType", "active", "startDate"],
    group: "Marketing",
  },
  versions: { drafts: true },
  access: {
    read: anyone,
    create: marketingEditor,
    update: marketingEditor,
    delete: marketingEditor,
  },
  hooks: {
    afterChange: [revalidateCollection(["campaigns", "home"], ["/", "/seasonal"])],
  },
  fields: [
    { name: "title", type: "text", required: true },
    slugField("title"),
    {
      name: "campaignType",
      type: "select",
      required: true,
      defaultValue: "seasonal",
      options: [...CAMPAIGN_TYPES],
    },
    { name: "eyebrow", type: "text" },
    { name: "headline", type: "text" },
    { name: "body", type: "textarea" },
    { name: "desktopImage", type: "upload", relationTo: "media" },
    { name: "mobileImage", type: "upload", relationTo: "media" },
    {
      name: "linkedProducts",
      type: "relationship",
      relationTo: "products",
      hasMany: true,
    },
    {
      name: "linkedCategories",
      type: "relationship",
      relationTo: "categories",
      hasMany: true,
    },
    { name: "ctaLabel", type: "text" },
    { name: "ctaDestination", type: "text" },
    {
      name: "theme",
      type: "select",
      options: [...THEMES],
    },
    { name: "startDate", type: "date" },
    { name: "endDate", type: "date" },
    { name: "priority", type: "number", defaultValue: 0 },
    { name: "active", type: "checkbox", defaultValue: true },
    {
      name: "stats",
      type: "array",
      fields: [
        { name: "value", type: "text", required: true },
        { name: "label", type: "text", required: true },
      ],
    },
  ],
};

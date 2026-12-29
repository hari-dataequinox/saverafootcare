import type { CollectionConfig } from "payload";
import { catalogEditor, anyone } from "@/access";

export const ProductVariants: CollectionConfig = {
  slug: "product-variants",
  admin: {
    useAsTitle: "sku",
    defaultColumns: ["sku", "product", "color", "size", "status"],
    group: "Catalog",
    description: "SKU-level variants for a future commerce phase. Not used for checkout in Phase 1.",
  },
  access: {
    read: anyone,
    create: catalogEditor,
    update: catalogEditor,
    delete: catalogEditor,
  },
  fields: [
    {
      name: "product",
      type: "relationship",
      relationTo: "products",
      required: true,
    },
    { name: "sku", type: "text", required: true, unique: true },
    { name: "color", type: "text" },
    { name: "size", type: "text" },
    { name: "price", type: "number", min: 0 },
    { name: "compareAtPrice", type: "number", min: 0 },
    { name: "barcode", type: "text" },
    { name: "externalVariantId", type: "text" },
    { name: "media", type: "upload", relationTo: "media" },
    {
      name: "status",
      type: "select",
      defaultValue: "catalog",
      options: [
        { label: "Catalog", value: "catalog" },
        { label: "Coming soon", value: "coming-soon" },
        { label: "Hidden", value: "hidden" },
      ],
    },
  ],
};

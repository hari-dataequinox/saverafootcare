import type { CollectionConfig } from "payload";
import { catalogEditor } from "@/access";
import { slugField } from "@/fields/slug";
import {
  AUDIENCES,
  CTA_MODES,
  PRODUCT_STATUSES,
  PRODUCT_TYPES,
  USE_CASES,
} from "@/lib/catalog/constants";
import { revalidateCollection } from "@/hooks/revalidate";

const publicStatuses = ["catalog", "commerce-ready", "coming-soon"];

export const Products: CollectionConfig = {
  slug: "products",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "sku", "audience", "status", "displayPrice"],
    group: "Catalog",
  },
  versions: {
    drafts: true,
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true;
      return {
        or: publicStatuses.map((status) => ({ status: { equals: status } })),
      };
    },
    create: catalogEditor,
    update: catalogEditor,
    delete: catalogEditor,
  },
  hooks: {
    afterChange: [
      revalidateCollection(["products", "home"], ["/", "/collections", "/men", "/women", "/kids"]),
    ],
  },
  fields: [
    { name: "name", type: "text", required: true },
    slugField("name"),
    { name: "sku", type: "text", required: true, unique: true, index: true },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "catalog",
      options: [...PRODUCT_STATUSES],
      // Postgres + drafts reserves enum_*_status for Payload _status.
      enumName: "enum_products_catalog_status",
      admin: { position: "sidebar" },
    },
    { name: "shortDescription", type: "textarea" },
    { name: "description", type: "textarea" },
    {
      name: "audience",
      type: "select",
      required: true,
      options: [...AUDIENCES],
    },
    {
      name: "productType",
      type: "select",
      required: true,
      options: [...PRODUCT_TYPES],
    },
    {
      name: "categories",
      type: "relationship",
      relationTo: "categories",
      hasMany: true,
    },
    {
      name: "collections",
      type: "relationship",
      relationTo: "collections",
      hasMany: true,
    },
    { name: "tags", type: "text", hasMany: true },
    { name: "primaryImage", type: "upload", relationTo: "media", required: true },
    {
      name: "images",
      type: "array",
      fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
    },
    {
      name: "displayPrice",
      type: "number",
      required: true,
      min: 0,
    },
    { name: "currency", type: "text", defaultValue: "INR" },
    {
      name: "colors",
      type: "array",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "hex", type: "text", required: true },
      ],
    },
    {
      name: "sizes",
      type: "array",
      fields: [{ name: "label", type: "text", required: true }],
    },
    {
      name: "features",
      type: "array",
      fields: [{ name: "label", type: "text", required: true }],
    },
    { name: "materials", type: "textarea" },
    { name: "careInstructions", type: "textarea" },
    {
      name: "useCases",
      type: "select",
      hasMany: true,
      options: [...USE_CASES],
    },
    { name: "badge", type: "text" },
    { name: "rating", type: "number", min: 0, max: 5 },
    { name: "isFeatured", type: "checkbox", defaultValue: false },
    {
      name: "relatedProducts",
      type: "relationship",
      relationTo: "products",
      hasMany: true,
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
    },
    {
      name: "commerce",
      type: "group",
      fields: [
        { name: "externalProductId", type: "text" },
        {
          name: "ctaMode",
          type: "select",
          defaultValue: "FIND_STORE",
          options: [...CTA_MODES],
        },
      ],
    },
  ],
};

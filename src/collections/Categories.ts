import type { CollectionConfig } from "payload";
import { anyone, catalogEditor } from "@/access";
import { slugField } from "@/fields/slug";
import { AUDIENCES } from "@/lib/catalog/constants";
import { revalidateCollection } from "@/hooks/revalidate";

export const Categories: CollectionConfig = {
  slug: "categories",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "audience", "isActive"],
    group: "Catalog",
  },
  access: {
    read: anyone,
    create: catalogEditor,
    update: catalogEditor,
    delete: catalogEditor,
  },
  hooks: {
    afterChange: [revalidateCollection(["categories", "home"], ["/", "/collections"])],
  },
  fields: [
    { name: "name", type: "text", required: true },
    slugField("name"),
    {
      name: "parent",
      type: "relationship",
      relationTo: "categories",
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
    },
    {
      name: "audience",
      type: "select",
      options: [...AUDIENCES],
    },
    { name: "subtitle", type: "text" },
    { name: "description", type: "textarea" },
    { name: "heroImage", type: "upload", relationTo: "media" },
    { name: "cardImage", type: "upload", relationTo: "media" },
    {
      name: "theme",
      type: "select",
      defaultValue: "blue",
      options: [
        { label: "Blue", value: "blue" },
        { label: "Rose", value: "rose" },
        { label: "Mint", value: "mint" },
        { label: "Sand", value: "sand" },
      ],
    },
    { name: "sortOrder", type: "number", defaultValue: 0 },
    { name: "isActive", type: "checkbox", defaultValue: true },
    {
      name: "featuredProducts",
      type: "relationship",
      relationTo: "products",
      hasMany: true,
    },
  ],
};

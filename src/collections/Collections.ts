import type { CollectionConfig } from "payload";
import { anyone, catalogEditor } from "@/access";
import { slugField } from "@/fields/slug";
import { revalidateCollection } from "@/hooks/revalidate";

export const Collections: CollectionConfig = {
  slug: "collections",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "isActive"],
    group: "Catalog",
  },
  access: {
    read: anyone,
    create: catalogEditor,
    update: catalogEditor,
    delete: catalogEditor,
  },
  hooks: {
    afterChange: [revalidateCollection(["collections", "home"], ["/", "/collections"])],
  },
  fields: [
    { name: "name", type: "text", required: true },
    slugField("name"),
    { name: "eyebrow", type: "text" },
    { name: "headline", type: "text" },
    { name: "description", type: "textarea" },
    { name: "heroImage", type: "upload", relationTo: "media" },
    { name: "isActive", type: "checkbox", defaultValue: true },
    { name: "sortOrder", type: "number", defaultValue: 0 },
  ],
};

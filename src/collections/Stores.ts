import type { CollectionConfig } from "payload";
import { anyone, contentEditor } from "@/access";
import { slugField } from "@/fields/slug";

export const Stores: CollectionConfig = {
  slug: "stores",
  admin: {
    useAsTitle: "name",
    group: "Content",
  },
  access: {
    read: anyone,
    create: contentEditor,
    update: contentEditor,
    delete: contentEditor,
  },
  fields: [
    { name: "name", type: "text", required: true },
    slugField("name"),
    { name: "address", type: "text" },
    { name: "city", type: "text" },
    { name: "state", type: "text" },
    { name: "postalCode", type: "text" },
    { name: "country", type: "text", defaultValue: "India" },
    { name: "latitude", type: "number" },
    { name: "longitude", type: "number" },
    { name: "phone", type: "text" },
    { name: "email", type: "email" },
    { name: "openingHours", type: "textarea" },
    { name: "services", type: "text", hasMany: true },
    { name: "active", type: "checkbox", defaultValue: true },
  ],
};

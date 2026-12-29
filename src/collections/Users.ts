import type { CollectionConfig } from "payload";
import { adminField, adminOnly, authenticated } from "@/access";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
    group: "Settings",
  },
  auth: true,
  access: {
    read: authenticated,
    create: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    {
      name: "name",
      type: "text",
    },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "content-admin",
      options: [
        { label: "Super Admin", value: "super-admin" },
        { label: "Content Admin", value: "content-admin" },
        { label: "Catalog Manager", value: "catalog-manager" },
        { label: "Marketing Editor", value: "marketing-editor" },
        { label: "Reviewer", value: "reviewer" },
      ],
      access: {
        update: adminField,
      },
    },
  ],
};

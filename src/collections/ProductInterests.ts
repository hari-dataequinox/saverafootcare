import type { CollectionConfig } from "payload";
import { adminOnly } from "@/access";

export const ProductInterests: CollectionConfig = {
  slug: "product-interests",
  admin: {
    useAsTitle: "email",
    group: "Leads",
  },
  access: {
    read: adminOnly,
    create: () => true,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    { name: "email", type: "email", required: true },
    { name: "product", type: "relationship", relationTo: "products" },
    { name: "selectedColor", type: "text" },
    { name: "selectedSize", type: "text" },
    { name: "source", type: "text" },
    { name: "consent", type: "checkbox", required: true },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Closed", value: "closed" },
      ],
    },
  ],
};

import type { CollectionConfig } from "payload";
import { adminOnly } from "@/access";

export const NewsletterSignups: CollectionConfig = {
  slug: "newsletter-signups",
  admin: {
    useAsTitle: "email",
    group: "Leads",
    defaultColumns: ["email", "source", "createdAt"],
  },
  access: {
    read: adminOnly,
    create: () => true,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    { name: "email", type: "email", required: true },
    { name: "source", type: "text" },
    { name: "consent", type: "checkbox", required: true },
    { name: "campaign", type: "text" },
  ],
};

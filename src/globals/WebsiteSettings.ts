import type { GlobalConfig } from "payload";
import { contentEditor } from "@/access";
import { revalidateGlobal } from "@/hooks/revalidate";

export const WebsiteSettings: GlobalConfig = {
  slug: "website-settings",
  access: {
    read: () => true,
    update: contentEditor,
  },
  hooks: {
    afterChange: [revalidateGlobal("settings")],
  },
  fields: [
    { name: "siteName", type: "text", defaultValue: "Savera Footwear" },
    { name: "tagline", type: "text" },
    { name: "logo", type: "upload", relationTo: "media" },
    { name: "contactEmail", type: "email" },
    { name: "contactPhone", type: "text" },
    { name: "currency", type: "text", defaultValue: "INR" },
    {
      name: "defaultCtaMode",
      type: "select",
      defaultValue: "FIND_STORE",
      options: [
        { label: "Find a store", value: "FIND_STORE" },
        { label: "Enquire", value: "ENQUIRE" },
        { label: "Notify me", value: "NOTIFY" },
        { label: "Catalog", value: "CATALOG" },
      ],
    },
  ],
};

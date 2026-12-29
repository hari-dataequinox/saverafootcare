import type { GlobalConfig } from "payload";
import { contentEditor } from "@/access";
import { revalidateGlobal } from "@/hooks/revalidate";

export const SeoDefaults: GlobalConfig = {
  slug: "seo-defaults",
  access: {
    read: () => true,
    update: contentEditor,
  },
  hooks: {
    afterChange: [revalidateGlobal("seo")],
  },
  fields: [
    { name: "defaultTitle", type: "text", defaultValue: "Savera Footwear" },
    { name: "titleTemplate", type: "text", defaultValue: "%s | Savera Footwear" },
    {
      name: "defaultDescription",
      type: "textarea",
      defaultValue:
        "Comfort-led footwear designed for everyday movement, every season and every generation.",
    },
    { name: "ogImage", type: "upload", relationTo: "media" },
    { name: "twitterHandle", type: "text" },
  ],
};

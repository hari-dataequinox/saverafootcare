import type { GlobalConfig } from "payload";
import { contentEditor } from "@/access";
import { revalidateGlobal } from "@/hooks/revalidate";

export const Header: GlobalConfig = {
  slug: "header",
  access: {
    read: () => true,
    update: contentEditor,
  },
  hooks: {
    afterChange: [revalidateGlobal("header")],
  },
  fields: [
    {
      name: "navItems",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "url", type: "text", required: true },
      ],
    },
    { name: "showSearch", type: "checkbox", defaultValue: true },
    { name: "showWishlist", type: "checkbox", defaultValue: true },
  ],
};

import type { GlobalConfig } from "payload";
import { contentEditor } from "@/access";
import { revalidateGlobal } from "@/hooks/revalidate";

export const OurStory: GlobalConfig = {
  slug: "our-story",
  access: {
    read: () => true,
    update: contentEditor,
  },
  versions: { drafts: true },
  hooks: {
    afterChange: [revalidateGlobal("our-story", ["/our-story"])],
  },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "headline", type: "text" },
    { name: "intro", type: "textarea" },
    { name: "heroImage", type: "upload", relationTo: "media" },
    {
      name: "values",
      type: "array",
      fields: [
        { name: "index", type: "text" },
        { name: "title", type: "text" },
        { name: "body", type: "textarea" },
      ],
    },
    { name: "splitHeading", type: "text" },
    { name: "splitBody", type: "textarea" },
    { name: "splitImage", type: "upload", relationTo: "media" },
    { name: "splitCtaLabel", type: "text" },
    { name: "splitCtaUrl", type: "text" },
    { name: "retailHeading", type: "text" },
    { name: "retailBody", type: "textarea" },
    {
      name: "partnerBrands",
      type: "array",
      fields: [{ name: "name", type: "text", required: true }],
    },
  ],
};

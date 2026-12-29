import type { GlobalConfig } from "payload";
import { contentEditor } from "@/access";
import { revalidateGlobal } from "@/hooks/revalidate";

export const Footer: GlobalConfig = {
  slug: "footer",
  access: {
    read: () => true,
    update: contentEditor,
  },
  hooks: {
    afterChange: [revalidateGlobal("footer")],
  },
  fields: [
    { name: "brandSummary", type: "textarea" },
    { name: "newsletterEyebrow", type: "text" },
    { name: "newsletterHeading", type: "text" },
    {
      name: "columns",
      type: "array",
      fields: [
        { name: "title", type: "text", required: true },
        {
          name: "links",
          type: "array",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "url", type: "text" },
          ],
        },
      ],
    },
    {
      name: "legalLinks",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "url", type: "text", required: true },
      ],
    },
    {
      name: "socialLinks",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "url", type: "text", required: true },
      ],
    },
    { name: "copyright", type: "text" },
  ],
};

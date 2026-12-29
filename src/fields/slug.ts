import type { TextField } from "payload";
import { slugify } from "@/lib/utils";

export const slugField = (source = "name", overrides: Partial<TextField> = {}): TextField => {
  return {
    name: "slug",
    type: "text",
    required: true,
    unique: true,
    index: true,
    admin: {
      position: "sidebar",
    },
    hooks: {
      beforeValidate: [
        ({ value, data }) => {
          if (typeof value === "string" && value.trim()) return slugify(value);
          const sourceValue = data?.[source];
          if (typeof sourceValue === "string") return slugify(sourceValue);
          return value;
        },
      ],
    },
    ...overrides,
  } as TextField;
};

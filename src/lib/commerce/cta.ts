import type { CtaMode } from "@/lib/catalog/constants";

export function ctaLabel(mode: CtaMode): string {
  switch (mode) {
    case "FIND_STORE":
      return "Find a store";
    case "ENQUIRE":
      return "Enquire";
    case "NOTIFY":
      return "Notify me";
    default:
      return "View details";
  }
}

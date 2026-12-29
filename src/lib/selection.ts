import { cn } from "@/lib/utils";

/** Shared selectable control styles — sizes, gallery thumbs, chips, etc. */
export function selectItemClass(
  selected: boolean,
  className?: string,
  variant: "tile" | "chip" | "swatch" | "thumb" = "tile"
) {
  return cn(
    "select-item",
    variant === "tile" && "select-item--tile",
    variant === "chip" && "select-item--chip",
    variant === "swatch" && "select-item--swatch",
    variant === "thumb" && "select-item--thumb",
    selected && "is-selected",
    className
  );
}

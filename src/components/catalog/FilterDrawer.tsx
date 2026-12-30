"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { FilterForm } from "./Filters";
import { cn } from "@/lib/utils";
import type { CatalogQuery } from "@/types/catalog";

export function FilterDrawer({
  query,
  basePath,
  count,
  onQueryChange,
}: {
  query: CatalogQuery;
  basePath: string;
  count: number;
  onQueryChange?: (query: CatalogQuery) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="flex h-10 items-center gap-1.5 rounded-full border border-[#dfe1df] bg-white px-3.5 text-[11px] md:hidden"
        onClick={() => setOpen(true)}
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
        Filters{count ? ` (${count})` : ""}
      </button>
      <div className={cn("fixed inset-0 z-90 md:hidden", open ? "pointer-events-auto" : "pointer-events-none")}>
        <button
          type="button"
          className={cn(
            "absolute inset-0 bg-black/42 transition-opacity",
            open ? "opacity-100" : "opacity-0"
          )}
          aria-label="Close filters"
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute top-0 right-0 bottom-0 w-[min(360px,88vw)] overflow-auto bg-white p-5 transition-transform",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="mb-8 flex items-center justify-between">
            <strong>Filters</strong>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </div>
          <FilterForm
            query={query}
            basePath={basePath}
            onClose={() => setOpen(false)}
            onQueryChange={onQueryChange}
          />
        </div>
      </div>
    </>
  );
}

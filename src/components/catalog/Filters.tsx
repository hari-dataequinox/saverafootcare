"use client";

import { useRouter } from "next/navigation";
import { AUDIENCES, PRODUCT_TYPES, USE_CASES } from "@/lib/catalog/constants";
import { SORT_OPTIONS, serializeCatalogParams } from "@/lib/catalog/filters";
import type { CatalogQuery } from "@/types/catalog";
import { track } from "@/lib/analytics";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function FilterForm({
  query,
  basePath,
  onClose,
  onQueryChange,
}: {
  query: CatalogQuery;
  basePath: string;
  onClose?: () => void;
  onQueryChange?: (query: CatalogQuery) => void;
}) {
  const router = useRouter();

  function apply(next: CatalogQuery) {
    const resolved = { ...next, page: 1 };
    const qs = serializeCatalogParams(resolved);
    track("filter_apply", next as Record<string, unknown>);
    if (onQueryChange) onQueryChange(resolved);
    else router.push(qs ? `${basePath}?${qs}` : basePath);
    onClose?.();
  }

  function toggle(key: keyof CatalogQuery, value: string) {
    const current = query[key];
    apply({ ...query, [key]: current === value ? undefined : value });
  }

  return (
    <div>
      <FilterGroup title="Audience">
        {AUDIENCES.map((a) => (
          <CheckRow
            key={a.value}
            label={a.label}
            checked={query.audience === a.value}
            onChange={() => toggle("audience", a.value)}
          />
        ))}
      </FilterGroup>
      <FilterGroup title="Product type">
        {PRODUCT_TYPES.map((a) => (
          <CheckRow
            key={a.value}
            label={a.label}
            checked={query.productType === a.value}
            onChange={() => toggle("productType", a.value)}
          />
        ))}
      </FilterGroup>
      <FilterGroup title="Use case">
        {USE_CASES.map((a) => (
          <CheckRow
            key={a.value}
            label={a.label}
            checked={query.useCase === a.value}
            onChange={() => toggle("useCase", a.value)}
          />
        ))}
      </FilterGroup>
      <FilterGroup title="Price">
        <input
          type="range"
          min={0}
          max={5000}
          step={100}
          value={query.maxPrice ?? 5000}
          onChange={(e) => apply({ ...query, maxPrice: Number(e.target.value) })}
          className="w-full accent-[var(--primary)]"
          aria-label="Maximum price"
        />
        <div className="mt-2 flex justify-between text-[10px] text-[#9a9ea3]">
          <span>₹0</span>
          <strong className="text-[#35393e]">Up to ₹{query.maxPrice ?? 5000}</strong>
        </div>
      </FilterGroup>
      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          track("filter_clear");
          if (onQueryChange) onQueryChange({ audience: query.audience, sort: query.sort, page: 1 });
          else router.push(basePath);
          onClose?.();
        }}
      >
        Clear all
      </Button>
    </div>
  );
}

export function SortControl({
  query,
  basePath,
  onQueryChange,
}: {
  query: CatalogQuery;
  basePath: string;
  onQueryChange?: (query: CatalogQuery) => void;
}) {
  const router = useRouter();
  return (
    <label className="flex h-[42px] items-center gap-1.5 rounded-full border border-[#dfe1df] bg-white px-3 text-[10px] text-[#81868b]">
      Sort
      <select
        className="border-0 bg-transparent text-[11px] font-bold text-[#24282c] outline-none"
        value={query.sort || "featured"}
        onChange={(e) => {
          const sort = e.target.value as CatalogQuery["sort"];
          track("sort_change", { sort });
          const next = { ...query, sort, page: 1 };
          if (onQueryChange) onQueryChange(next);
          else {
            const qs = serializeCatalogParams(next);
            router.push(qs ? `${basePath}?${qs}` : basePath);
          }
        }}
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 border-b border-border pb-6">
      <p className="mb-3 text-xs font-bold">{title}</p>
      {children}
    </div>
  );
}

function CheckRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className={cn("flex items-center gap-2 py-1.5 text-[11px] text-[#61686e]")}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-3.5 w-3.5 accent-[var(--primary)]"
      />
      {label}
    </label>
  );
}

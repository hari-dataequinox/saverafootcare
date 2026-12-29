"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { track } from "@/lib/analytics";
import { formatPrice } from "@/lib/commerce/price";
import type { ProductCard } from "@/types/catalog";

export function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<ProductCard[]>([]);
  const debounced = useDebouncedValue(q, 280);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    if (!debounced.trim()) {
      setResults([]);
      return;
    }
    track("search_query", { query: debounced });
    fetch(`/api/search?q=${encodeURIComponent(debounced)}`)
      .then((r) => r.json())
      .then((data: { docs?: ProductCard[] }) => setResults(data.docs ?? []))
      .catch(() => setResults([]));
  }, [debounced, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[105px]">
      <button
        type="button"
        className="absolute inset-0 border-0 bg-[rgba(5,9,13,0.52)] backdrop-blur-[7px]"
        aria-label="Close search"
        onClick={onClose}
      />
      <div className="relative w-[min(820px,calc(100%-32px))] rounded-[24px] bg-[#f8f8f5] p-4 shadow-[0_25px_80px_rgba(0,0,0,0.22)]">
        <div className="flex gap-2">
          <div className="flex h-[52px] flex-1 items-center gap-2.5 rounded-[15px] border border-[#e0e2df] bg-white px-4">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && q.trim()) {
                  router.push(`/search?q=${encodeURIComponent(q.trim())}`);
                  onClose();
                }
              }}
              placeholder="Search sandals, loafers, kids…"
              className="flex-1 border-0 bg-transparent outline-none"
              aria-label="Search products"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-[52px] w-[52px] place-items-center rounded-[15px] bg-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mx-2 mt-[18px] mb-2 text-[9px] uppercase tracking-[0.14em] text-[#8e9398]">
          Suggestions
        </p>
        <div className="grid grid-cols-2 gap-2 max-md:grid-cols-1">
          {results.map((p) => (
            <button
              key={p.id}
              type="button"
              className="grid grid-cols-[68px_1fr_auto] items-center gap-3 rounded-[14px] border-0 bg-white p-2 text-left"
              onClick={() => {
                track("search_result_click", { product_id: p.id });
                router.push(`/products/${p.slug}`);
                onClose();
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.primaryImage?.url || "/brand/savera-logo.png"}
                alt=""
                className="h-[58px] w-[68px] rounded-[10px] bg-[#f5f6f5] object-contain"
              />
              <span className="flex flex-col">
                <strong className="text-xs">{p.name}</strong>
                <span className="mt-1 text-[9px] text-[#90959a]">
                  {formatPrice(p.displayPrice, p.currency)}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          ))}
        </div>
        {debounced && results.length === 0 ? (
          <p className="px-2 py-6 text-sm text-muted-foreground">No matching styles yet.</p>
        ) : null}
      </div>
    </div>
  );
}

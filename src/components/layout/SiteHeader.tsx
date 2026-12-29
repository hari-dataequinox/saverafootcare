"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Heart, Menu, Search, X } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { track } from "@/lib/analytics";
import type { HeaderData } from "@/types/catalog";

export function SiteHeader({
  data,
  onSearch,
}: {
  data: HeaderData;
  onSearch: () => void;
}) {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { ids } = useWishlist();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-transparent bg-[rgba(247,247,244,0.86)] backdrop-blur-[18px] transition-[height,border-color] duration-200",
        compact ? "h-[74px] border-foreground/10" : "h-[88px] max-md:h-[72px]"
      )}
    >
      <div className="shell flex h-full items-center justify-between gap-8">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {data.navItems.map((item) => (
            <Link
              key={item.url}
              href={item.url}
              className="text-xs font-semibold uppercase tracking-wide text-[#34383d] transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {data.showSearch ? (
            <button
              type="button"
              onClick={() => {
                track("search_open");
                onSearch();
              }}
              className="flex h-[42px] items-center gap-2.5 rounded-full border border-[#dde0e2] bg-white px-4 text-xs text-[#81858a] max-md:hidden min-w-[220px]"
              aria-label="Search footwear"
            >
              <Search className="h-4 w-4" />
              <span>Search footwear</span>
            </button>
          ) : null}
          {data.showSearch ? (
            <button
              type="button"
              className="grid h-[42px] w-[42px] place-items-center rounded-full border border-[#dde0e2] bg-white md:hidden"
              onClick={() => {
                track("search_open");
                onSearch();
              }}
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
          ) : null}
          {data.showWishlist ? (
            <Link
              href="/wishlist"
              className="relative grid h-[42px] w-[42px] place-items-center rounded-full border border-[#dde0e2] bg-white"
              aria-label="Wishlist"
            >
              <Heart className="h-[18px] w-[18px]" />
              {ids.length > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid h-[17px] w-[17px] place-items-center rounded-full border-2 border-background bg-primary text-[9px] font-bold text-white">
                  {ids.length}
                </span>
              ) : null}
            </Link>
          ) : null}
          <button
            type="button"
            className="grid h-[42px] w-[42px] place-items-center rounded-full border border-[#dde0e2] bg-white lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {mounted && open
        ? createPortal(
            <div
              className="fixed inset-0 z-[120] flex flex-col bg-background lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
            >
              <div className="shell flex justify-end py-5">
                <button
                  type="button"
                  className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="shell flex flex-1 flex-col" aria-label="Mobile">
                {data.navItems.map((item) => (
                  <Link
                    key={item.url}
                    href={item.url}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-4 text-[clamp(28px,8vw,36px)] font-bold tracking-tight"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <p className="shell pb-8 text-[10px] leading-relaxed text-muted-foreground">
                Comfort-led footwear for every journey.
              </p>
            </div>,
            document.body
          )
        : null}
    </header>
  );
}

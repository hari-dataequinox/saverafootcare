"use client";

import { useState } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { SearchOverlay } from "./SearchOverlay";
import type { FooterData, HeaderData } from "@/types/catalog";

export function SiteChrome({
  header,
  footer,
  children,
}: {
  header: HeaderData;
  footer: FooterData;
  children: React.ReactNode;
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <>
      <SiteHeader data={header} onSearch={() => setSearchOpen(true)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <main className="overflow-x-clip">{children}</main>
      <SiteFooter data={footer} />
    </>
  );
}

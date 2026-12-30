"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FilterForm, SortControl } from "./Filters";
import { FilterDrawer } from "./FilterDrawer";
import { ProductGrid } from "./ProductGrid";
import {
  audienceFromCatalogPath,
  isCatalogTabPath,
  type CatalogView,
} from "@/lib/catalog/views";
import {
  countActiveFilters,
  parseCatalogParams,
  queryCatalogProducts,
  serializeCatalogParams,
} from "@/lib/catalog/filters";
import type { CatalogQuery, Paginated, ProductCard } from "@/types/catalog";
import { CMSImage } from "@/components/shared/CMSImage";
import type { MediaAsset } from "@/types/catalog";

function searchFromQuery(query: CatalogQuery, audienceLocked: boolean) {
  return serializeCatalogParams(audienceLocked ? { ...query, audience: undefined } : query);
}

function readCatalogLocation() {
  const params = Object.fromEntries(new URLSearchParams(window.location.search));
  const path = window.location.pathname;
  const parsed = parseCatalogParams(params);
  return {
    path,
    query: { ...parsed, audience: audienceFromCatalogPath(path) || parsed.audience },
  };
}

function pushCatalogHistory(href: string) {
  const current =
    window.history.state && typeof window.history.state === "object" ? window.history.state : {};
  // Next patches history.pushState and treats unmarked calls as a route restore,
  // which would refetch the catalog. Keep the existing App Router history internals
  // and mark the entry so the tab switch stays local.
  window.history.pushState({ ...current, __NA: true }, "", href);
}

export function CatalogPage({
  title,
  description,
  image,
  basePath,
  query,
  result,
  tabs,
  catalogProducts,
  catalogViews,
}: {
  title: string;
  description?: string;
  image?: MediaAsset;
  basePath: string;
  query: CatalogQuery;
  result: Paginated<ProductCard>;
  tabs?: { label: string; href: string; active?: boolean }[];
  catalogProducts?: ProductCard[];
  catalogViews?: CatalogView[];
}) {
  const catalogMode = Boolean(catalogProducts && catalogViews?.length);
  const serverQueryKey = JSON.stringify(query);
  const [livePath, setLivePath] = useState(basePath);
  const [liveQuery, setLiveQuery] = useState(query);

  useEffect(() => {
    if (!catalogMode) return;
    if (window.location.pathname !== basePath) return;
    setLivePath(basePath);
    setLiveQuery(query);
    // query is a server snapshot; serverQueryKey keeps filter/tab client state
    // from being reset when the parent passes a new object with the same values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [basePath, catalogMode, serverQueryKey]);

  useEffect(() => {
    if (!catalogMode) return;
    const onPop = () => {
      const next = readCatalogLocation();
      if (!isCatalogTabPath(next.path)) return;
      setLivePath(next.path);
      setLiveQuery(next.query);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [catalogMode]);

  useEffect(() => {
    if (!catalogViews) return;
    for (const item of catalogViews) {
      if (!item.image?.url) continue;
      const img = new window.Image();
      img.src = item.image.url;
    }
  }, [catalogViews]);

  const view = catalogViews?.find((item) => item.path === livePath);
  const activeQuery = catalogMode ? liveQuery : query;
  const activePath = catalogMode ? livePath : basePath;
  const activeTitle = view?.title || title;
  const activeDescription = view?.description || description;
  const liveResult = useMemo(() => {
    if (!catalogMode || !catalogProducts) return result;
    return queryCatalogProducts(catalogProducts, activeQuery, 12);
  }, [catalogMode, catalogProducts, activeQuery, result]);
  const activeImage =
    view?.image || liveResult.docs[0]?.primaryImage || image;
  const activeTabs =
    catalogViews?.map((item) => ({
      label: item.label,
      href: item.path,
      active: item.path === activePath,
    })) ?? tabs;
  const filterCount = countActiveFilters(activeQuery);

  function navigateCatalog(path: string, nextQuery: CatalogQuery) {
    const audience = audienceFromCatalogPath(path);
    const resolved = { ...nextQuery, audience: audience || nextQuery.audience };
    const qs = searchFromQuery(resolved, Boolean(audience));
    const href = qs ? `${path}?${qs}` : path;
    pushCatalogHistory(href);
    setLivePath(path);
    setLiveQuery(resolved);
    const nextView = catalogViews?.find((item) => item.path === path);
    if (nextView) document.title = `${nextView.title} | Savera Footwear | Savera Footwear`;
  }

  return (
    <div className="shell pb-[70px]">
      <div className="mt-[18px] grid overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#eaf1f5,#fff_55%,#ffece1)] max-md:grid-cols-1 md:h-[340px] md:grid-cols-2">
        <div className="flex flex-col items-start justify-center p-[58px] max-md:p-8">
          <span className="kicker">Collection</span>
          <h1 className="my-3.5 text-[58px] font-bold leading-[0.95] tracking-[-0.055em] max-md:text-[46px]">
            {activeTitle}
          </h1>
          {activeDescription ? (
            <p className="m-0 max-w-[600px] leading-relaxed text-[#697078]">{activeDescription}</p>
          ) : null}
        </div>
        <div className="relative grid min-h-[250px] place-items-center max-md:h-[250px]">
          <div className="absolute aspect-square w-[58%] rounded-full bg-[#ffd9c5]" />
          <div className="relative h-[85%] w-[75%] max-md:h-[210px] max-md:w-[70%]">
            <CMSImage
              asset={activeImage}
              className="h-full w-full object-contain drop-shadow-[0_24px_22px_rgba(0,0,0,0.15)]"
              sizes="(max-width: 768px) 70vw, 40vw"
              priority
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-border py-8 max-md:gap-3 max-md:overflow-x-auto">
        <div className="flex min-w-max gap-1.5">
          {(activeTabs ?? []).map((t) => (
            <Link
              key={t.href}
              href={t.href}
              prefetch={catalogMode ? false : undefined}
              onClick={(event) => {
                if (!catalogMode || !isCatalogTabPath(t.href)) return;
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
                  return;
                }
                event.preventDefault();
                navigateCatalog(t.href, {
                  audience: audienceFromCatalogPath(t.href),
                  sort: "featured",
                  page: 1,
                });
              }}
              className={`rounded-full border px-[15px] py-2 text-[11px] ${t.active ? "border-primary bg-primary text-white" : "border-[#dfe1df] bg-white"}`}
            >
              {t.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2.5">
          <div className="max-md:hidden">
            <SortControl
              query={activeQuery}
              basePath={activePath}
              onQueryChange={
                catalogMode ? (next) => navigateCatalog(activePath, next) : undefined
              }
            />
          </div>
          <FilterDrawer
            query={activeQuery}
            basePath={activePath}
            count={filterCount}
            onQueryChange={
              catalogMode ? (next) => navigateCatalog(activePath, next) : undefined
            }
          />
        </div>
      </div>

      <div className="grid gap-[30px] pt-7 max-md:grid-cols-1 md:grid-cols-[230px_1fr]">
        <aside className="border-r border-border pr-[26px] max-md:hidden">
          <FilterForm
            query={activeQuery}
            basePath={activePath}
            onQueryChange={
              catalogMode ? (next) => navigateCatalog(activePath, next) : undefined
            }
          />
        </aside>
        <div>
          <div className="mb-3.5 flex justify-between text-[10px] text-[#8a9096]">
            <span className="font-bold text-[#454b50]">{liveResult.totalDocs} styles</span>
            <span className="max-md:hidden">
              Page {liveResult.page} of {liveResult.totalPages || 1}
            </span>
          </div>
          <ProductGrid products={liveResult.docs} variant="catalog" />
          {liveResult.totalPages > 1 ? (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: liveResult.totalPages }, (_, i) => i + 1).map((p) => {
                const qs = serializeCatalogParams({ ...activeQuery, page: p });
                const href = qs ? `${activePath}?${qs}` : activePath;
                return (
                  <Link
                    key={p}
                    href={href}
                    onClick={(event) => {
                      if (!catalogMode) return;
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
                        return;
                      }
                      event.preventDefault();
                      navigateCatalog(activePath, { ...activeQuery, page: p });
                    }}
                    className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold ${p === liveResult.page ? "bg-navy text-white" : "bg-white"}`}
                  >
                    {p}
                  </Link>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

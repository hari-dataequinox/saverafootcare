import Link from "next/link";
import { FilterForm, SortControl } from "./Filters";
import { FilterDrawer } from "./FilterDrawer";
import { ProductGrid } from "./ProductGrid";
import { countActiveFilters, serializeCatalogParams } from "@/lib/catalog/filters";
import type { CatalogQuery, Paginated, ProductCard } from "@/types/catalog";
import { CMSImage } from "@/components/shared/CMSImage";
import type { MediaAsset } from "@/types/catalog";

export function CatalogPage({
  title,
  description,
  image,
  basePath,
  query,
  result,
  tabs,
}: {
  title: string;
  description?: string;
  image?: MediaAsset;
  basePath: string;
  query: CatalogQuery;
  result: Paginated<ProductCard>;
  tabs?: { label: string; href: string; active?: boolean }[];
}) {
  const filterCount = countActiveFilters(query);
  return (
    <div className="shell pb-[70px]">
      <div className="mt-[18px] grid overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#eaf1f5,#fff_55%,#ffece1)] max-md:grid-cols-1 md:h-[340px] md:grid-cols-2">
        <div className="flex flex-col items-start justify-center p-[58px] max-md:p-8">
          <span className="kicker">Collection</span>
          <h1 className="my-3.5 text-[58px] font-bold leading-[0.95] tracking-[-0.055em] max-md:text-[46px]">
            {title}
          </h1>
          {description ? (
            <p className="m-0 max-w-[600px] leading-relaxed text-[#697078]">{description}</p>
          ) : null}
        </div>
        <div className="relative grid min-h-[250px] place-items-center max-md:h-[250px]">
          <div className="absolute aspect-square w-[58%] rounded-full bg-[#ffd9c5]" />
          <div className="relative h-[85%] w-[75%] max-md:h-[210px] max-md:w-[70%]">
            <CMSImage
              asset={image}
              className="h-full w-full object-contain drop-shadow-[0_24px_22px_rgba(0,0,0,0.15)]"
              sizes="(max-width: 768px) 70vw, 40vw"
              priority
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-border py-8 max-md:gap-3 max-md:overflow-x-auto">
        <div className="flex min-w-max gap-1.5">
          {(tabs ?? []).map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className={`rounded-full border px-[15px] py-2 text-[11px] ${t.active ? "border-primary bg-primary text-white" : "border-[#dfe1df] bg-white"}`}
            >
              {t.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2.5">
          <div className="max-md:hidden">
            <SortControl query={query} basePath={basePath} />
          </div>
          <FilterDrawer query={query} basePath={basePath} count={filterCount} />
        </div>
      </div>

      <div className="grid gap-[30px] pt-7 max-md:grid-cols-1 md:grid-cols-[230px_1fr]">
        <aside className="border-r border-border pr-[26px] max-md:hidden">
          <FilterForm query={query} basePath={basePath} />
        </aside>
        <div>
          <div className="mb-3.5 flex justify-between text-[10px] text-[#8a9096]">
            <span className="font-bold text-[#454b50]">{result.totalDocs} styles</span>
            <span className="max-md:hidden">
              Page {result.page} of {result.totalPages || 1}
            </span>
          </div>
          <ProductGrid products={result.docs} variant="catalog" />
          {result.totalPages > 1 ? (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((p) => {
                const qs = serializeCatalogParams({ ...query, page: p });
                return (
                  <Link
                    key={p}
                    href={qs ? `${basePath}?${qs}` : basePath}
                    className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold ${p === result.page ? "bg-navy text-white" : "bg-white"}`}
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

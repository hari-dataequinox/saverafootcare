import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/utils";
import { toMediaAsset } from "@/lib/payload/mappers";
import { getSeoDefaults } from "@/lib/payload/queries";
import type { SeoData } from "@/types/catalog";

export async function buildMetadata(input: Partial<SeoData> & { path: string }): Promise<Metadata> {
  const defaults = await getSeoDefaults().catch(() => null);
  const site = getSiteUrl();
  const title = input.title
    ? (defaults?.titleTemplate || "%s | Savera Footwear").replace("%s", input.title)
    : defaults?.defaultTitle || "Savera Footwear";
  const description =
    input.description ||
    defaults?.defaultDescription ||
    "Comfort-led footwear designed for everyday movement.";
  const canonical = input.canonical || `${site}${input.path}`;
  const ogImage =
    input.ogImage || toMediaAsset(defaults?.ogImage as never, "og")?.url || `${site}/brand/savera-logo.png`;

  return {
    title,
    description,
    alternates: { canonical },
    robots: input.noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Savera Footwear",
      type: "website",
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function jsonLd(data: Record<string, unknown> | Record<string, unknown>[]) {
  return {
    __html: JSON.stringify(data),
  };
}

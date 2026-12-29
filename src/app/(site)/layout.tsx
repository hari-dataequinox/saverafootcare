import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../globals.css";
import { ToastProvider } from "@/components/ui/Toast";
import { WishlistProvider } from "@/context/WishlistContext";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { AnalyticsAndConsent } from "@/components/layout/AnalyticsAndConsent";
import { getFooter, getHeader, getSeoDefaults } from "@/lib/payload/queries";
import { DEFAULT_FOOTER, DEFAULT_HEADER } from "@/lib/catalog/defaults";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteUrl } from "@/lib/utils";

const dmSans = localFont({
  src: "../../fonts/DM-Sans.ttf",
  weight: "100 1000",
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ff6233",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const defaults = await getSeoDefaults().catch(() => null);
  const site = getSiteUrl();
  return {
    metadataBase: new URL(site),
    title: {
      default: defaults?.defaultTitle || "Savera Footwear",
      template: defaults?.titleTemplate || "%s | Savera Footwear",
    },
    description:
      defaults?.defaultDescription ||
      "Comfort-led footwear designed for everyday movement, every season and every generation.",
    applicationName: "Savera Footwear",
    icons: { icon: "/brand/savera-logo.png", apple: "/brand/savera-logo.png" },
    openGraph: {
      siteName: "Savera Footwear",
      type: "website",
    },
  };
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [header, footer] = await Promise.all([
    getHeader().catch(() => DEFAULT_HEADER),
    getFooter().catch(() => DEFAULT_FOOTER),
  ]);
  const site = getSiteUrl();

  return (
    <html lang="en">
      <body className={`${dmSans.variable} font-sans antialiased`}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                name: "Savera Footwear",
                url: site,
                logo: `${site}/brand/savera-logo.png`,
              },
              {
                "@type": "WebSite",
                name: "Savera Footwear",
                url: site,
                potentialAction: {
                  "@type": "SearchAction",
                  target: `${site}/search?q={search_term_string}`,
                  "query-input": "required name=search_term_string",
                },
              },
            ],
          }}
        />
        <ToastProvider>
          <WishlistProvider>
            <SiteChrome header={header} footer={footer}>
              {children}
            </SiteChrome>
            <AnalyticsAndConsent />
          </WishlistProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

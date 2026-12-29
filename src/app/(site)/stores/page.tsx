import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { getStores } from "@/lib/payload/queries";
import { buildMetadata } from "@/lib/seo";
import { PARTNER_BRANDS, storeMapsUrl } from "@/lib/catalog/retail";
import { EmptyState } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const revalidate = 120;

export async function generateMetadata() {
  return buildMetadata({
    path: "/stores",
    title: "Find a store",
    description:
      "Visit Savera Footwear on G.H Road, Kozhikode for the Savera collection and trusted multi-brand footwear.",
  });
}

export default async function StoresPage() {
  const stores = await getStores().catch(() => []);
  return (
    <div className="shell pb-20 pt-10">
      <span className="kicker">RETAIL</span>
      <h1 className="mt-3 mb-4 text-[clamp(36px,5vw,64px)] font-bold tracking-tight">Find a store</h1>
      <p className="mb-4 max-w-2xl text-muted-foreground">
        Savera brings together two ways to shop: explore our own footwear collection online, then visit
        our Kozhikode showroom to try pairs in person and browse leading partner brands.
      </p>
      <p className="mb-10 max-w-2xl text-sm text-[#7a8087]">
        Online checkout is coming later — for now, use the catalog to discover styles and reach out or
        visit the store to buy.
      </p>

      {stores.length === 0 ? (
        <EmptyState
          title="Store list coming soon"
          description="We’re adding locations. Meanwhile, send an enquiry from any product page."
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {stores.map((s) => {
              const mapsUrl = storeMapsUrl(s);
              const phoneHref = s.phone?.replace(/\s+/g, "") || "";
              return (
                <article key={s.id} className="rounded-[22px] border border-border bg-white p-6 md:p-8">
                  <h2 className="text-2xl font-bold">{s.name}</h2>
                  <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>
                      {[s.address, s.city, s.state, s.postalCode].filter(Boolean).join(", ")}
                    </span>
                  </p>
                  {s.phone ? (
                    <p className="mt-3 flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-primary" />
                      <a href={`tel:${phoneHref}`} className="font-semibold hover:text-primary">
                        {s.phone}
                      </a>
                    </p>
                  ) : null}
                  {s.email ? (
                    <p className="mt-2 flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-primary" />
                      <a href={`mailto:${s.email}`} className="hover:text-primary">
                        {s.email}
                      </a>
                    </p>
                  ) : null}
                  {s.openingHours ? (
                    <p className="mt-4 whitespace-pre-line text-xs text-muted-foreground">{s.openingHours}</p>
                  ) : null}
                  {s.services?.length ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {s.services.map((service) => (
                        <span
                          key={service}
                          className="rounded-full bg-[#f4f5f4] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#5f656c]"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={mapsUrl} target="_blank" rel="noreferrer">
                      <Button className="gap-2">
                        <ExternalLink className="h-4 w-4" />
                        Get directions
                      </Button>
                    </a>
                    {s.phone ? (
                      <a href={`tel:${phoneHref}`}>
                        <Button variant="outline">Call store</Button>
                      </a>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="h-fit rounded-[22px] border border-[#ececea] bg-[linear-gradient(160deg,#fff8f4,#f4f7f6)] p-6 md:p-8">
            <span className="kicker">IN STORE</span>
            <h2 className="my-3 text-2xl font-bold">Partner brands we carry</h2>
            <p className="mb-5 text-sm leading-relaxed text-[#6d737a]">
              Our G.H Road showroom stocks trusted footwear names alongside the Savera collection — from
              everyday pairs to occasion styles for the whole family.
            </p>
            <div className="flex flex-wrap gap-2">
              {PARTNER_BRANDS.map((brand) => (
                <span
                  key={brand}
                  className="rounded-full border border-[#e4e6e4] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#4f565d]"
                >
                  {brand}
                </span>
              ))}
            </div>
            <Link href="/collections" className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">
              Browse the Savera collection →
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}

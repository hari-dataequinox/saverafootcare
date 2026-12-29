import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/payload/queries";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductSpecs } from "@/components/product/ProductSpecs";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteUrl } from "@/lib/utils";
import { formatPrice } from "@/lib/commerce/price";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return buildMetadata({
    path: `/products/${slug}`,
    title: product.name,
    description: product.shortDescription,
    ogImage: product.primaryImage?.url,
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product);
  const site = getSiteUrl();

  return (
    <div className="shell pb-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.shortDescription || product.description,
          sku: product.sku,
          image: product.images.map((i) => i.url),
          brand: { "@type": "Brand", name: "Savera Footwear" },
          offers: {
            "@type": "Offer",
            priceCurrency: product.currency,
            price: product.displayPrice,
            availability: "https://schema.org/InStoreOnly",
            url: `${site}/products/${product.slug}`,
          },
        }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: product.audience, href: `/${product.audience}` },
          { label: product.name },
        ]}
      />
      <div className="grid gap-14 max-md:grid-cols-1 md:grid-cols-[1.08fr_0.92fr]">
        <ProductGallery images={product.images} />
        <ProductInfo product={product} />
      </div>
      {product.description ? (
        <p className="mt-10 max-w-3xl leading-relaxed text-muted-foreground">{product.description}</p>
      ) : null}
      <ProductSpecs product={product} />
      {related.length > 0 ? (
        <section className="mt-16">
          <span className="kicker">You may also like</span>
          <h2 className="mb-6 mt-3 text-4xl font-bold tracking-tight">Related pairs</h2>
          <ProductGrid products={related} variant="catalog" />
        </section>
      ) : null}
      <p className="sr-only">{formatPrice(product.displayPrice, product.currency)}</p>
    </div>
  );
}

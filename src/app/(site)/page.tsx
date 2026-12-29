import { HomepageLayout } from "@/components/home/HomepageLayout";
import { getHomepage } from "@/lib/payload/queries";
import { buildMetadata } from "@/lib/seo";
import { EmptyState } from "@/components/ui/Badge";

export const revalidate = 120;

export async function generateMetadata() {
  return buildMetadata({
    path: "/",
    title: "Savera Footwear",
    description:
      "Comfort-led footwear designed for everyday movement, every season and every generation.",
  });
}

export default async function HomePage() {
  const home = await getHomepage().catch(() => null);
  const layout = (home?.layout as Array<{ blockType: string }> | undefined) ?? [];
  if (layout.length === 0) {
    return (
      <div className="shell section">
        <EmptyState
          title="Content is on its way"
          description="Publish the homepage in Payload admin to populate this page."
        />
      </div>
    );
  }
  return <HomepageLayout layout={layout} />;
}

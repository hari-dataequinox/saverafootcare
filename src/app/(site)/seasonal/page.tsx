import Link from "next/link";
import { SeasonalGrid } from "@/components/home/SeasonalGrid";
import { getLiveCampaigns } from "@/lib/payload/queries";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata() {
  return buildMetadata({
    path: "/seasonal",
    title: "Seasonal edits",
    description: "Campaign stories for the current moment — monsoon, summer, festival and more.",
  });
}

export default async function SeasonalIndexPage() {
  const campaigns = await getLiveCampaigns();
  return (
    <div className="shell pb-20">
      <div className="py-10">
        <span className="kicker">SEASONAL</span>
        <h1 className="mt-3 text-[clamp(40px,6vw,72px)] font-bold tracking-tight">Fresh stories for the current moment.</h1>
      </div>
      {campaigns.length === 0 ? (
        <p className="text-muted-foreground">No live campaigns right now. Browse the <Link href="/collections" className="underline">catalog</Link>.</p>
      ) : (
        <SeasonalGrid campaigns={campaigns} heading="" />
      )}
    </div>
  );
}

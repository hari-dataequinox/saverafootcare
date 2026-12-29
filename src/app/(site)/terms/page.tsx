import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return buildMetadata({
    path: "/terms",
    title: "Terms of use",
  });
}

export default function TermsPage() {
  return (
    <div className="shell max-w-3xl py-16">
      <h1 className="text-5xl font-bold tracking-tight">Terms of use</h1>
      <p className="mt-6 leading-relaxed text-muted-foreground">
        This website is a product catalog. Display prices are informational and do not constitute an
        offer to sell online. Availability is through Savera’s retail network. Content is provided as-is
        for browsing and discovery.
      </p>
    </div>
  );
}

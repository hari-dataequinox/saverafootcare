import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return buildMetadata({
    path: "/privacy",
    title: "Privacy policy",
  });
}

export default function PrivacyPage() {
  return (
    <div className="shell prose max-w-3xl py-16">
      <h1 className="text-5xl font-bold tracking-tight">Privacy policy</h1>
      <p className="mt-6 leading-relaxed text-muted-foreground">
        Savera Footwear collects only what is needed to run this catalog: optional newsletter emails,
        product interest forms, and analytics events if you consent. We do not run checkout or store
        payment details on this site.
      </p>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Analytics cookies load only after you accept. You can decline and still browse the catalog.
        Form submissions include a consent checkbox and are stored for follow-up, not marketing resale.
      </p>
    </div>
  );
}

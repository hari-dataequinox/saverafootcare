type JsonLdNode = Record<string, unknown>;

function toDocument(data: JsonLdNode | JsonLdNode[]): JsonLdNode {
  if (Array.isArray(data)) {
    return {
      "@context": "https://schema.org",
      "@graph": data.map(({ ["@context"]: _ctx, ...node }) => node),
    };
  }
  return {
    "@context": "https://schema.org",
    ...data,
  };
}

export function JsonLd({ data }: { data: JsonLdNode | JsonLdNode[] }) {
  const json = JSON.stringify(toDocument(data)).replace(/</g, "\\u003c");
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
  );
}

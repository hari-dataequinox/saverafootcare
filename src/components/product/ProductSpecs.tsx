export function ProductSpecs({
  product,
}: {
  product: {
    sku: string;
    audience: string;
    productType: string;
    materials?: string;
    careInstructions?: string;
    collectionName?: string;
    useCases: string[];
  };
}) {
  const rows = [
    ["SKU", product.sku],
    ["Audience", product.audience],
    ["Type", product.productType],
    ["Collection", product.collectionName || "—"],
    ["Materials", product.materials || "—"],
    ["Care", product.careInstructions || "—"],
    ["Use", product.useCases.join(", ") || "—"],
  ];
  return (
    <section className="mt-[70px] grid grid-cols-[0.8fr_1.2fr] gap-[70px] rounded-[28px] bg-[#111a23] p-12 text-white max-md:grid-cols-1 max-md:gap-6 max-md:p-[30px]">
      <div>
        <span className="kicker kicker--light">Specifications</span>
        <h2 className="mt-3.5 text-[42px] font-bold tracking-tight">Built for how you actually move.</h2>
      </div>
      <div className="grid grid-cols-2 max-md:grid-cols-1">
        {rows.map(([label, value]) => (
          <div key={label} className="border-b border-white/12 p-[18px]">
            <span className="block text-[9px] uppercase tracking-[0.1em] text-[#87939c]">{label}</span>
            <strong className="mt-2 block text-[13px]">{value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

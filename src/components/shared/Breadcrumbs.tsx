import Link from "next/link";

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav className="flex gap-2 py-6 text-[10px] text-[#8a9096]" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={item.label} className="flex gap-2">
          {i > 0 ? <span>/</span> : null}
          {item.href ? (
            <Link href={item.href} className="text-[#565c62]">
              {item.label}
            </Link>
          ) : (
            <span>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

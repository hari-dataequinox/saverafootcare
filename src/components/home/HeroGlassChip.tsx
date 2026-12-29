import { cn } from "@/lib/utils";

export function HeroGlassChip({
  title,
  subtitle,
  className,
  accent,
}: {
  title?: string;
  subtitle?: string;
  className?: string;
  accent?: boolean;
}) {
  if (!title) return null;
  return (
    <div
      className={cn(
        "hero-glass-chip pointer-events-none rounded-2xl border border-white/50 px-4 py-3 shadow-[0_12px_40px_rgba(17,20,25,0.1)] backdrop-blur-xl",
        accent
          ? "bg-[linear-gradient(135deg,rgba(255,244,220,0.72),rgba(255,255,255,0.38))]"
          : "bg-white/30",
        className
      )}
    >
      <p className="m-0 text-[12px] font-bold leading-tight text-[#1a232c]">{title}</p>
      {subtitle ? (
        <p className="m-0 mt-1 text-[10px] leading-relaxed text-[#5f6770]">{subtitle}</p>
      ) : null}
    </div>
  );
}

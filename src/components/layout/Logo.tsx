import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  light,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2", className)} aria-label="Savera Footwear home">
      <Image
        src="/brand/savera-logo.png"
        alt="Savera"
        width={1056}
        height={534}
        sizes="148px"
        className={cn("h-12 w-auto object-contain sm:h-14", light && "brightness-0 invert")}
        priority
      />
    </Link>
  );
}

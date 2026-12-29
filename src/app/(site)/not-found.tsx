import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="kicker">404</span>
      <h1 className="mt-4 text-5xl font-bold tracking-tight">This pair isn’t here.</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page may have moved with a seasonal edit. Try the catalog instead.
      </p>
      <Link href="/collections" className="mt-8">
        <Button>Browse collections</Button>
      </Link>
    </div>
  );
}

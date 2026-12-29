"use client";

import { Button } from "@/components/ui/Button";

export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="kicker">500</span>
      <h1 className="mt-4 text-5xl font-bold tracking-tight">Something slipped.</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The catalog hit an unexpected error. Try again in a moment.
      </p>
      <Button className="mt-8" onClick={reset}>
        Retry
      </Button>
    </div>
  );
}

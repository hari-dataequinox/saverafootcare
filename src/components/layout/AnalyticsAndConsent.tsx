"use client";

import { useEffect } from "react";
import { getConsent, initAnalytics, setConsent, track } from "@/lib/analytics";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function AnalyticsAndConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    initAnalytics();
    if (!getConsent()) setShow(true);
    track("page_view", { path: window.location.pathname });
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-4 z-[70] px-4">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-[20px] border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground">
          We use optional analytics cookies to understand how the catalog is used. See our{" "}
          <Link href="/privacy" className="underline">
            privacy policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setConsent("denied");
              setShow(false);
            }}
          >
            Decline
          </Button>
          <Button
            size="sm"
            onClick={() => {
              setConsent("granted");
              setShow(false);
            }}
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { ToastProvider } from "@/components/ui/Toast";
import { WishlistProvider } from "@/context/WishlistContext";
import { AnalyticsAndConsent } from "@/components/layout/AnalyticsAndConsent";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <WishlistProvider>
        {children}
        <AnalyticsAndConsent />
      </WishlistProvider>
    </ToastProvider>
  );
}

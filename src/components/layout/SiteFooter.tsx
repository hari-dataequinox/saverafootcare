"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { useToast } from "@/components/ui/Toast";
import type { FooterData } from "@/types/catalog";

export function SiteFooter({ data }: { data: FooterData }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) {
      toast("Please accept updates consent.", "error");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, source: "footer", website: "" }),
      });
      if (!res.ok) throw new Error("failed");
      track("newsletter_submit", { source: "footer" });
      toast("You’re on the list.", "success");
      setEmail("");
      setConsent(false);
    } catch {
      toast("Something went wrong. Try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <footer className="mt-[30px] bg-[#0c151e] pt-[46px] text-white">
      <div className="shell">
        <div className="grid items-end gap-[70px] border-b border-white/12 pb-10 max-md:grid-cols-1 max-md:gap-5 md:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="text-[9px] tracking-[0.16em] text-[#93a0a9]">
              {data.newsletterEyebrow || "STAY IN THE LOOP"}
            </p>
            <h2 className="mt-2 max-w-[630px] text-[32px] font-bold leading-[1.05] tracking-tight">
              {data.newsletterHeading ||
                "New collections, seasonal edits and store updates."}
            </h2>
          </div>
          <form onSubmit={submit} className="space-y-3">
            <div className="flex rounded-full bg-white p-1.5">
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="min-w-0 flex-1 border-0 bg-transparent px-4 text-[11px] text-foreground outline-none"
              />
              <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
              <Button type="submit" loading={loading} size="sm">
                Subscribe →
              </Button>
            </div>
            <label className="flex items-start gap-2 text-[10px] text-[#87939c]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[var(--primary)]"
              />
              I agree to receive collection updates. See our{" "}
              <Link href="/privacy" className="underline">
                privacy policy
              </Link>
              .
            </label>
          </form>
        </div>

        <div className="grid grid-cols-[2.1fr_repeat(4,1fr)] gap-[42px] py-[50px] max-[1100px]:grid-cols-[2fr_1fr_1fr] max-md:grid-cols-2">
          <div className="max-md:col-span-2">
            <Logo light />
            <p className="mt-[18px] max-w-[310px] text-[11px] leading-relaxed text-[#87939c]">
              {data.brandSummary ||
                "Comfort-led footwear designed for everyday movement, every season and every generation."}
            </p>
          </div>
          {data.columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-2">
              <strong className="mb-1 text-[11px]">{col.title}</strong>
              {col.links.map((link) =>
                link.url ? (
                  <Link
                    key={link.label}
                    href={link.url}
                    className="text-[10px] text-[#87939c] hover:text-white"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <span key={link.label} className="text-[10px] text-[#87939c]">
                    {link.label}
                  </span>
                )
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-between border-t border-white/10 py-5 text-[9px] text-[#6f7c85] max-md:flex-col max-md:gap-5">
          <div className="flex flex-col gap-3 max-md:gap-2">
            <span>{data.copyright || "© 2026 Savera Footwear."}</span>
            {data.socialLinks.length > 0 ? (
              <span className="flex flex-wrap gap-3">
                {data.socialLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </span>
            ) : null}
          </div>
          <span className="flex gap-3">
            {data.legalLinks.map((l) => (
              <Link key={l.url} href={l.url} className="hover:text-white">
                {l.label}
              </Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}

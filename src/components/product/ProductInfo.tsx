"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { formatPrice } from "@/lib/commerce/price";
import { cn } from "@/lib/utils";
import { selectItemClass } from "@/lib/selection";
import { track } from "@/lib/analytics";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/ui/Toast";
import type { ProductDetail } from "@/types/catalog";

export function ProductInfo({ product }: { product: ProductDetail }) {
  const [color, setColor] = useState(product.colors[0]?.name || "");
  const [size, setSize] = useState(product.sizes[0] || "");
  const [enquireOpen, setEnquireOpen] = useState(false);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const { has, toggle } = useWishlist();
  const wished = has(product.id);

  return (
    <div className="py-[22px]">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.09em] text-[#8a9096]">
        <span>
          {product.productType} · {product.audience}
        </span>
        <button
          type="button"
          className={cn("border-0 bg-transparent text-[#6d737a]", wished && "text-primary")}
          onClick={() => toggle(product.id)}
        >
          <Heart className={cn("inline h-4 w-4", wished && "fill-current")} /> Save
        </button>
      </div>
      <h1 className="my-4 text-[58px] font-bold leading-[0.95] tracking-[-0.06em] max-md:text-[46px]">
        {product.name}
      </h1>
      {product.rating ? (
        <div className="flex items-center gap-2">
          <span className="text-xs tracking-widest text-[#f3a400]">★★★★★</span>
          <strong className="text-xs">{product.rating.toFixed(1)}</strong>
        </div>
      ) : null}
      {product.shortDescription ? (
        <p className="my-6 max-w-[590px] leading-[1.7] text-[#676e75]">{product.shortDescription}</p>
      ) : null}
      <div className="flex items-end gap-2.5 border-b border-border pb-6">
        <strong className="text-[28px]">{formatPrice(product.displayPrice, product.currency)}</strong>
        <span className="pb-1 text-[10px] text-[#92979c]">Display price · in stores</span>
      </div>

      {product.colors.length > 0 ? (
        <div className="border-b border-border py-[22px]">
          <div className="mb-3 flex justify-between">
            <strong className="text-xs">Colour</strong>
            <span className="text-[10px] text-[#8a9096]">{color}</span>
          </div>
          <div className="flex gap-2">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                aria-label={c.name}
                aria-pressed={color === c.name}
                className={selectItemClass(color === c.name, undefined, "swatch")}
                style={{ ["--swatch-color" as string]: c.hex }}
                onClick={() => {
                  setColor(c.name);
                  track("product_color_select", { color: c.name });
                }}
              />
            ))}
          </div>
        </div>
      ) : null}

      {product.sizes.length > 0 ? (
        <div className="border-b border-border py-[22px]">
          <div className="mb-3 flex justify-between">
            <strong className="text-xs">Size</strong>
            <span className="text-[10px] text-[#8a9096]">UK / India</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                className={selectItemClass(size === s, undefined, "tile")}
                onClick={() => {
                  setSize(s);
                  track("product_size_select", { size: s });
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-6 grid grid-cols-[1fr_auto_auto] items-center gap-2 rounded-2xl border border-[#ffd9ca] bg-[#fff4ee] p-4 max-md:grid-cols-1">
        <div className="pr-2.5">
          <strong className="text-[11px]">
            <span className="mr-1.5 inline-block h-[7px] w-[7px] rounded-full bg-primary" />
            Available through Savera retail network
          </strong>
          <p className="mt-1 text-[9px] text-[#868b91]">
            This catalog helps you find the pair. Checkout is not offered on this site.
          </p>
        </div>
        <Link href="/stores" onClick={() => track("find_store_click", { product_id: product.id })}>
          <Button size="sm">Find a store</Button>
        </Link>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            product.ctaMode === "NOTIFY" ? setNotifyOpen(true) : setEnquireOpen(true)
          }
        >
          {product.ctaMode === "NOTIFY" ? "Notify me" : "Enquire"}
        </Button>
      </div>

      {product.features.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-2 max-[480px]:grid-cols-1">
          {product.features.map((f) => (
            <div key={f} className="flex items-center gap-2 text-[11px]">
              <span className="grid h-[27px] w-[27px] place-items-center rounded-full bg-[#f1f5f2] text-[#3f8650]">
                ✓
              </span>
              {f}
            </div>
          ))}
        </div>
      ) : null}

      <LeadModal
        open={enquireOpen}
        onClose={() => setEnquireOpen(false)}
        title="Enquire about this pair"
        endpoint="/api/enquire"
        extra={{ productId: product.id, selectedColor: color, selectedSize: size }}
        event="notify_interest"
      />
      <LeadModal
        open={notifyOpen}
        onClose={() => setNotifyOpen(false)}
        title="Notify me"
        endpoint="/api/notify"
        extra={{ productId: product.id, selectedColor: color, selectedSize: size }}
        event="notify_interest"
      />
    </div>
  );
}

function LeadModal({
  open,
  onClose,
  title,
  endpoint,
  extra,
  event,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  endpoint: string;
  extra: Record<string, string>;
  event: "notify_interest";
}) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoading(true);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fd.get("email"),
          name: fd.get("name"),
          consent: fd.get("consent") === "on",
          website: fd.get("website"),
          ...extra,
        }),
      });
      if (!res.ok) throw new Error("fail");
      track(event, extra);
      toast("We’ll be in touch.", "success");
      onClose();
    } catch {
      toast("Could not send. Try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <Label htmlFor="lead-name">Name</Label>
          <Input id="lead-name" name="name" />
        </div>
        <div>
          <Label htmlFor="lead-email">Email</Label>
          <Input id="lead-email" name="email" type="email" required />
        </div>
        <input name="website" className="hidden" tabIndex={-1} autoComplete="off" />
        <label className="flex items-start gap-2 text-xs text-muted-foreground">
          <input type="checkbox" name="consent" required className="mt-0.5 accent-[var(--primary)]" />
          I agree to be contacted about this product.
        </label>
        <Button type="submit" loading={loading} className="w-full">
          Send
        </Button>
      </form>
    </Modal>
  );
}

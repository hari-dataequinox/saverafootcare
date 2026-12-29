import type { Payload } from "payload";

export async function resolveLeadProduct(payload: Payload, productId: unknown) {
  if (productId === undefined) return undefined;
  if (typeof productId !== "string" && typeof productId !== "number") return null;

  const value = String(productId);
  if (!value.trim()) return null;

  // The storefront uses string IDs, while Payload's SQL adapters default to numeric IDs.
  const id = payload.db.defaultIDType === "number" ? Number(value) : value;
  if (typeof id === "number" && (!/^\d+$/.test(value) || !Number.isSafeInteger(id))) {
    return null;
  }

  const product = await payload.findByID({
    collection: "products",
    id,
    depth: 0,
    disableErrors: true,
    overrideAccess: false,
  });
  return product?.id ?? null;
}

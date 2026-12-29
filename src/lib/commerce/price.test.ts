import { describe, expect, it } from "vitest";
import { formatPrice } from "./price";

describe("formatPrice", () => {
  it("formats INR without decimals", () => {
    expect(formatPrice(1499, "INR")).toBe("₹1,499");
  });

  it("falls back when currency is invalid", () => {
    expect(formatPrice(100, "NOTREAL")).toBe("₹100");
  });
});

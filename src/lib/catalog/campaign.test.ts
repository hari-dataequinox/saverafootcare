import { describe, expect, it } from "vitest";
import { isCampaignLive } from "./campaign";

describe("isCampaignLive", () => {
  const now = new Date("2026-08-30T00:00:00Z");

  it("returns false when inactive", () => {
    expect(isCampaignLive({ active: false }, now)).toBe(false);
  });

  it("returns false before start", () => {
    expect(isCampaignLive({ startDate: "2026-09-01", active: true }, now)).toBe(false);
  });

  it("returns false after end", () => {
    expect(isCampaignLive({ endDate: "2026-08-01", active: true }, now)).toBe(false);
  });

  it("returns true in window", () => {
    expect(
      isCampaignLive(
        { startDate: "2026-08-01", endDate: "2026-09-01", active: true },
        now
      )
    ).toBe(true);
  });
});

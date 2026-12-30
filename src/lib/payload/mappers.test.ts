import { describe, expect, it } from "vitest";
import { mediaUrl, toCatalogHeroAsset, toMediaAsset } from "./mappers";

const media = {
  url: "/api/media/file/SV-M-TS-3.png",
  alt: "Trail Sandal",
  width: 1200,
  height: 1500,
  sizes: {
    card: {
      url: "/api/media/file/SV-M-TS-3-640x800.png",
      width: 640,
      height: 800,
    },
    hero: {
      url: "/api/media/file/SV-M-TS-3-1200x1500.webp",
      width: 1200,
      height: 1500,
    },
    og: {
      url: "/api/media/file/SV-M-TS-3-1200x630.webp",
      width: 1200,
      height: 630,
    },
  },
};

describe("toMediaAsset", () => {
  it("returns the sized URL and matching dimensions", () => {
    expect(toMediaAsset(media, "card")).toEqual({
      url: "/media/SV-M-TS-3-640x800.png",
      alt: "Trail Sandal",
      width: 640,
      height: 800,
    });
  });

  it("falls back to the original file when a size is missing", () => {
    expect(
      toMediaAsset(
        {
          url: media.url,
          alt: media.alt,
          width: media.width,
          height: media.height,
        },
        "card"
      )
    ).toEqual({
      url: "/media/SV-M-TS-3.png",
      alt: "Trail Sandal",
      width: 1200,
      height: 1500,
    });
  });

  it("returns the original asset when no size is requested", () => {
    expect(mediaUrl(media)).toBe("/media/SV-M-TS-3.png");
    expect(toMediaAsset(media)?.width).toBe(1200);
  });
});

describe("toCatalogHeroAsset", () => {
  it("prefers heroImage, then cardImage, then primaryImage", () => {
    expect(toCatalogHeroAsset({ heroImage: media, cardImage: media })?.url).toBe(
      "/media/SV-M-TS-3-1200x1500.webp"
    );
    expect(toCatalogHeroAsset({ cardImage: media })?.url).toBe(
      "/media/SV-M-TS-3-1200x1500.webp"
    );
    expect(toCatalogHeroAsset({ primaryImage: media })?.alt).toBe("Trail Sandal");
  });
});

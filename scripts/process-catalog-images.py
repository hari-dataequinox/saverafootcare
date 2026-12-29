#!/usr/bin/env python3
"""Isolate catalog packshots and the Savera wordmark onto transparent PNGs."""

from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSETS = Path(
    "/Users/hari/.cursor/projects/Users-hari-Desktop-Projects-savera-footwear/assets"
)
SEED = ROOT / "public" / "seed"
BRAND = ROOT / "public" / "brand"

PACKSHOTS = {
    "SV-M-TS-01": "trail-sandal.png",
    "SV-M-US-01": "urban-slide.png",
    "SV-M-CL-01": "classic-loafer.png",
    "SV-M-TM-01": "terrain-mid.png",
    "SV-M-EC-01": "everyday-comfort-sandal.png",
    "SV-W-GW-01": "grace-wedge.png",
    "SV-W-WS-01": "willow-sandal.png",
    "SV-W-EF-01": "everyday-flat.png",
    "SV-W-CS-01": "comfort-slide.png",
    "SV-W-OS-01": "occasion-sandal.png",
    "SV-K-SS-01": "sprint-strap.png",
    "SV-K-KA-01": "kids-active.png",
    "SV-K-SC-01": "school-sandal.png",
    "SV-K-PS-01": "play-slide.png",
}

BRAND_RED = np.array([227, 49, 46], dtype=np.uint8)


def isolate_product(bgr: np.ndarray) -> np.ndarray:
    h, w = bgr.shape[:2]
    mask = np.zeros((h, w), np.uint8)
    rect = (int(w * 0.04), int(h * 0.04), int(w * 0.92), int(h * 0.92))
    bgd = np.zeros((1, 65), np.float64)
    fgd = np.zeros((1, 65), np.float64)
    cv2.grabCut(bgr, mask, rect, bgd, fgd, 6, cv2.GC_INIT_WITH_RECT)

    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    luma = rgb.mean(axis=2)
    chroma = rgb.max(axis=2) - rgb.min(axis=2)
    border = np.zeros((h, w), dtype=bool)
    border[:6, :] = True
    border[-6:, :] = True
    border[:, :6] = True
    border[:, -6:] = True
    mask[border & (luma > 215) & (chroma < 28)] = cv2.GC_BGD
    cv2.grabCut(bgr, mask, None, bgd, fgd, 3, cv2.GC_EVAL)

    fg = np.where(
        (mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0
    ).astype(np.uint8)
    fg = cv2.morphologyEx(
        fg, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    )
    n, labels, stats, _ = cv2.connectedComponentsWithStats(fg, 8)
    if n <= 1:
        raise RuntimeError("GrabCut produced an empty mask")
    keep = (labels == (1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA])))).astype(
        np.uint8
    ) * 255
    keep = cv2.erode(keep, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    alpha = cv2.GaussianBlur(keep, (5, 5), 0)

    rgba = np.dstack([rgb, alpha])
    return decontaminate(rgba, rgb, border)


def decontaminate(rgba: np.ndarray, rgb: np.ndarray, border: np.ndarray) -> np.ndarray:
    bg = np.median(rgb[border], axis=0).astype(np.float32)
    out = rgba.astype(np.float32)
    a = out[:, :, 3] / 255.0
    edge = (a > 0.02) & (a < 0.92)
    if edge.any():
        recovered = (rgb[edge].astype(np.float32) - (1.0 - a[edge, None]) * bg) / np.clip(
            a[edge, None], 0.08, 1.0
        )
        out[edge, :3] = np.clip(recovered, 0, 255)
    out[:, :, 3] = np.where(a < 0.04, 0, out[:, :, 3])
    return out.astype(np.uint8)


def trim_and_pad(rgba: np.ndarray, aspect: tuple[int, int] = (4, 5)) -> np.ndarray:
    alpha = rgba[:, :, 3]
    ys, xs = np.where(alpha > 12)
    if len(xs) == 0:
        raise RuntimeError("No foreground to trim")
    pad = 28
    x0, x1 = max(0, xs.min() - pad), min(rgba.shape[1], xs.max() + pad)
    y0, y1 = max(0, ys.min() - pad), min(rgba.shape[0], ys.max() + pad)
    crop = rgba[y0:y1, x0:x1]
    ch, cw = crop.shape[:2]
    aw, ah = aspect
    target_h = 1500
    target_w = int(target_h * aw / ah)
    height_fill = 0.74
    max_width_fill = 0.90
    scale = min((target_h * height_fill) / ch, (target_w * max_width_fill) / cw)
    nw, nh = max(1, int(cw * scale)), max(1, int(ch * scale))
    resized = np.array(
        Image.fromarray(crop).resize((nw, nh), Image.Resampling.LANCZOS)
    )
    canvas = np.zeros((target_h, target_w, 4), dtype=np.uint8)
    y = (target_h - nh) // 2
    x = (target_w - nw) // 2
    canvas[y : y + nh, x : x + nw] = resized
    return canvas


def extract_logo(src: Path, dest: Path) -> None:
    im = Image.open(src).convert("RGBA")
    arr = np.array(im).astype(np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    chroma = r - np.maximum(g, b)
    # Solid red is opaque; gray is transparent; anti-aliased edges are partial.
    alpha = np.clip((chroma - 10.0) / 36.0, 0, 1)
    alpha = np.where(r < 90, 0, alpha)
    rgba = np.zeros_like(arr, dtype=np.uint8)
    rgba[:, :, 0] = BRAND_RED[0]
    rgba[:, :, 1] = BRAND_RED[1]
    rgba[:, :, 2] = BRAND_RED[2]
    rgba[:, :, 3] = (alpha * 255).astype(np.uint8)

    ys, xs = np.where(rgba[:, :, 3] > 18)
    pad = 10
    crop = rgba[
        max(0, ys.min() - pad) : ys.max() + pad + 1,
        max(0, xs.min() - pad) : xs.max() + pad + 1,
    ]
    # Upscale the tight crop so header/footer can render a larger mark crisply.
    hi = Image.fromarray(crop).resize(
        (crop.shape[1] * 3, crop.shape[0] * 3), Image.Resampling.LANCZOS
    )
    dest.parent.mkdir(parents=True, exist_ok=True)
    hi.save(dest, "PNG", optimize=True)
    print(f"logo {src.name} -> {dest} {hi.size}")


def main() -> None:
    SEED.mkdir(parents=True, exist_ok=True)
    for sku, filename in PACKSHOTS.items():
        src = ASSETS / filename
        if not src.exists():
            raise FileNotFoundError(src)
        bgr = cv2.imread(str(src))
        if bgr is None:
            raise RuntimeError(f"Could not read {src}")
        isolated = isolate_product(bgr)
        framed = trim_and_pad(isolated)
        dest = SEED / f"{sku}.png"
        Image.fromarray(framed).save(dest, "PNG", optimize=True)
        print(f"{sku} <- {filename} {framed.shape[1]}x{framed.shape[0]}")

    logo_src = ASSETS / "image-f456cdb2-b3e1-4fc7-be64-01a5147c7da0.png"
    if not logo_src.exists():
        logo_src = BRAND / "savera-logo.png"
    extract_logo(logo_src, BRAND / "savera-logo.png")


if __name__ == "__main__":
    main()

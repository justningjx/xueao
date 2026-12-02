#!/usr/bin/env python3
"""Regenerate the HarmonyOS shell icons from a simple vector description."""
import math
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent


def make_icon(path: Path, size: int) -> None:
    img = Image.new("RGBA", (size, size), (8, 9, 12, 255))
    d = ImageDraw.Draw(img)
    cx = cy = size // 2
    r = int(size * 0.30)
    for i in range(6):
        a = math.radians(i * 60)
        ex = cx + r * math.cos(a)
        ey = cy + r * math.sin(a)
        d.line([(cx, cy), (ex, ey)], fill=(238, 242, 248, 255), width=max(3, size // 64))
        for t in (0.55, 0.8):
            bx, by = cx + (ex - cx) * t, cy + (ey - cy) * t
            for sign in (-1, 1):
                b = a + sign * math.radians(38)
                length = r * 0.18
                d.line(
                    [(bx, by), (bx + length * math.cos(b), by + length * math.sin(b))],
                    fill=(238, 242, 248, 255),
                    width=max(2, size // 96),
                )
    d.ellipse(
        [cx - size // 48, cy - size // 48, cx + size // 48, cy + size // 48],
        fill=(238, 242, 248, 255),
    )
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path)
    print(f"wrote {path.relative_to(ROOT)} ({size}x{size})")


if __name__ == "__main__":
    make_icon(ROOT / "harmony/AppScope/resources/base/media/app_icon.png", 512)
    make_icon(ROOT / "harmony/entry/src/main/resources/base/media/icon.png", 216)

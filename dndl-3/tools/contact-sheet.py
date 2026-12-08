#!/usr/bin/env python3
"""Build the 8-page paper or terminal contact sheet used as visual evidence."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "screenshots"
PAGES = [
    ("01  ARCHIVE / INDEX", "index-paper.png"),
    ("02  PROJECT", "project-paper.png"),
    ("03  BROWSE", "browse-paper.png"),
    ("04  DESKTOP TOOL", "desktop-paper.png"),
    ("05  SETTINGS", "settings-paper.png"),
    ("06  LAB", "lab-paper.png"),
    ("07  DOUJIN", "doujin-paper.png"),
    ("08  COMPONENTS", "components-paper.png"),
]
SCALE = 0.5
OUTER, GAP = 4, 4
TILE_W, TILE_H = 1440 * SCALE, 900 * SCALE
COLS = 2
ROWS = 4

def font(size):
    for name in ("msyh.ttc", "segoeui.ttf"):
        path = Path("C:/Windows/Fonts") / name
        if path.exists():
            return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()

def main():
    theme = sys.argv[1] if len(sys.argv) > 1 else "paper"
    labels = [label for label, _ in PAGES]
    files = [name.replace("-paper.png", f"-{theme}.png") for _, name in PAGES]
    tiles = []
    for label, filename in zip(labels, files):
        img = Image.open(SHOTS / filename).convert("RGB").resize(
            (int(TILE_W), int(TILE_H)), Image.LANCZOS
        )
        draw = ImageDraw.Draw(img)
        f = font(13)
        pad = 7
        box = draw.textbbox((0, 0), label, font=f)
        draw.rectangle((0, 0, box[2] + pad * 2, 20), fill=(18, 20, 15))
        draw.text((pad, 3), label, font=f, fill=(245, 245, 239))
        tiles.append(img)

    width = OUTER * 2 + int(TILE_W) * COLS + GAP * (COLS - 1)
    height = OUTER * 2 + int(TILE_H) * ROWS + GAP * (ROWS - 1)
    sheet_bg = (236, 236, 230) if theme == "paper" else (15, 17, 13)
    frame = (95, 98, 89) if theme == "paper" else (58, 61, 54)
    sheet = Image.new("RGB", (width, height), sheet_bg)
    for i, tile in enumerate(tiles):
        x = OUTER + (i % COLS) * (int(TILE_W) + GAP)
        y = OUTER + (i // COLS) * (int(TILE_H) + GAP)
        sheet.paste(tile, (x, y))
    draw = ImageDraw.Draw(sheet)
    draw.rectangle((0, 0, width - 1, height - 1), outline=frame, width=1)
    target = SHOTS / f"contact-{theme}.png"
    sheet.save(target, optimize=True)
    print(f"{target}  {width}x{height}  {target.stat().st_size / 1024:.0f} KB")

if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Build contact sheets for region extraction batches.
Usage: p18-sheets.py <batch-json> <out-dir>
Batch json: {"batch": N, "items": [{"idx":..,"webpPath":..}, ...]}
Sheets: 20 photos (5 cols x 4 rows), each cell 480x380 with idx label bar.
"""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw

batch = json.loads(Path(sys.argv[1]).read_text())
outdir = Path(sys.argv[2]); outdir.mkdir(parents=True, exist_ok=True)
items = batch['items']
CELL_W, CELL_H, LABEL_H = 480, 340, 34
COLS, ROWS = 5, 4
PER = COLS * ROWS
for s in range(0, len(items), PER):
    chunk = items[s:s + PER]
    sheet = Image.new('RGB', (COLS * CELL_W, ROWS * (CELL_H + LABEL_H)), (24, 24, 24))
    d = ImageDraw.Draw(sheet)
    for i, it in enumerate(chunk):
        cx, cy = (i % COLS) * CELL_W, (i // COLS) * (CELL_H + LABEL_H)
        try:
            img = Image.open(it['webpPath']).convert('RGB')
            img.thumbnail((CELL_W, CELL_H), Image.LANCZOS)
            sheet.paste(img, (cx + (CELL_W - img.width) // 2, cy + LABEL_H + (CELL_H - img.height) // 2))
        except Exception as e:
            d.text((cx + 8, cy + LABEL_H + 8), f'ERR {e}', fill=(255, 80, 80))
        d.rectangle([cx, cy, cx + CELL_W, cy + LABEL_H], fill=(10, 60, 80))
        d.text((cx + 10, cy + 8), f"idx {it['idx']}", fill=(255, 255, 120))
    p = outdir / f"sheet-{s // PER:02d}.jpg"
    sheet.save(p, quality=82)
    print(p, len(chunk))
print('done', batch['batch'])

#!/usr/bin/env python3
"""Bangun PDF portofolio CV. Talenta Daya Kreasi dari data website final.

Sumber data: src/data/projects.ts (SECTORS + CASE_STUDIES) dan foto WebP
data URI di src/data/photos/<key>.ts. Foto selalu ditampilkan utuh
(contain di atas latar blur foto yang sama), tidak pernah dipotong.

Keluaran:
  - ~/workspace/proactivity/portofolio-wa-2026-12-15/portofolio-talenta-neon-box-v2.pdf
  - src/data/portofolio-pdf.ts  (chunk malas: base64 PDF + ukuran byte)
  - scripts/portofolio-data.json (dump data hasil parse, untuk audit)

Cara menjalankan ulang (dari root repo website):
  pip install reportlab pillow   # sekali saja
  python3 scripts/build-portofolio-pdf.py

Skrip mem-parse projects.ts dengan regex yang ketat dan gagal keras bila
jumlah kasus/sektor/foto tidak cocok, jadi perubahan format data akan
ketahuan, bukan diam-diam menghasilkan PDF yang salah.
"""
import base64
import hashlib
import io
import json
import math
import os
import re
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageOps
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, white
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfgen import canvas

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOME = os.path.expanduser("~")
PROJECTS_TS = os.path.join(ROOT, "src/data/projects.ts")
PHOTOS_DIR = os.path.join(ROOT, "src/data/photos")
LOGO = os.path.join(HOME, "workspace/user/media_library/image/tdk_logo_kompres.png")
PDF_OUT = os.path.join(HOME, "workspace/proactivity/portofolio-wa-2026-12-15/portofolio-talenta-neon-box-v2.pdf")
TS_OUT = os.path.join(ROOT, "src/data/portofolio-pdf.ts")
JSON_OUT = os.path.join(ROOT, "scripts/portofolio-data.json")
SIZE_BUDGET = 2_500_000

TEAL = HexColor("#1A4C59")
TEAL_D = HexColor("#10303A")
COPPER = HexColor("#C18652")
TAN = HexColor("#E9C5A2")
CREAM = HexColor("#FFEED9")
INK = HexColor("#14313A")
GREY = HexColor("#5C6E74")
CARD = white

PW, PH = A4
MARGIN = 40
CW = PW - 2 * MARGIN
TOP = PH - 58          # batas atas konten (di bawah strip header)
BOTTOM = 46            # batas bawah konten (di atas footer)

F_B = "Helvetica-Bold"
F_R = "Helvetica"


def clean(s: str) -> str:
    """Bersihkan teks untuk font WinAnsi: tanpa em dash, tanpa karakter aneh."""
    s = (s.replace("\u2014", "-").replace("\u2013", "-")
           .replace("\u2018", "'").replace("\u2019", "'")
           .replace("\u201c", '"').replace("\u201d", '"')
           .replace("\u2026", "..."))
    s = "".join(ch if ord(ch) < 256 else "" for ch in s)
    assert "\u2014" not in s
    return s.strip()


def field(block: str, name: str) -> str:
    m = re.search(rf"{name}: '((?:[^'\\]|\\.)*)'", block)
    return m.group(1).replace("\\'", "'") if m else ""


def parse_data():
    text = open(PROJECTS_TS, encoding="utf-8").read()
    sectors = [{"id": i, "label": clean(l), "blurb": clean(b)}
               for i, l, b in re.findall(r"\{ id: '([^']+)', label: '([^']+)', blurb: '([^']+)' \}", text)]
    section = text.split("export const CASE_STUDIES", 1)[1]
    blocks = re.split(r"\n  \{\n    title:", section)[1:]
    cases = []
    for b in blocks:
        if "collage:" in b:
            keys = re.findall(r"key: '([^']+)'", b)
            collage = True
        else:
            m = re.search(r"photoKey: '([^']+)'", b)
            keys = [m.group(1)] if m else []
            collage = False
        cases.append({
            "client": clean(field(b, "client")),
            "sector": field(b, "sector"),
            "region": clean(field(b, "region")),
            "type": clean(field(b, "type")),
            "desc": clean(field(b, "desc")),
            "photos": keys,
            "collage": collage and len(keys) >= 2,
        })
    assert len(sectors) == 10, f"sektor: {len(sectors)}"
    assert len(cases) == 40, f"kasus: {len(cases)}"
    for c in cases:
        assert c["client"] and c["photos"], c
        assert c["sector"] in {s["id"] for s in sectors}, c
        for k in c["photos"]:
            assert os.path.exists(os.path.join(PHOTOS_DIR, k + ".ts")), k
    return sectors, cases


_photo_cache = {}


def load_photo(key: str) -> Image.Image:
    if key not in _photo_cache:
        raw = open(os.path.join(PHOTOS_DIR, key + ".ts"), encoding="utf-8").read()
        b64 = re.search(r"base64,([A-Za-z0-9+/=]+)'", raw).group(1)
        im = Image.open(io.BytesIO(base64.b64decode(b64)))
        _photo_cache[key] = ImageOps.exif_transpose(im).convert("RGB")
    return _photo_cache[key]


def blur_fill_jpeg(im: Image.Image, bw: int, bh: int, quality: int) -> io.BytesIO:
    """Foto utuh (contain) di tengah latar blur foto yang sama. Tanpa potong subjek."""
    bg = ImageOps.fit(im, (bw, bh), Image.LANCZOS).filter(ImageFilter.GaussianBlur(max(8, bw // 40)))
    bg = Image.blend(bg, Image.new("RGB", (bw, bh), (16, 48, 58)), 0.45)
    fg = ImageOps.contain(im, (bw, bh), Image.LANCZOS)
    x0, y0 = (bw - fg.width) // 2, (bh - fg.height) // 2
    bg.paste(fg, (x0, y0))
    d = ImageDraw.Draw(bg)
    d.rectangle([x0, y0, x0 + fg.width - 1, y0 + fg.height - 1], outline=(193, 134, 82), width=max(2, bw // 300))
    buf = io.BytesIO()
    bg.save(buf, "JPEG", quality=quality, optimize=True)
    buf.seek(0)
    return buf


def wrap(text: str, font: str, size: float, maxw: float):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if pdfmetrics.stringWidth(t, font, size) <= maxw:
            cur = t
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def short_desc(desc: str, cap: int = 320) -> str:
    parts = desc.split(". ")
    out = ""
    for p in parts:
        cand = (out + ". " + p).strip(". ") if out else p
        if len(cand) > cap and out:
            break
        out = cand
        if len(out) >= 150:
            break
    if len(out) > cap:
        out = out[:cap].rsplit(" ", 1)[0]
    return out.rstrip(".") + "."


class NumberedCanvas(canvas.Canvas):
    def __init__(self, *a, **kw):
        super().__init__(*a, **kw)
        self._saved = []

    def showPage(self):
        self._saved.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        total = len(self._saved)
        for state in self._saved:
            self.__dict__.update(state)
            self.draw_footer(total)
            super().showPage()
        super().save()

    def draw_footer(self, total):
        page = self._pageNumber
        dark = getattr(self, "_dark_footer", False)
        self.setFont(F_R, 7.5)
        self.setFillColor(TAN if dark else GREY)
        self.drawString(MARGIN, 26, "WhatsApp 0818-767-999  ·  talentaneonboxserang.vercel.app")
        t = f"{page} / {total}"
        self.drawRightString(PW - MARGIN, 26, t)


def header_strip(c):
    c.setFillColor(TEAL)
    c.rect(0, PH - 34, PW, 34, stroke=0, fill=1)
    c.setFillColor(COPPER)
    c.rect(0, PH - 37, PW, 3, stroke=0, fill=1)
    c.setFillColor(white)
    c.setFont(F_B, 8.5)
    c.drawString(MARGIN, PH - 22, "CV. TALENTA DAYA KREASI")
    c.setFont(F_R, 8.5)
    c.setFillColor(TAN)
    c.drawRightString(PW - MARGIN, PH - 22, "Portofolio pengerjaan")


def photo_box(c, key, x, y_top, w, h, scale, quality):
    """Gambar foto utuh dalam kotak w x h (pt); y_top = tepi atas."""
    from reportlab.lib.utils import ImageReader
    buf = blur_fill_jpeg(load_photo(key), int(w * scale), int(h * scale), quality)
    c.drawImage(ImageReader(buf), x, y_top - h, w, h)
    c.setStrokeColor(COPPER)
    c.setLineWidth(0.8)
    c.rect(x, y_top - h, w, h, stroke=1, fill=0)


def case_header(case):
    meta = case["type"] + (f"  ·  {case['region']}" if case["region"] else "")
    meta_lines = wrap(meta, F_B, 8.2, CW)
    desc_lines = wrap(short_desc(case["desc"]), F_R, 9, CW)
    h = 16 + len(meta_lines) * 10.5 + 3 + len(desc_lines) * 12.5 + 8
    if case["collage"]:
        h += 20
    return h, meta_lines, desc_lines


def case_geo(case):
    photos = case["photos"]
    if case["collage"]:
        cols = 3 if len(photos) >= 5 else 2
        cell_w = (CW - (cols - 1) * 8) / cols
        return ("grid", cols, cell_w, cell_w * 0.60)
    im = load_photo(photos[0])
    cap = 185 if im.height > im.width else 205
    return ("single", min(cap, max(135, CW * im.height / im.width)))


def draw_label_chip(c, y):
    label = "Beberapa hasil pengerjaan kami"
    lw = pdfmetrics.stringWidth(label, F_B, 7.5) + 18
    c.setFillColor(COPPER)
    c.roundRect(MARGIN, y - 15, lw, 15, 7.5, stroke=0, fill=1)
    c.setFillColor(white)
    c.setFont(F_B, 7.5)
    c.drawString(MARGIN + 9, y - 10.5, label)
    return y - 20


def draw_case(c, case, y, new_page, scale, quality):
    """Gambar satu kasus; baris kolase boleh lanjut ke halaman berikut."""
    hh, meta_lines, desc_lines = case_header(case)
    geo = case_geo(case)
    first_chunk = geo[3] if geo[0] == "grid" else geo[1]
    if y - hh - first_chunk < BOTTOM:
        c.showPage()
        y = new_page()
    c.setFillColor(INK)
    c.setFont(F_B, 13)
    c.drawString(MARGIN, y - 13, case["client"])
    y -= 16
    c.setFillColor(COPPER)
    c.setFont(F_B, 8.2)
    for ln in meta_lines:
        y -= 10.5
        c.drawString(MARGIN, y, ln)
    y -= 3
    c.setFillColor(INK)
    c.setFont(F_R, 9)
    for ln in desc_lines:
        y -= 12.5
        c.drawString(MARGIN, y, ln)
    y -= 8
    if geo[0] == "grid":
        _, cols, cell_w, cell_h = geo
        y = draw_label_chip(c, y)
        rows = [case["photos"][i:i + cols] for i in range(0, len(case["photos"]), cols)]
        for r, row in enumerate(rows):
            if r > 0:
                if y - cell_h < BOTTOM:
                    c.showPage()
                    y = new_page()
                    c.setFillColor(INK)
                    c.setFont(F_B, 10.5)
                    c.drawString(MARGIN, y - 11, case["client"] + " (lanjutan)")
                    y -= 16
                    y = draw_label_chip(c, y)
                else:
                    y -= 8
            for i, key in enumerate(row):
                photo_box(c, key, MARGIN + i * (cell_w + 8), y, cell_w, cell_h, scale, quality)
            y -= cell_h
    else:
        photo_box(c, case["photos"][0], MARGIN, y, CW, geo[1], scale, quality)
        y -= geo[1]
    y -= 10
    c.setStrokeColor(TAN)
    c.setLineWidth(0.7)
    c.line(MARGIN, y + 4, PW - MARGIN, y + 4)
    return y


def draw_cover(c, scale, quality):
    c._dark_footer = True
    c.setFillColor(TEAL)
    c.rect(0, 0, PW, PH, stroke=0, fill=1)
    c.setFillColor(COPPER)
    c.rect(0, PH - 7, PW, 7, stroke=0, fill=1)
    # logo
    from reportlab.lib.utils import ImageReader
    logo = Image.open(LOGO).convert("RGBA")
    bbox = logo.getbbox()
    if bbox:
        logo = logo.crop(bbox)
    lw = 210
    lh = logo.height * lw / logo.width
    flat = Image.new("RGB", logo.size, (26, 76, 89))
    flat.paste(logo, (0, 0), logo)
    buf = io.BytesIO()
    flat.save(buf, "PNG")
    buf.seek(0)
    y = PH - 46
    c.drawImage(ImageReader(buf), (PW - lw) / 2, y - lh, lw, lh)
    y -= lh + 22
    c.setFillColor(TAN)
    c.setFont(F_B, 10.5)
    t = "CV. TALENTA DAYA KREASI"
    c.drawCentredString(PW / 2, y, t)
    y -= 44
    c.setFillColor(white)
    c.setFont(F_B, 38)
    for line in ["Sebagian", "Pengerjaan Kami"]:
        c.drawCentredString(PW / 2, y, line)
        y -= 42
    c.setFillColor(TAN)
    c.setFont(F_R, 11.5)
    c.drawCentredString(PW / 2, y + 6, "Portofolio proyek neon box, huruf timbul, dan reklame")
    y -= 16
    c.setFont(F_R, 10)
    c.drawCentredString(PW / 2, y, "Neon Box  ·  Huruf Timbul  ·  Reklame  ·  Branding Toko")
    y -= 20
    # hero
    hh = 232
    photo_box(c, "sagara-lugina", MARGIN, y, CW, hh, scale, quality)
    c.setFillColor(TEAL_D)
    cap = "Sagara Lugina Function Hall, huruf timbul stainless backlit"
    cw_ = pdfmetrics.stringWidth(cap, F_B, 8.5) + 18
    c.roundRect(MARGIN + 10, y - hh + 10, cw_, 17, 8, stroke=0, fill=1)
    c.setFillColor(white)
    c.setFont(F_B, 8.5)
    c.drawString(MARGIN + 19, y - hh + 15.5, cap)
    y -= hh + 20
    stats = [("Sejak 2008", "berpengalaman"), ("1.000+ klien", "UMKM s.d. brand besar"),
             ("4,8 di Google", "rating ulasan pelanggan")]
    sw = (CW - 16) / 3
    for i, (a, b) in enumerate(stats):
        x = MARGIN + i * (sw + 8)
        c.setFillColor(TEAL_D)
        c.roundRect(x, y - 46, sw, 46, 8, stroke=0, fill=1)
        c.setFillColor(white)
        c.setFont(F_B, 12.5)
        c.drawString(x + 10, y - 20, a)
        c.setFillColor(TAN)
        c.setFont(F_R, 7.8)
        c.drawString(x + 10, y - 34, b)
    y -= 46 + 18
    c.setFillColor(COPPER)
    c.roundRect(MARGIN, y - 38, CW, 38, 19, stroke=0, fill=1)
    c.setFillColor(white)
    c.setFont(F_B, 12.5)
    c.drawCentredString(PW / 2, y - 24, "Konsultasi & penawaran: WhatsApp 0818-767-999")
    y -= 38 + 22
    c.setFillColor(TAN)
    c.setFont(F_R, 10)
    c.drawCentredString(PW / 2, y, "Serang, Banten  ·  Melayani Banten, DKI Jakarta & Jawa Barat")
    y -= 17
    c.drawCentredString(PW / 2, y, "talentaneonboxserang.vercel.app")
    y -= 30
    c.setFont(F_R, 8.2)
    note = "Foto-foto dalam dokumen ini adalah dokumentasi pengerjaan asli CV. Talenta Daya Kreasi dan menampilkan sebagian pengerjaan kami, bukan seluruhnya."
    for ln in wrap(note, F_R, 8.2, CW - 30):
        c.drawCentredString(PW / 2, y, ln)
        y -= 11
    c.showPage()
    c._dark_footer = False


def sector_band(c, sector, y_top):
    c.setFillColor(TEAL)
    c.roundRect(MARGIN, y_top - 62, CW, 62, 8, stroke=0, fill=1)
    c.setFillColor(TAN)
    c.setFont(F_B, 8)
    c.drawString(MARGIN + 14, y_top - 18, "BIDANG USAHA")
    c.setFillColor(white)
    c.setFont(F_B, 19)
    c.drawString(MARGIN + 14, y_top - 40, sector["label"])
    c.setFillColor(TAN)
    c.setFont(F_R, 9)
    c.drawString(MARGIN + 14, y_top - 54, sector["blurb"])
    return y_top - 62 - 14


def draw_closing(c, sectors):
    c.setFillColor(CREAM)
    c.rect(0, 0, PW, PH, stroke=0, fill=1)
    header_strip(c)
    y = TOP - 6
    c.setFillColor(INK)
    c.setFont(F_B, 21)
    for ln in wrap("Butuh tanda yang terlihat dan diingat pelanggan?", F_B, 21, CW):
        c.drawString(MARGIN, y, ln)
        y -= 26
    y -= 8
    c.setFont(F_B, 13)
    c.drawString(MARGIN, y, "Layanan kami")
    y -= 20
    c.setFont(F_R, 10)
    for s in ["Neon box kotak, bulat, custom, dan akrilik",
              "Huruf timbul stainless, LED, akrilik, dan galvanis",
              "Totem dan papan nama, termasuk papan nama praktik",
              "Branding toko, reklame, dan standing sign"]:
        c.setFillColor(COPPER)
        c.circle(MARGIN + 4, y + 3, 3, stroke=0, fill=1)
        c.setFillColor(INK)
        c.drawString(MARGIN + 14, y, s)
        y -= 17
    y -= 10
    c.setFont(F_B, 13)
    c.drawString(MARGIN, y, "Kenapa Talenta")
    y -= 20
    c.setFont(F_R, 10)
    for s in ["Murah dan berkualitas, penawaran terbaik untuk kebutuhan Anda",
              "Pengerjaan dan pemasangan oleh tim sendiri",
              "Dipercaya 1.000+ klien, dari UMKM hingga brand dan instansi besar",
              "Melayani seluruh Banten, DKI Jakarta, dan Jawa Barat"]:
        c.setFillColor(COPPER)
        c.circle(MARGIN + 4, y + 3, 3, stroke=0, fill=1)
        c.setFillColor(INK)
        for ln in wrap(s, F_R, 10, CW - 20):
            c.drawString(MARGIN + 14, y, ln)
            y -= 14
        y -= 3
    y -= 12
    box_h = 196
    c.setFillColor(TEAL)
    c.roundRect(MARGIN, y - box_h, CW, box_h, 10, stroke=0, fill=1)
    cy = y - 30
    c.setFillColor(white)
    c.setFont(F_B, 13)
    c.drawString(MARGIN + 16, cy, "Konsultasi & penawaran harga")
    cy -= 30
    c.setFillColor(TAN)
    c.setFont(F_B, 19)
    c.drawString(MARGIN + 16, cy, "WhatsApp 0818-767-999")
    cy -= 24
    c.setFillColor(white)
    c.setFont(F_R, 9.5)
    for ln in ["Detail harga disesuaikan kebutuhan Anda, silakan tanya langsung via WhatsApp.",
               "Website: talentaneonboxserang.vercel.app",
               "Instagram: @neonboxserangbanten",
               "Jalan Trip Jamaksari Gang Merpati No. 25, Sumurpecung, Serang, Banten 42118",
               "Senin-Sabtu 08.00-17.00 WIB · Minggu tutup / janji temu"]:
        for wl in wrap(ln, F_R, 9.5, CW - 32):
            c.drawString(MARGIN + 16, cy, wl)
            cy -= 14
        cy -= 3
    y -= box_h + 26
    c.setFillColor(INK)
    c.setFont(F_B, 12)
    c.drawString(MARGIN, y, "Bidang yang pernah kami kerjakan")
    y -= 22
    cx = MARGIN
    c.setFont(F_B, 8.5)
    for s in sectors:
        t = s["label"]
        w = pdfmetrics.stringWidth(t, F_B, 8.5) + 20
        if cx + w > PW - MARGIN:
            cx = MARGIN
            y -= 26
        c.setFillColor(TEAL)
        c.roundRect(cx, y - 16, w, 19, 9.5, stroke=0, fill=1)
        c.setFillColor(white)
        c.drawString(cx + 10, y - 9.5, t)
        cx += w + 7
    y -= 44
    c.setFillColor(GREY)
    c.setFont(F_R, 8.2)
    note = "Foto-foto di dokumen ini adalah dokumentasi pengerjaan asli CV. Talenta Daya Kreasi. Dokumen ini menampilkan sebagian pengerjaan kami; kolase berlabel \"Beberapa hasil pengerjaan kami\" menampilkan beberapa hasil pengerjaan satu brand, bukan seluruhnya. Foto ditampilkan utuh tanpa potong agar subjek signage terlihat lengkap."
    for ln in wrap(note, F_R, 8.2, CW):
        c.drawString(MARGIN, y, ln)
        y -= 11
    c.showPage()


def build_pdf(sectors, cases, scale, quality):
    buf = io.BytesIO()
    c = NumberedCanvas(buf, pagesize=A4)
    c.setTitle("Portofolio CV. Talenta Daya Kreasi - Talenta Neon Box")
    c.setAuthor("CV. Talenta Daya Kreasi")
    draw_cover(c, scale, quality)
    # halaman konten
    def new_page():
        c.setFillColor(CREAM)
        c.rect(0, 0, PW, PH, stroke=0, fill=1)
        header_strip(c)
        return TOP - 8
    y = new_page()
    c.setFillColor(INK)
    c.setFont(F_B, 14)
    c.drawString(MARGIN, y, "Tentang dokumen ini")
    y -= 18
    c.setFont(F_R, 9.5)
    intro = ("Dokumen ini menampilkan sebagian pengerjaan CV. Talenta Daya Kreasi (Talenta Neon Box), "
             "vendor neon box, huruf timbul, dan reklame dari Serang sejak 2008. Setiap kasus di bawah "
             "menampilkan foto dokumentasi pengerjaan aslinya, ditampilkan utuh tanpa potong. Untuk brand "
             "dengan lebih dari satu pengerjaan, foto ditampilkan sebagai kolase berlabel "
             "\"Beberapa hasil pengerjaan kami\" karena pengerjaan sebenarnya bisa lebih banyak dari yang tampil.")
    for ln in wrap(intro, F_R, 9.5, CW):
        c.drawString(MARGIN, y, ln)
        y -= 13.5
    y -= 12
    grouped = {s["id"]: [cs for cs in cases if cs["sector"] == s["id"]] for s in sectors}
    for s in sectors:
        items = grouped[s["id"]]
        if not items:
            continue
        hh0, *_ = case_header(items[0])
        g0 = case_geo(items[0])
        first_chunk = g0[3] if g0[0] == "grid" else g0[1]
        if y - 76 - hh0 - first_chunk < BOTTOM:
            c.showPage()
            y = new_page()
        y = sector_band(c, s, y)
        for case in items:
            y = draw_case(c, case, y, new_page, scale, quality) - 12
    c.showPage()
    draw_closing(c, sectors)
    c.save()
    return buf.getvalue()


def main():
    sectors, cases = parse_data()
    data = None
    for scale, quality in [(1.85, 72), (1.7, 70), (1.6, 66), (1.45, 60)]:
        data = build_pdf(sectors, cases, scale, quality)
        print(f"scale={scale} q={quality} -> {len(data)} bytes", file=sys.stderr)
        if len(data) <= SIZE_BUDGET:
            break
    os.makedirs(os.path.dirname(PDF_OUT), exist_ok=True)
    open(PDF_OUT, "wb").write(data)
    sha = hashlib.sha256(data).hexdigest()
    b64 = base64.b64encode(data).decode()
    chunks = [b64[i:i + 120] for i in range(0, len(b64), 120)]
    # Array datar + join: ekspresi "+" berantai ribuan segmen membuat parser
    # TS Node kehabisan stack; array literal aman untuk parser dan bundler.
    body = "[\n  " + ",\n  ".join(json.dumps(ch) for ch in chunks) + ",\n].join(\"\")"
    ts = (
        "// PDF portofolio CV. Talenta Daya Kreasi (dibangkitkan otomatis, jangan edit manual).\n"
        "// Sumber data: src/data/projects.ts (Putaran 17). Bangkitkan ulang dengan:\n"
        "//   python3 scripts/build-portofolio-pdf.py\n"
        f"// Ukuran PDF: {len(data)} byte. SHA-256: {sha}\n"
        "export const PORTOFOLIO_PDF_B64 =\n  " + body + ";\n"
        f"export const PORTOFOLIO_PDF_BYTES = {len(data)};\n"
        f"export const PORTOFOLIO_PDF_SHA256 = \"{sha}\";\n"
    )
    open(TS_OUT, "w", encoding="utf-8").write(ts)
    json.dump({"sectors": sectors, "cases": cases}, open(JSON_OUT, "w", encoding="utf-8"),
              ensure_ascii=False, indent=1)
    print(json.dumps({"pdf": PDF_OUT, "pdf_bytes": len(data), "sha256": sha,
                      "ts": TS_OUT, "ts_bytes": os.path.getsize(TS_OUT),
                      "cases": len(cases),
                      "photos": sum(len(c_["photos"]) for c_ in cases)}))


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Buat semua ikon PWA di folder icons/.

Tanpa argumen : ikon sementara (huruf "S" di latar biru).
Dengan logo   : python3 tools/make-icons.py logo.png
                (PNG persegi, sebaiknya >= 512 px, boleh transparan)

Berkas yang dihasilkan (sesuai manifest.webmanifest, sw.js, dan index.html):
  icons/icon-180.png            apple-touch-icon (latar penuh, tanpa transparansi)
  icons/icon-192.png            ikon "any" (sudut membulat)
  icons/icon-512.png            ikon "any" (sudut membulat)
  icons/icon-maskable-512.png   ikon "maskable" (latar penuh, isi dalam zona aman)
Membutuhkan: pip install pillow
"""
import pathlib
import sys

from PIL import Image, ImageDraw, ImageFont

BIRU = (99, 102, 241)    # Primary DESIGN.md (#6366F1)
PUTIH = (250, 250, 250)  # Background DESIGN.md (#FAFAFA); tanpa putih murni
OUT = pathlib.Path(__file__).resolve().parent.parent / "icons"
FONTS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/Library/Fonts/Arial Bold.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
]


def font(px):
    for f in FONTS:
        try:
            return ImageFont.truetype(f, px)
        except OSError:
            pass
    return ImageFont.load_default(px)


def gambar(size, isi, membulat, logo):
    """Kanvas dirender 4x lalu diperkecil agar tepi halus."""
    s = size * 4
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if membulat:
        d.rounded_rectangle((0, 0, s - 1, s - 1), radius=int(s * 0.22), fill=BIRU + (255,))
    else:
        d.rectangle((0, 0, s, s), fill=BIRU + (255,))
    area = int(s * isi)
    if logo is not None:
        lg = logo.copy()
        lg.thumbnail((area, area), Image.LANCZOS)
        img.alpha_composite(lg, ((s - lg.width) // 2, (s - lg.height) // 2))
    else:
        f = font(int(area * 1.15))
        l, t, r, b = d.textbbox((0, 0), "S", font=f)
        d.text(((s - (l + r)) / 2, (s - (t + b)) / 2), "S", font=f, fill=PUTIH)
    return img.resize((size, size), Image.LANCZOS)


def main():
    logo = None
    if len(sys.argv) > 1:
        logo = Image.open(sys.argv[1]).convert("RGBA")
    OUT.mkdir(exist_ok=True)
    # (nama, ukuran, porsi isi, sudut membulat, opak penuh)
    daftar = [
        ("icon-180.png", 180, 0.62, False, True),
        ("icon-192.png", 192, 0.62, True, False),
        ("icon-512.png", 512, 0.62, True, False),
        ("icon-maskable-512.png", 512, 0.52, False, True),  # zona aman maskable = lingkaran 80%
    ]
    for nama, ukuran, isi, bulat, opak in daftar:
        im = gambar(ukuran, isi, bulat, logo)
        if opak:
            im = im.convert("RGB")
        im.save(OUT / nama, optimize=True)
        print("dibuat:", (OUT / nama).relative_to(OUT.parent))


if __name__ == "__main__":
    main()

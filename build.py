#!/usr/bin/env python3
"""Ubah Index.html (versi Apps Script) menjadi index.html siap GitHub Pages / PWA.
Pemakaian:  python3 build.py Index.html      -> menghasilkan index.html di folder ini."""
import sys, pathlib

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "Index.html")
if not src.exists():
    sys.exit("File %s tidak ditemukan. Taruh Index.html di folder ini lalu jalankan lagi." % src)
html = src.read_text(encoding="utf-8")
if "api-shim.js" in html:
    sys.exit("File ini sudah diproses sebelumnya.")
if "</title>" not in html or "</body>" not in html:
    sys.exit("Struktur HTML tidak dikenali (tidak ada </title> atau </body>).")

HEAD = """
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0b4f3c">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="SIRSA">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="icon" type="image/png" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<script src="config.js"></script>
<script src="api-shim.js"></script>
"""
SW = ('<script>if("serviceWorker" in navigator){addEventListener("load",function(){'
      'navigator.serviceWorker.register("sw.js").catch(function(){})})}</script>\n')

html = html.replace('<base target="_top">', "")
html = html.replace("</title>", "</title>" + HEAD, 1)
i = html.rfind("</body>")
html = html[:i] + SW + html[i:]
pathlib.Path("index.html").write_text(html, encoding="utf-8")
print("Selesai: index.html dibuat (%d KB)." % (len(html) // 1024))

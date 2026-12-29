"""Arma el folleto en PDF (para mandar por mensaje) con los mismos datos y dibujos de la página."""
import re
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

from construir import leer, letras, raiz

app = leer("app.js")
trazos = app[app.index("const TRAZOS"):app.index("const AUTO")]
html = leer("folleto.html")
for marca, texto in {"/*FUENTES*/": letras, "/*DATOS*/": leer("datos.js"), "/*ESCENA*/": leer("escena.js"), "/*TRAZOS*/": trazos}.items():
    html = html.replace(marca, texto)

with tempfile.TemporaryDirectory() as t:
    archivo = Path(t) / "folleto.html"
    archivo.write_text(html, encoding="utf-8")
    with sync_playwright() as p:
        nav = p.chromium.launch(channel="chrome")
        pag = nav.new_page(viewport={"width": 408, "height": 726})
        pag.goto(archivo.as_uri())
        pag.evaluate("document.fonts.ready")
        sobra = pag.evaluate("[...document.querySelectorAll('.cuerpo')].map(c=>c.scrollHeight-c.clientHeight)")
        assert max(sobra) <= 0, f"hay texto que no cabe: {sobra}"
        pag.pdf(path=str(raiz / "Paseo Año Nuevo.pdf"), prefer_css_page_size=True, print_background=True)
        nav.close()
print("Paseo Año Nuevo.pdf listo")

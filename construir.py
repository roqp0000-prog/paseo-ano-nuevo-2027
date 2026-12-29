"""Une los archivos de fuente/ en una sola página que funciona sin internet: index.html"""
import base64
from pathlib import Path

raiz = Path(__file__).resolve().parent
f = raiz / "fuente"


def fuente(nombre, archivo):
    datos = base64.b64encode((f / "letras" / archivo).read_bytes()).decode()
    return (f'@font-face{{font-family:"{nombre}";font-weight:200 900;font-display:swap;'
            f'src:url(data:font/woff2;base64,{datos}) format("woff2")}}')


letras = "\n".join([fuente("National Park", "national-park.woff2"), fuente("Source Sans 3", "source-sans-3.woff2")])
leer = lambda n: (f / n).read_text(encoding="utf-8")

if __name__ == "__main__":
    pagina = leer("pagina.html")
    for marca, texto in {
        "/*FUENTES*/": letras, "/*ESTILO*/": leer("estilo.css"), "/*DATOS*/": leer("datos.js"),
        "/*MAPA*/": leer("mapa-base.js"), "/*ESCENA*/": leer("escena.js"), "/*APP*/": leer("app.js"),
    }.items():
        assert pagina.count(marca) == 1, marca
        pagina = pagina.replace(marca, texto)

    (raiz / "index.html").write_text(pagina, encoding="utf-8")
    print("index.html", round(len(pagina.encode()) / 1024), "KB")

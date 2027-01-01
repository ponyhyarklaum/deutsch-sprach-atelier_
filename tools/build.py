#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Compila Deutsch · Atelier en un sitio web y en un paquete SCORM 1.2.

Uso:
    python tools/build.py                  # genera dist/
    python tools/build.py --check          # además valida el manifiesto, la sintaxis JS y los contenidos (requiere Node)
    python tools/build.py --scorm-audio    # incluye la narración en el SCORM (pesa unos 45 MB más)

Salidas:
    dist/web/                         sitio completo: index.html ligero + css/ y js/ en un archivo cada uno
                                      (con huella en el nombre: se guardan en caché) + media/ + biblioteca/
    dist/deutsch-atelier-web.zip      lo mismo, comprimido para subirlo a un alojamiento
    dist/deutsch-atelier.html         la aplicación en un solo archivo (sin narración: usa la voz del dispositivo)
    dist/deutsch-atelier-scorm12.zip  paquete para Moodle

Solo usa la biblioteca estándar de Python 3.8+.
"""
import os, base64, hashlib, mimetypes, re, sys, zipfile, shutil, subprocess
from pathlib import Path
from xml.dom import minidom

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
HTML_OUT = DIST / "deutsch-atelier.html"
SCORM_DIR = DIST / "scorm"
SCORM_ZIP = DIST / "deutsch-atelier-scorm12.zip"
WEB_DIR = DIST / "web"
WEB_ZIP = DIST / "deutsch-atelier-web.zip"
MIME = {".woff2": "font/woff2", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".webp": "image/webp"}

def data_uri(path: Path) -> str:
    mt = MIME.get(path.suffix) or mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return "data:%s;base64,%s" % (mt, base64.b64encode(path.read_bytes()).decode())

def inline_css(rel: str) -> str:
    css_path = ROOT / rel
    css = css_path.read_text(encoding="utf-8")
    def repl(m):
        target = (css_path.parent / m.group(1)).resolve()
        return "url(%s)" % data_uri(target)
    return re.sub(r"url\((\.\./media/[^)]+)\)", repl, min_css(css))

# --- minificación opcional (terser para JS; CSS por expresiones seguras) ---
def _terser():
    import shutil as _sh
    for c in (os.environ.get("TERSER"), str(ROOT / "tools" / "node_modules" / ".bin" / "terser"), _sh.which("terser")):
        if c and Path(c).exists():
            return c
    return None
TERSER = None if "--no-min" in sys.argv else _terser()
_CACHE = {}
def min_js(code: str, name: str) -> str:
    if not TERSER:
        return code
    if name in _CACHE:
        return _CACHE[name]
    import subprocess
    r = subprocess.run([TERSER, "--compress", "passes=1", "--mangle", "--ecma", "2020", "--comments", "false"],
                       input=code.encode("utf-8"), capture_output=True)
    out = r.stdout.decode("utf-8") if r.returncode == 0 and r.stdout else code
    _CACHE[name] = out
    return out
def min_css(css: str) -> str:
    if "--no-min" in sys.argv:
        return css
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\n\s*", "\n", css)
    css = re.sub(r"\n+", "\n", css)
    return css.strip()

def inline_scripts(html: str) -> str:
    return re.sub(r'<script src="([^"]+)"( data-web)?(?: defer)?></script>',
                  lambda m: "<script>\n%s\n</script>" % min_js((ROOT / m.group(1)).read_text(encoding="utf-8"), m.group(1)).replace("</script", "<\\/script"), html)

def pagina_web(html: str) -> str:
    """Versión web: una hoja y un script con huella, para que la página pinte antes y el navegador los guarde en caché."""
    css = "\n".join(min_css((ROOT / f).read_text(encoding="utf-8")) for f in re.findall(r'<link rel="stylesheet" href="([^"]+)">', html))
    js = "\n;".join(min_js((ROOT / f).read_text(encoding="utf-8"), f) for f in re.findall(r'<script src="([^"]+)"[^>]*></script>', html))
    def guarda(carpeta, texto, ext):
        f = "%s/atelier-%s.%s" % (carpeta, hashlib.sha256(texto.encode()).hexdigest()[:10], ext)
        (WEB_DIR / carpeta).mkdir(exist_ok=True)
        (WEB_DIR / f).write_text(texto, encoding="utf-8")
        return f
    fc, fj = guarda("css", css, "css"), guarda("js", js, "js")
    html = re.sub(r'<link rel="stylesheet" href="[^"]+">\n?', "", html)
    html = re.sub(r'<script src="[^"]+"[^>]*></script>\n?', "", html)
    return html.replace("</head>", '<link rel="stylesheet" href="%s">\n<script src="%s" defer></script>\n</head>' % (fc, fj))

def copia_biblioteca(dest: Path, partes) -> None:
    for x in partes:
        src = ROOT / "biblioteca" / x
        if src.exists():
            shutil.copytree(src, dest / "biblioteca" / x)
    # la página de «Alicia» usa las tipografías del proyecto
    (dest / "css").mkdir(exist_ok=True)
    shutil.copy(ROOT / "css" / "fonts.css", dest / "css" / "fonts.css")
    shutil.copytree(ROOT / "media" / "fonts", dest / "media" / "fonts")

def comprime(carpeta: Path, salida: Path) -> None:
    ya = {".mp3", ".webp", ".woff2", ".pdf"}
    with zipfile.ZipFile(salida, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        # el manifiesto, si existe, debe quedar en la raíz del zip y en primer lugar
        for f in sorted((f for f in carpeta.rglob("*") if f.is_file()), key=lambda f: (f.name != "imsmanifest.xml", str(f))):
            z.write(f, f.relative_to(carpeta).as_posix(), compress_type=zipfile.ZIP_STORED if f.suffix in ya else zipfile.ZIP_DEFLATED)

def build() -> None:
    html = fuente = (ROOT / "index.html").read_text(encoding="utf-8")
    # hojas de estilo
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">',
                  lambda m: "<style>\n%s\n</style>" % inline_css(m.group(1)), html)
    # imágenes (src / href a media/)
    html = re.sub(r'(src|href)="(media/[^"]+)"', lambda m: '%s="%s"' % (m.group(1), data_uri(ROOT / m.group(2))), html)
    # el paquete SCORM no lleva los scripts marcados como data-web (publicidad)
    html_scorm = re.sub(r'<script src="[^"]+" data-web(?: defer)?></script>\n?', "", html)
    html = inline_scripts(html)
    html_scorm = inline_scripts(html_scorm)
    for h in (html, html_scorm):
        leftovers = re.findall(r'(?:src|href)="(media/[^"]+|css/[^"]+|js/[^"]+|data/[^"]+|modules/[^"]+)"', h)
        if leftovers:
            sys.exit("Referencias locales sin incrustar: %s" % leftovers)
    if DIST.exists():
        shutil.rmtree(DIST)
    SCORM_DIR.mkdir(parents=True)
    HTML_OUT.write_text(html, encoding="utf-8")
    (SCORM_DIR / "index.html").write_text(html_scorm, encoding="utf-8")
    # la biblioteca viaja en archivos aparte: el navegador solo descarga lo que se abre
    audio = "--scorm-audio" in sys.argv
    copia_biblioteca(SCORM_DIR, ["alice", "recortes"] + (["audio"] if audio else []))
    WEB_DIR.mkdir()
    (WEB_DIR / "index.html").write_text(pagina_web(fuente), encoding="utf-8")
    copia_biblioteca(WEB_DIR, ["alice", "recortes", "audio", "pdf"])
    shutil.copytree(ROOT / "media", WEB_DIR / "media", dirs_exist_ok=True)
    # manifiesto SCORM con la lista completa de archivos (algunos LMS solo copian los declarados)
    man = (ROOT / "scorm" / "imsmanifest.xml").read_text(encoding="utf-8")
    extra = "".join('\n      <file href="%s"/>' % f.relative_to(SCORM_DIR).as_posix() for f in sorted(SCORM_DIR.rglob("*")) if f.is_file() and f != SCORM_DIR / "index.html")
    (SCORM_DIR / "imsmanifest.xml").write_text(man.replace('<file href="index.html"/>', '<file href="index.html"/>' + extra), encoding="utf-8")
    comprime(SCORM_DIR, SCORM_ZIP)
    comprime(WEB_DIR, WEB_ZIP)
    print("✓ %s  (%.2f MB)%s" % (HTML_OUT.relative_to(ROOT), HTML_OUT.stat().st_size / 1e6, " · minificado" if TERSER else " · sin minificar (instale terser)"))
    for z in (SCORM_ZIP, WEB_ZIP):
        print("✓ %s  (%.2f MB)" % (z.relative_to(ROOT), z.stat().st_size / 1e6))

def check() -> None:
    minidom.parse(str(ROOT / "scorm" / "imsmanifest.xml"))
    print("✓ imsmanifest.xml bien formado")
    if shutil.which("node"):
        files = sorted(p for d in ("data", "js", "modules") for p in ROOT.glob(d + "/**/*.js"))
        for f in files:
            subprocess.run(["node", "--check", str(f)], check=True)
        print("✓ sintaxis JS correcta (%d archivos)" % len(files))
        subprocess.run(["node", str(ROOT / "tools" / "validar.js")], check=True)
    else:
        print("· Node no está instalado: se omite la comprobación de sintaxis")

if __name__ == "__main__":
    build()
    if "--check" in sys.argv:
        check()

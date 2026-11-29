"""Control de calidad automático del banco de preguntas.

Uso (desde la raíz del proyecto):  python coordinacion/verificar-banco.py [nucleo ...]
Sin argumentos revisa todos los archivos de banco/. Con --detalle lista los ids que fallan.

Lo mantiene coordinación. Mide lo que se puede medir con un script; la exactitud de los
datos y la calidad de fondo las sigue juzgando la revisora.
"""
import glob
import json
import os
import re
import sys
from collections import Counter

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GENERICA = re.compile(
    r"^\s*([ABC](\s*y\s*[ABC])?\s*:\s*(no (es|son) (la )?correctas?|incorrectas?|son otras? [^.]*)\.\s*)+"
    r"[ABC]\s*:\s*correcta\.?\s*$",
    re.I,
)
MARCA_LETRA = re.compile(r"(?<![\w-])([ABC])\s*:")


def explicacion_por_letra(ex):
    """Devuelve {letra: texto} con el tramo de la explicación que sigue a 'A:', 'B:' y 'C:'."""
    marcas = list(MARCA_LETRA.finditer(ex))
    tramos = {}
    for i, m in enumerate(marcas):
        fin = marcas[i + 1].start() if i + 1 < len(marcas) else len(ex)
        texto = ex[m.end():fin].strip()
        tramos.setdefault(m.group(1), texto)
    return tramos


CAMPOS = ["id", "version", "nucleo", "tema", "tipo", "enunciado", "fundamento", "imagen", "origen", "destacada", "moto", "dificultad"]


def cargar(ruta):
    with open(ruta, encoding="utf-8") as f:
        return json.load(f)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    detalle = "--detalle" in sys.argv
    indice = cargar(os.path.join(RAIZ, "temario", "indice.json"))
    temas = {f["id"] for f in indice["fichas"]}
    imagenes = set()
    for ruta in ("temario/imagenes-pedidas.json", "banco/imagenes-pedidas.json"):
        p = os.path.join(RAIZ, ruta)
        if os.path.exists(p):
            imagenes |= {x["id"] for x in cargar(p)}
    archivos = sorted(glob.glob(os.path.join(RAIZ, "banco", "*.json")))
    archivos = [a for a in archivos if "imagenes" not in a and (not args or os.path.basename(a)[:-5] in args)]
    hay_error = False
    vistos = {}
    for ruta in archivos:
        nombre = os.path.basename(ruta)[:-5]
        qs = cargar(ruta)
        k = [q for q in qs if q.get("tipo") == "conocimiento"]
        a = [q for q in qs if q.get("tipo") == "actitud"]
        fallas = {}

        def falla(regla, qid):
            fallas.setdefault(regla, []).append(qid)

        for q in qs:
            qid = q.get("id", "?")
            for c in CAMPOS:
                if c not in q:
                    falla(f"falta el campo {c}", qid)
            if q.get("tema") not in temas:
                falla("tema que no existe en temario/indice.json", qid)
            fu = q.get("fundamento", {})
            if not fu.get("regla") or not fu.get("explicacion") or not fu.get("fuentes"):
                falla("fundamento incompleto", qid)
            img = q.get("imagen")
            if img and img.get("id") not in imagenes:
                falla("imagen que nadie ha pedido", qid)
            clave = re.sub(r"\W+", " ", (q.get("enunciado", "") + " " + (q.get("situacion") or "")).lower()).strip()
            if clave in vistos:
                falla(f"enunciado repetido (igual a {vistos[clave]})", qid)
            vistos[clave] = qid
        for q in k:
            qid = q["id"]
            op = q.get("opciones", {})
            if list(op) != ["A", "B", "C"]:
                falla("opciones fuera de orden A, B, C", qid)
            if q.get("correcta") not in ("A", "B", "C"):
                falla("correcta inválida", qid)
                continue
            ex = q.get("fundamento", {}).get("explicacion", "")
            if GENERICA.match(ex) or len(ex) < 90:
                falla("explicación genérica o muy corta (< 90 caracteres)", qid)
            tramos = explicacion_por_letra(ex)
            faltan = [L for L in "ABC" if len(re.sub(r"^\W*(correct[ao]s?|falso|s[ií]|no)\W*", "", tramos.get(L, ""), flags=re.I)) < 25]
            if faltan:
                falla("alguna opción sin explicación propia de más de 25 caracteres (A:, B:, C: por separado)", qid)
            largos = {L: len(op.get(L, "")) for L in "ABC"}
            otras = [largos[L] for L in "ABC" if L != q["correcta"]]
            if largos[q["correcta"]] >= 1.4 * (sum(otras) / 2):
                falla("la correcta es mucho más larga que las otras (x1,4)", qid)
        for q in a:
            if q.get("conducta") not in ("riesgosa", "segura"):
                falla("actitud sin conducta válida", q["id"])
        o = [q for q in qs if q.get("tipo") == "orden"]
        for q in o:
            qid = q["id"]
            el = q.get("elementos") or []
            if not (3 <= len(el) <= 8):
                falla("orden con menos de 3 o más de 8 elementos", qid)
            if len(set(e.strip().lower() for e in el)) != len(el):
                falla("orden con elementos repetidos", qid)
            cr = q.get("criterio") or {}
            if not cr.get("primero") or not cr.get("ultimo"):
                falla("orden sin criterio (primero/ultimo)", qid)
            if len(q.get("fundamento", {}).get("explicacion", "")) < 90:
                falla("orden con explicación corta (< 90 caracteres)", qid)
        otros = [q for q in qs if q.get("tipo") not in ("conocimiento", "actitud", "orden")]
        for q in otros:
            falla("tipo desconocido", q.get("id", "?"))

        n_orden = sum(1 for q in qs if q.get("tipo") == "orden")
        extra = f", {n_orden} de ordenar" if n_orden else ""
        print(f"\n== {nombre}: {len(qs)} preguntas ({len(k)} de conocimiento, {len(a)} de actitud{extra})")
        if k:
            dist = Counter(q.get("correcta") for q in k)
            mas_larga = sum(1 for q in k if max("ABC", key=lambda L: len(q["opciones"].get(L, ""))) == q.get("correcta"))
            pct = 100 * mas_larga // len(k)
            print(f"   Letras correctas: A {dist['A']} · B {dist['B']} · C {dist['C']}")
            print(f"   La correcta es la opción más larga en {mas_larga} ({pct} %). Meta: 40 % o menos (el azar da 33 %).")
            if pct > 40:
                hay_error = True
        if a:
            cond = Counter(q.get("conducta") for q in a)
            print(f"   Actitudes: {cond['segura']} seguras · {cond['riesgosa']} riesgosas (meta: al menos un tercio seguras)")
        if not fallas:
            print("   Sin fallas por pregunta.")
        for regla, ids in sorted(fallas.items()):
            hay_error = True
            print(f"   ✗ {regla}: {len(ids)}" + (f" → {', '.join(ids)}" if detalle else f" (ej.: {', '.join(ids[:5])})"))
    sys.exit(1 if hay_error else 0)


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    main()

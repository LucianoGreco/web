#!/usr/bin/env python
# ─────────────────────────────────────────────────────────────
# Cierre de bitácora INDEX.md sin pasar por Edit — .claude/CLAUDE.md §j
#
# POR QUÉ EXISTE
# `.claude/INDEX.md` es append-only por protocolo (§j.4: las entradas van
# SIEMPRE al final). Cerrar la tarea con la tool Edit es la vía equivocada:
#   1. Edit exige un Read previo del archivo completo. Un agente que lo saltea
#      recibe un mensaje de PERMISOS que en realidad es un Read faltante (ver
#      §o y la sección de trampas de `.claude/CLAUDE.md`).
#   2. Edit sobre un archivo que otra sesión está tocando pisa trabajo ajeno.
#   3. Leer una bitácora larga para agregar una línea es puro gasto de contexto.
# Un append es atómico, no necesita Read y no pisa a nadie.
#
# USO (desde la raíz del repo)
#   python .claude/bitacora.py "- [YYYY-MM-DD] [CHAT_x] → ruta/al/archivo.tsx — qué hiciste"
#   python .claude/bitacora.py --chat CHAT_x --archivo ruta/al/archivo.tsx --texto "qué hiciste"
#   ... | python .claude/bitacora.py -          (una entrada por línea)
#   python .claude/bitacora.py --desde ruta.txt (ídem desde un archivo)
#   python .claude/bitacora.py --check "..."    (valida y no escribe)
#
# --desde permite que la prosa no viaje por la línea de comandos: el hook
# guard_comandos.py mira el comando entero y no distingue ejecutar de
# describir, así que una entrada que mencione git o rm puede quedar bloqueada.
#
# La fecha se pone sola si la línea no la trae. Si la trae y no es la de hoy,
# se rechaza: el hook commit-msg exige la fecha de HOY.
#
# Fail-closed a propósito: si la línea no cumple el formato de §j, NO se
# escribe nada. El error dice cuál es el formato.
# ─────────────────────────────────────────────────────────────

import argparse
import datetime
import os
import re
import sys

INDEX_REL = ".claude/INDEX.md"
# Raíz del repo: este archivo vive en <repo>/.claude/
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_PATH = os.path.join(REPO_ROOT, INDEX_REL)

FORMATO = "- [YYYY-MM-DD] [nombre-del-chat-o-agente] → archivo-modificado — qué hiciste en una frase"
_PREFIJO_FECHA = re.compile(r"^- \[(\d{4}-\d{2}-\d{2})\]\s+")


def _hoy() -> str:
    return datetime.date.today().isoformat()


def normalizar(linea: str, hoy: str) -> str:
    """Devuelve la línea lista para escribir, o levanta ValueError con el motivo."""
    linea = linea.strip()
    if not linea:
        raise ValueError("línea vacía")

    # Tolerancia de entrada: aceptar la línea con o sin el guion y la fecha.
    if not linea.startswith("- "):
        linea = "- " + linea
    m = _PREFIJO_FECHA.match(linea)
    if m:
        if m.group(1) != hoy:
            raise ValueError(
                f"la fecha es {m.group(1)} y hoy es {hoy}. El hook commit-msg exige la "
                f"de hoy: quitá la fecha y se pone sola, o corregila."
            )
    else:
        linea = f"- [{hoy}] " + linea[2:]

    cuerpo = _PREFIJO_FECHA.sub("", linea)
    if not re.match(r"^\[[^\]]+\]\s", cuerpo):
        raise ValueError(f"falta [nombre-del-chat-o-agente] entre corchetes.\nFormato: {FORMATO}")
    if "→" not in cuerpo:
        raise ValueError(f"falta el archivo modificado después de la flecha →.\nFormato: {FORMATO}")
    if "—" not in cuerpo:
        raise ValueError(f"falta la descripción después del guion largo —.\nFormato: {FORMATO}")
    return linea


def agregar(lineas: list[str]) -> None:
    """Append atómico al final de INDEX.md (§j.4: nunca al principio)."""
    if not os.path.exists(INDEX_PATH):
        raise SystemExit(f"[bitacora] no existe {INDEX_PATH}")
    # Si el archivo no termina en salto, el append pegaría la entrada a la
    # última línea existente y se perderían las dos.
    with open(INDEX_PATH, "rb") as f:
        tamanio = f.seek(0, os.SEEK_END)
        if tamanio:
            f.seek(-1, os.SEEK_END)
            ultimo = f.read(1)
        else:
            ultimo = b"\n"
    prefijo = "" if ultimo == b"\n" else "\n"
    # Un solo write: dos sesiones en paralelo no se intercalan a mitad de línea.
    with open(INDEX_PATH, "a", encoding="utf-8", newline="\n") as f:
        f.write(prefijo + "".join(l + "\n" for l in lineas))


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(
        prog="bitacora.py",
        description="Agrega la línea de cierre al final de .claude/INDEX.md (protocolo §j).",
    )
    ap.add_argument("linea", nargs="*", help='la entrada completa, o "-" para leerla de stdin')
    ap.add_argument("--chat", help="nombre del chat/agente, p. ej. CHAT_contenido")
    ap.add_argument("--archivo", help="ruta del archivo modificado")
    ap.add_argument("--texto", help="qué hiciste, en una frase")
    ap.add_argument("--desde", metavar="RUTA",
                    help="leer las entradas de un archivo UTF-8 (una por línea). Usalo cuando "
                         "el texto mencione git/rm/DROP: así la prosa no viaja por la línea de "
                         "comandos y el hook guard_comandos.py no la confunde con una orden.")
    ap.add_argument("--check", action="store_true", help="valida y no escribe")
    args = ap.parse_args(argv)

    hoy = _hoy()
    crudas: list[str] = []
    if args.desde:
        if not os.path.exists(args.desde):
            print(f"[bitacora] no existe {args.desde}", file=sys.stderr)
            return 2
        with open(args.desde, encoding="utf-8", errors="replace") as f:
            crudas = f.read().splitlines()
    elif args.chat or args.archivo or args.texto:
        if not (args.chat and args.archivo and args.texto):
            print("[bitacora] --chat, --archivo y --texto van los tres juntos.", file=sys.stderr)
            return 2
        crudas = [f"- [{hoy}] [{args.chat}] → {args.archivo} — {args.texto}"]
    elif args.linea and args.linea != ["-"]:
        crudas = [" ".join(args.linea)]
    else:
        crudas = sys.stdin.read().splitlines()

    listas, errores = [], []
    for cruda in crudas:
        if not cruda.strip():
            continue
        try:
            listas.append(normalizar(cruda, hoy))
        except ValueError as e:
            errores.append(f"  - {cruda.strip()[:80]}…\n    {e}")

    if errores:
        print("[bitacora] NO se escribió nada. Entradas inválidas:", file=sys.stderr)
        print("\n".join(errores), file=sys.stderr)
        return 1
    if not listas:
        print(f"[bitacora] no recibí ninguna entrada.\nFormato: {FORMATO}", file=sys.stderr)
        return 2

    if args.check:
        print(f"[bitacora] {len(listas)} entrada(s) válida(s), no se escribió (--check).")
        return 0

    agregar(listas)
    print(f"[bitacora] {len(listas)} entrada(s) agregada(s) al final de {INDEX_REL}.")
    return 0


if __name__ == "__main__":
    try:
        # stdin TAMBIÉN va forzado: en Windows la consola entrega cp1252 y las
        # flechas → y los guiones — de la entrada llegan como mojibake, que
        # después hace fallar la validación de formato por algo que estaba bien.
        sys.stdin.reconfigure(encoding="utf-8", errors="replace")
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    except Exception:  # consolas viejas sin reconfigure
        pass
    sys.exit(main(sys.argv[1:]))

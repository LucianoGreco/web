#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Cola de trabajo del Orquestador — fuente única de asignaciones.

Por qué existe: el problema real no es "faltan agentes", es que dos sesiones
toman la misma ficha, o dos fichas que tocan el mismo archivo, y la que
commitea segunda pisa a la primera.

Este script NO ejecuta trabajo. Solo responde tres preguntas con datos del disco:
  1. ¿qué fichas APROBADO quedan?             -> `listar`
  2. ¿cuáles puedo largar EN PARALELO ahora?  -> `proponer` (conjuntos de archivos disjuntos)
  3. ¿quién tiene tomada cada una?            -> `estado` / `reservar` / `liberar` / `cerrar`

Contrato de escritura (importante):
  - `.claude/orquestador/estado.json` lo escribe SOLO el orquestador (un escritor).
  - Los planes `NN_SIGLA_PLAN_IMPLEMENTACION.md` se tocan solo vía `cerrar --aplicar`,
    que reescribe exactamente UNA línea `Estado:` de UNA ficha.

Uso (desde la raíz del repo):
  python .claude/orquestador/cola.py listar [--sigla WEB] [--json]
  python .claude/orquestador/cola.py proponer [--n 2] [--sigla WEB]
  python .claude/orquestador/cola.py reservar WEB-001 --agente c1 [--ttl 90]
  python .claude/orquestador/cola.py estado [--json]
  python .claude/orquestador/cola.py liberar WEB-001 [--motivo "..."]
  python .claude/orquestador/cola.py cerrar WEB-001 --resultado IMPLEMENTADO [--aplicar] [--nota "..."]
  python .claude/orquestador/cola.py preflight     # ¿el árbol está limpio para largar agentes?
  python .claude/orquestador/cola.py preguntas     # ¿qué espera respuesta del usuario?
"""
from __future__ import annotations

import argparse
import datetime as _dt
import json
import os
import re
import subprocess
import sys

_AQUI = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(_AQUI))
PLANES = os.path.join(REPO, "workspace", "PLANES")
ESTADO = os.path.join(_AQUI, "estado.json")
PREGUNTAS = os.path.join(_AQUI, "PREGUNTAS_ABIERTAS.md")
TTL_DEFECTO_MIN = 90

_RE_FICHA = re.compile(r"^##\s+([A-Z0-9]+-\d+)\s+[—-]\s*(.*)$")
_RE_CAMPO = re.compile(r"^\**(Estado|Prioridad|Archivos|Dependencias)\**:\**\s*(.*)$")
_EXT = (".py", ".md", ".json", ".yml", ".yaml", ".js", ".jsx", ".ts", ".tsx",
        ".html", ".css", ".scss", ".svg", ".txt", ".sh", ".ps1", ".cmd",
        ".env", ".toml", ".cfg", ".bat")


# -- lectura de planes ---------------------------------------------------

def _expandir_llaves(tok):
    """src/{a,b}.ts -> [src/a.ts, src/b.ts] (una sola llave, que es lo que aparece)."""
    m = re.search(r"\{([^{}]*)\}", tok)
    if not m:
        return [tok]
    pre, post = tok[:m.start()], tok[m.end():]
    return [pre + p.strip() + post for p in m.group(1).split(",") if p.strip()]


def _normalizar(path):
    """Deja la ruta relativa a la raíz del repo, para poder comparar entre fichas."""
    p = path.strip().strip("`").replace("\\", "/")
    while p.startswith("./"):
        p = p[2:]
    p = p.lstrip("/")
    # Las fichas escriben `src/data/content.ts:42` o `index.css:10-20`. Sin sacar el
    # sufijo, esa ruta no colisiona con la misma sin número y el choque pasa desapercibido.
    p = re.sub(r":\d+(-\d+)?$", "", p)
    return p


def _archivos_de(linea):
    """Saca rutas de una línea `Archivos:`; ignora los backticks que son símbolos de código."""
    salida = []
    for tok in re.findall(r"`([^`]+)`", linea):
        tok = tok.strip()
        if "/" not in tok and not tok.lower().endswith(_EXT):
            continue          # `Project.visual`, `App.tsx:12`, etc.
        if tok.startswith(":") or " " in tok:
            continue
        for t in _expandir_llaves(tok):
            n = _normalizar(t)
            if n:
                salida.append(n)
    return sorted(set(salida))


# Varias fichas nombran otra ficha en `Dependencias:` pero aclaran que NO es
# bloqueante ("se beneficia de WEB-002, pero NO debe esperarlo"). Tomarlas como
# duras dejaría fichas fuera de la cola para siempre.
_RE_DEP_BLANDA = re.compile(
    r"no\s+(debe|deber[ií]a|hace falta)\s+esperar|ninguna\s+estricta|no\s+estricta|"
    r"se\s+beneficia|opcional|pero\s+puede\s+arrancar|recomendad[ao]\s+pero|"
    r"independiente\s+de|no\s+bloquea|idealmente|standalone", re.I)

# "Dependencias: ninguna (X-001 hace tal cosa)" es la forma más común de citar
# una ficha RELACIONADA sin depender de ella.
_RE_SIN_DEPS = re.compile(r"^\s*ninguna\b", re.I)


def _deps_de(linea):
    """(duras, blandas). Una dep BLANDA se reporta pero no frena el despacho."""
    ids = sorted(set(re.findall(r"\b([A-Z0-9]{2,7}-\d{3})\b", linea)))
    if not ids:
        return [], []
    if _RE_SIN_DEPS.match(linea) or _RE_DEP_BLANDA.search(linea):
        return [], ids
    return ids, []


def leer_fichas():
    """Todas las fichas de todos los planes, en el orden en que están escritas."""
    fichas = []
    if not os.path.isdir(PLANES):
        return fichas
    for nombre in sorted(os.listdir(PLANES)):
        if not nombre.endswith("_PLAN_IMPLEMENTACION.md"):
            continue
        partes = nombre.split("_")
        sigla = partes[1] if len(partes) > 1 else "WEB"
        ruta = os.path.join(PLANES, nombre)
        with open(ruta, encoding="utf-8", errors="replace") as f:
            lineas = f.read().splitlines()
        actual = None
        for n, linea in enumerate(lineas):
            m = _RE_FICHA.match(linea)
            if m:
                actual = {"id": m.group(1), "titulo": m.group(2).strip(), "sigla": sigla,
                          "plan": nombre, "linea_estado": None, "estado": "?",
                          "prioridad": "", "esfuerzo": "", "archivos": [], "deps": [],
                          "deps_blandas": [], "orden": len(fichas)}
                fichas.append(actual)
                continue
            if actual is None:
                continue
            c = _RE_CAMPO.match(linea)
            if not c:
                continue
            campo, valor = c.group(1), c.group(2).strip()
            if campo == "Estado" and actual["linea_estado"] is None:
                actual["linea_estado"] = n
                actual["estado"] = valor.split("(")[0].strip().upper()
            elif campo == "Prioridad":
                actual["prioridad"] = valor.split("·")[0].strip()
                es = re.search(r"Esfuerzo:?\s*([A-Z]{1,2})\b", valor)
                actual["esfuerzo"] = es.group(1) if es else ""
            elif campo == "Archivos":
                actual["archivos"] = _archivos_de(valor)
            elif campo == "Dependencias":
                duras, blandas = _deps_de(valor)
                actual["deps"] = [d for d in duras if d != actual["id"]]
                actual["deps_blandas"] = [d for d in blandas if d != actual["id"]]
    return fichas


# -- estado de reservas --------------------------------------------------

def _ahora():
    return _dt.datetime.now().isoformat(timespec="seconds")


def cargar_estado():
    if not os.path.exists(ESTADO):
        return {"version": 1, "reservas": {}, "bitacora": []}
    with open(ESTADO, encoding="utf-8") as f:
        return json.load(f)


def guardar_estado(est):
    est["bitacora"] = est.get("bitacora", [])[-300:]
    tmp = ESTADO + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(est, f, ensure_ascii=False, indent=2)
    os.replace(tmp, ESTADO)


def _vencida(r):
    try:
        desde = _dt.datetime.fromisoformat(r["desde"])
    except (KeyError, ValueError):
        return True
    return (_dt.datetime.now() - desde).total_seconds() / 60 > r.get("ttl_min", TTL_DEFECTO_MIN)


def reservas_vivas(est):
    return {k: v for k, v in est.get("reservas", {}).items() if not _vencida(v)}


# -- comandos ------------------------------------------------------------

_PESO_PRIO = {"CRÍTICO": 0, "CRITICO": 0, "ALTO": 1, "MEDIO": 2, "BAJO": 3}


def _pendientes(fichas, sigla):
    out = [f for f in fichas if f["estado"] == "APROBADO"]
    if sigla:
        out = [f for f in out if f["sigla"].upper() == sigla.upper()]
    return out


def _clave_orden(f):
    return (_PESO_PRIO.get(f["prioridad"].upper(), 9), f["orden"])


def cmd_listar(args):
    fichas = leer_fichas()
    pend = sorted(_pendientes(fichas, args.sigla), key=_clave_orden)
    if args.json:
        print(json.dumps(pend, ensure_ascii=False, indent=2))
        return 0
    hechas = sum(1 for f in fichas if f["estado"].startswith("IMPLEMENTADO"))
    print("Fichas APROBADO pendientes: %d  (IMPLEMENTADO acumuladas: %d)" % (len(pend), hechas))
    por_sigla = {}
    for f in pend:
        por_sigla[f["sigla"]] = por_sigla.get(f["sigla"], 0) + 1
    print("Por framework: " + ", ".join("%s=%d" % (k, v) for k, v in sorted(por_sigla.items())))
    print("")
    for f in pend:
        deps = " deps=" + ",".join(f["deps"]) if f["deps"] else ""
        print("  %-12s [%-6s/%s] %-58s archivos=%d%s" % (
            f["id"], f["prioridad"] or "?", f["esfuerzo"] or "?", f["titulo"][:58],
            len(f["archivos"]), deps))
    return 0


def _bloqueada_por_deps(f, por_id):
    faltan = []
    for d in f["deps"]:
        dep = por_id.get(d)
        if dep is not None and not dep["estado"].startswith("IMPLEMENTADO"):
            faltan.append(d)
    return faltan


def _git(*args):
    r = subprocess.run(["git", *args], cwd=REPO, capture_output=True,
                       text=True, encoding="utf-8", errors="replace")
    return r.stdout


def archivos_sucios():
    """Rutas (relativas al repo) con cambios sin commitear, según git.

    Un archivo sucio es trabajo de alguien que todavía no cerró. Despachar un agente
    encima es exactamente el pisado que motivó todo esto, así que las fichas que lo
    tocan salen de la cola — pero SOLO esas: un árbol sucio no frena el programa entero.
    """
    sucios = set()
    for linea in _git("status", "--porcelain").splitlines():
        if len(linea) < 4:
            continue
        ruta = linea[3:].strip()
        if " -> " in ruta:                      # renombres: "viejo -> nuevo"
            ruta = ruta.split(" -> ")[-1]
        ruta = ruta.strip('"').replace("\\", "/").rstrip("/")
        if ruta:
            sucios.add(ruta)
    return sucios


def _choque_sucio(f, sucios):
    """Archivos de la ficha que hoy tienen cambios sin commitear."""
    return sorted(a for a in f["archivos"] if a in sucios)


def cmd_proponer(args):
    fichas = leer_fichas()
    por_id = {f["id"]: f for f in fichas}
    est = cargar_estado()
    vivas = reservas_vivas(est)
    tomados = set()
    for r in vivas.values():
        tomados.update(r.get("archivos", []))

    sucios = archivos_sucios()
    elegidas, descartes = [], []
    for f in sorted(_pendientes(fichas, args.sigla), key=_clave_orden):
        if f["id"] in vivas:
            continue
        faltan = _bloqueada_por_deps(f, por_id)
        if faltan:
            descartes.append("%s: espera %s" % (f["id"], ",".join(faltan)))
            continue
        sucio = _choque_sucio(f, sucios)
        if sucio:
            extra = " (+%d)" % (len(sucio) - 1) if len(sucio) > 1 else ""
            descartes.append("%s: %s tiene cambios SIN COMMITEAR de otra sesion%s" % (
                f["id"], sucio[0], extra))
            continue
        choque = sorted(set(f["archivos"]) & tomados)
        if choque:
            extra = " (+%d)" % (len(choque) - 1) if len(choque) > 1 else ""
            descartes.append("%s: choca en %s%s" % (f["id"], choque[0], extra))
            continue
        elegidas.append(f)
        tomados.update(f["archivos"])
        if len(elegidas) >= args.n:
            break

    if args.json:
        print(json.dumps({"proponer": elegidas, "descartes": descartes}, ensure_ascii=False, indent=2))
        return 0
    if vivas:
        print("Reservas vivas (%d): %s" % (
            len(vivas), ", ".join("%s->%s" % (k, v["agente"]) for k, v in vivas.items())))
    if not elegidas:
        print("Nada despachable ahora.")
    for f in elegidas:
        print("\n> %s - %s" % (f["id"], f["titulo"]))
        print("   plan     : workspace/PLANES/%s" % f["plan"])
        print("   prioridad: %s - esfuerzo %s" % (f["prioridad"], f["esfuerzo"]))
        print("   archivos : %s" % (", ".join(f["archivos"]) or "(no declarados en la ficha)"))
        if f["deps_blandas"]:
            print("   sugerido : la ficha nombra %s como NO bloqueante - decidi vos el orden" %
                  ", ".join(f["deps_blandas"]))
        if not f["archivos"]:
            print("   AVISO: sin archivos declarados -> no se puede garantizar disjuncion, despachar SOLA")
    if descartes:
        print("\nNo despachables en esta tanda:")
        for d in descartes[:12]:
            print("   - " + d)
    return 0


def cmd_reservar(args):
    fichas = {f["id"]: f for f in leer_fichas()}
    f = fichas.get(args.id)
    if f is None:
        print("ERROR: %s no existe en ningun plan." % args.id, file=sys.stderr)
        return 1
    if f["estado"] != "APROBADO":
        print("ERROR: %s esta en estado %s, no APROBADO. No se reserva." % (args.id, f["estado"]),
              file=sys.stderr)
        return 1
    est = cargar_estado()
    vivas = reservas_vivas(est)
    if args.id in vivas:
        print("ERROR: %s ya esta reservada por %s desde %s." % (
            args.id, vivas[args.id]["agente"], vivas[args.id]["desde"]), file=sys.stderr)
        return 1
    ocupados = {a: k for k, r in vivas.items() for a in r.get("archivos", [])}
    choque = sorted(set(f["archivos"]) & set(ocupados))
    if choque and not args.forzar:
        print("ERROR: choque de archivos con %s: %s\n"
              "   (si es intencional y vas a serializar, repeti con --forzar)" % (
                  ocupados[choque[0]], ", ".join(choque)), file=sys.stderr)
        return 1
    sucio = _choque_sucio(f, archivos_sucios())
    if sucio and not args.forzar:
        print("ERROR: %s tiene cambios SIN COMMITEAR (otra sesion a medias): %s\n"
              "   Commitealos o stashealos antes, o repeti con --forzar si sabes que son tuyos." % (
                  args.id, ", ".join(sucio)), file=sys.stderr)
        return 1
    est.setdefault("reservas", {})[args.id] = {
        "agente": args.agente, "desde": _ahora(), "ttl_min": args.ttl,
        "archivos": f["archivos"], "plan": f["plan"], "titulo": f["titulo"], "estado": "EN_CURSO",
    }
    est.setdefault("bitacora", []).append(
        {"ts": _ahora(), "evento": "RESERVADA", "id": args.id, "agente": args.agente})
    guardar_estado(est)
    print("OK: %s reservada por %s (ttl %d min)\n   plan: workspace/PLANES/%s\n   archivos: %s" % (
        args.id, args.agente, args.ttl, f["plan"],
        ", ".join(f["archivos"]) or "(ninguno declarado)"))
    return 0


def cmd_liberar(args):
    est = cargar_estado()
    if args.id not in est.get("reservas", {}):
        print("(nada que liberar: %s no estaba reservada)" % args.id)
        return 0
    est["reservas"].pop(args.id)
    est.setdefault("bitacora", []).append(
        {"ts": _ahora(), "evento": "LIBERADA", "id": args.id, "motivo": args.motivo or ""})
    guardar_estado(est)
    print("OK: %s liberada. %s" % (args.id, args.motivo or ""))
    return 0


_RESULTADOS = ("IMPLEMENTADO", "BLOQUEADA", "NO_VIABLE")


def cmd_cerrar(args):
    if args.resultado not in _RESULTADOS:
        print("ERROR: resultado debe ser uno de %s" % (_RESULTADOS,), file=sys.stderr)
        return 1
    fichas = {f["id"]: f for f in leer_fichas()}
    f = fichas.get(args.id)
    if f is None:
        print("ERROR: %s no existe." % args.id, file=sys.stderr)
        return 1
    if args.aplicar:
        ruta = os.path.join(PLANES, f["plan"])
        with open(ruta, encoding="utf-8") as fh:
            lineas = fh.read().splitlines(keepends=True)
        n = f["linea_estado"]
        if n is None or not _RE_CAMPO.match(lineas[n]):
            print("ERROR: no encontre la linea Estado: de %s en %s - editala a mano." % (
                args.id, f["plan"]), file=sys.stderr)
            return 1
        hoy = _dt.date.today().isoformat()
        lineas[n] = "Estado: %s (%s)\n" % (args.resultado, hoy)
        with open(ruta, "w", encoding="utf-8", newline="") as fh:
            fh.writelines(lineas)
        print("OK: %s:%d -> Estado: %s (%s)" % (f["plan"], n + 1, args.resultado, hoy))
    est = cargar_estado()
    est.get("reservas", {}).pop(args.id, None)
    est.setdefault("bitacora", []).append(
        {"ts": _ahora(), "evento": "CERRADA:" + args.resultado, "id": args.id, "nota": args.nota or ""})
    guardar_estado(est)
    print("OK: %s -> %s. Falta: linea en .claude/INDEX.md + fila de 00_TABLERO_ESTADO.md + commit." % (
        args.id, args.resultado))
    return 0


def preguntas_abiertas():
    """Títulos de las preguntas que todavía esperan respuesta del usuario.

    Viven en un ARCHIVO y no solo en el chat porque el chat se scrollea: una
    escalada que solo existe en la conversación es una escalada perdida.

    Formato esperado en PREGUNTAS_ABIERTAS.md:
        ## WEB-NNN - titulo corto
        Estado: ABIERTA            <- o RESPONDIDA
    """
    try:
        with open(PREGUNTAS, encoding="utf-8") as fh:
            texto = fh.read()
    except OSError:
        return []
    abiertas, actual = [], None
    for linea in texto.splitlines():
        if linea.startswith("## "):
            actual = linea[3:].strip()
        elif actual and linea.strip().lower().startswith("estado:"):
            if "abierta" in linea.lower():
                abiertas.append(actual)
            actual = None
    return abiertas


def _print_preguntas():
    """Se imprime en `estado` y en `preflight`: son los dos comandos que el
    usuario corre desde la terminal (`/orq-estado` y `/orquestar`)."""
    abiertas = preguntas_abiertas()
    if not abiertas:
        return
    print("\nESPERAN TU RESPUESTA (%d) - texto completo en .claude/orquestador/PREGUNTAS_ABIERTAS.md:"
          % len(abiertas))
    for titulo in abiertas:
        print("   %s" % titulo)


def cmd_preguntas(args):
    abiertas = preguntas_abiertas()
    if not abiertas:
        print("No hay preguntas abiertas.")
        return 0
    try:
        with open(PREGUNTAS, encoding="utf-8") as fh:
            print(fh.read())
    except OSError as exc:
        print("No se pudo leer %s: %s" % (PREGUNTAS, exc))
    return 0


def cmd_estado(args):
    est = cargar_estado()
    reservas = est.get("reservas", {})
    if args.json:
        print(json.dumps(est, ensure_ascii=False, indent=2))
        return 0
    if not reservas:
        print("Sin reservas activas.")
    for k, r in reservas.items():
        marca = "VENCIDA" if _vencida(r) else "viva   "
        print("[%s] %-12s agente=%-14s desde=%s ttl=%sm" % (
            marca, k, r["agente"], r["desde"], r.get("ttl_min")))
        print("            archivos: %s" % (", ".join(r.get("archivos", [])) or "(ninguno)"))
    vencidas = [k for k, r in reservas.items() if _vencida(r)]
    if vencidas:
        print("\nVencidas (liberalas si el agente murio): %s" % ", ".join(vencidas))
    _print_preguntas()
    return 0


def cmd_preflight(args):
    """¿Se puede despachar? Un árbol sucio NO frena el programa entero: frena solo las
    fichas que tocan esos archivos.

    Sale 0 SIEMPRE salvo `--estricto`. Un `!comando` dentro de un slash command
    aborta el command entero si el exit code no es 0.
    """
    sucios = archivos_sucios()
    rama = _git("branch", "--show-current").strip()
    vivas = reservas_vivas(cargar_estado())
    fichas = leer_fichas()
    pend = _pendientes(fichas, None)
    frenadas = {f["id"]: _choque_sucio(f, sucios) for f in pend}
    frenadas = {k: v for k, v in frenadas.items() if v}

    print("rama              : %s" % rama)
    print("archivos sucios   : %d" % len(sucios))
    print("reservas vivas    : %d" % len(vivas))
    print("fichas pendientes : %d" % len(pend))
    print("fichas frenadas   : %d (tocan un archivo sin commitear)" % len(frenadas))

    if frenadas:
        print("\nFrenadas por trabajo sin commitear:")
        for fid, arch in sorted(frenadas.items())[:10]:
            extra = " (+%d)" % (len(arch) - 1) if len(arch) > 1 else ""
            print("   %-12s <- %s%s" % (fid, arch[0], extra))
        if len(frenadas) > 10:
            print("   ... y %d mas" % (len(frenadas) - 10))

    despachables = len(pend) - len(frenadas)
    if despachables > 0:
        print("\nVEREDICTO: SE PUEDE DESPACHAR - %d fichas no tocan ningun archivo sucio." % despachables)
        if frenadas:
            print("Para liberar las %d frenadas: commitea o stashea el trabajo de la otra sesion." % len(frenadas))
    else:
        print("\nVEREDICTO: NADA DESPACHABLE - commitea o stashea antes de seguir.")
    _print_preguntas()
    return 1 if (args.estricto and sucios) else 0


def main(argv):
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except (AttributeError, ValueError):
        pass
    p = argparse.ArgumentParser(description="Cola de trabajo del Orquestador")
    sub = p.add_subparsers(dest="cmd", required=True)

    s = sub.add_parser("listar")
    s.add_argument("--sigla")
    s.add_argument("--json", action="store_true")
    s.set_defaults(func=cmd_listar)

    s = sub.add_parser("proponer")
    s.add_argument("--n", type=int, default=2)
    s.add_argument("--sigla")
    s.add_argument("--json", action="store_true")
    s.set_defaults(func=cmd_proponer)

    s = sub.add_parser("reservar")
    s.add_argument("id")
    s.add_argument("--agente", required=True)
    s.add_argument("--ttl", type=int, default=TTL_DEFECTO_MIN)
    s.add_argument("--forzar", action="store_true")
    s.set_defaults(func=cmd_reservar)

    s = sub.add_parser("liberar")
    s.add_argument("id")
    s.add_argument("--motivo")
    s.set_defaults(func=cmd_liberar)

    s = sub.add_parser("cerrar")
    s.add_argument("id")
    s.add_argument("--resultado", required=True)
    s.add_argument("--nota")
    s.add_argument("--aplicar", action="store_true")
    s.set_defaults(func=cmd_cerrar)

    sub.add_parser("preguntas").set_defaults(func=cmd_preguntas)
    s = sub.add_parser("estado")
    s.add_argument("--json", action="store_true")
    s.set_defaults(func=cmd_estado)

    s = sub.add_parser("preflight")
    s.add_argument("--estricto", action="store_true",
                   help="sale 1 si el arbol esta sucio (para scripts; NO usar en slash commands)")
    s.set_defaults(func=cmd_preflight)

    args = p.parse_args(argv[1:])
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main(sys.argv))

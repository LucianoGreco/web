#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""PreToolUse[Bash|PowerShell] — freno duro para comandos irreversibles.

Las reglas de `permissions.deny` de settings.json matchean por PREFIJO de comando,
así que `foo && git reset --hard` se les escapa. Este hook mira la línea entera,
por eso es el freno real; el `deny` de settings queda como segunda barrera.

Dos veredictos:
  deny  -> irreversible o destructivo: no se ejecuta nunca desde un agente.
  ask   -> reversible pero de alcance amplio (commit, push, add -A): decide el humano.

QUIÉN LLAMA IMPORTA
--------------------
Cuando el que pide correr el comando es un SUBAGENTE, las operaciones reservadas
al orquestador (`commit`, `push`, `add -A`, `amend`, `rebase`/`merge`/`cherry-pick`)
pasan de `ask` a **deny**: no hay nada que confirmar, el contrato ya dijo que no.

  sesión humana     -> como siempre (`ask`: decide el humano).
  subagente         -> `deny`.
  no se puede saber -> como siempre (`ask`).

La detección **nunca afloja** nada respecto del comportamiento anterior; solo
endurece cuando hay certeza de quién llama.

CÓMO SE DETECTA, Y POR QUÉ NO ES `isSidechain`
----------------------------------------------
Se mide el PRIMER `promptSource` del transcript: los subagentes nacen `sdk`;
los humanos, `typed` o `system`. `isSidechain` no alcanza porque los subagentes
tienen su propio transcript y en la práctica viene `False` también en ellos.

⚠️ `promptSource` es un campo interno de Claude Code: puede cambiar al actualizar.
Si el freno deja de actuar, re-medir con:
    python - <<'PY'
    import json, glob, os
    for f in glob.glob(os.path.expanduser("~/.claude/projects/*/*.jsonl")):
        for line in open(f, encoding="utf-8", errors="replace"):
            e = json.loads(line)
            if e.get("promptSource"):
                print(os.path.basename(f), e["promptSource"]); break
    PY
⚠️ Limitación aceptada: una sesión headless (`claude -p`) también nace `sdk`,
así que quedaría tratada como subagente y no podría commitear.

Escape para el humano: estos frenos aplican a lo que corre Claude Code. Si el
usuario quiere un force-push, lo hace en su propia terminal, fuera de la sesión.

Auto-confirmación: por defecto NO está activa. Si el usuario la pide, definir
`PORTAFOLIO_GUARD_AUTO_OK=1`; los `ask` pasan a `allow` y el motivo viaja igual.

Fail-open: ante cualquier error sale 0 sin veredicto — un bug acá no puede trabar la sesión.
"""
from __future__ import annotations

import json
import os
import re
import sys

# --- irreversibles: DENY -------------------------------------------------
# (regex, motivo). Se evalúan sobre la línea completa, en minúsculas.
_DENY = [
    (r"git\s+push\b[^|;&]*\s(-f\b|--force(?!-with-lease))",
     "force-push: reescribe historia remota y puede borrar commits de otra sesion"),
    (r"git\s+push\b[^|;&]*\s\+[\w./-]+:",
     "push con refspec '+' = force-push encubierto"),
    (r"git\s+push\b[^|;&]*--mirror",
     "push --mirror pisa TODAS las refs del remoto"),
    (r"git\s+reset\s+(--hard|--merge|--keep)\b",
     "reset --hard descarta el working tree, incluido el trabajo sin commitear de OTROS agentes"),
    (r"git\s+clean\b[^|;&]*-[a-z]*f",
     "git clean -f borra archivos no trackeados sin papelera (.env, capturas, trabajo ajeno)"),
    (r"git\s+branch\b[^|;&]*\s-D\b",
     "borrado forzado de rama: puede perder commits no mergeados"),
    (r"git\s+(filter-branch|filter-repo)\b",
     "reescritura de historia: requiere decision humana"),
    (r"git\s+update-ref\s+-d\b",
     "borrado directo de ref"),
    (r"git\s+(checkout|restore)\s+(--\s+)?\.(\s|$)",
     "descarte MASIVO del working tree; para revertir un archivo usa: git checkout -- <ruta>"),
    (r"git\s+restore\b[^|;&]*--staged[^|;&]*\s\.(\s|$)",
     "descarte masivo del staging"),
    (r"git\s+stash\s+(drop|clear)\b",
     "borra stashes que pueden ser de otra sesion"),
    (r"git\s+worktree\s+remove\b[^|;&]*--force",
     "remove --force de worktree descarta cambios sin commitear"),
    (r"\brm\s+-[a-z]*r[a-z]*f|\brm\s+-[a-z]*f[a-z]*r",
     "rm -rf"),           # se refina abajo con _RM_SEGURO
    (r"remove-item\b[^|;&]*-recurse[^|;&]*-force",
     "Remove-Item -Recurse -Force"),   # idem
    (r"drop\s+(table|database|schema)\b",
     "DROP sobre una base: destruye estado real"),
    (r"(^|[;&|]\s*)(rm|erase|unlink|remove-item)\s+(-{1,2}\S+\s+)*[^\s|;&]*\.(db|sqlite|sqlite3)(\s|$|\")",
     "borrado de una base de estado local: es estado real, no cache"),
    (r"git\s+commit\b[^|;&]*--no-verify|git\s+commit\b[^|;&]*\s-n\b",
     "--no-verify saltea el hook que exige la linea de INDEX.md (CLAUDE.md §j)"),
]

# rm -rf / Remove-Item -Recurse -Force se permiten SOLO sobre rutas temporales.
_RM_SEGURO = re.compile(
    r"(temp|tmp|scratchpad|__pycache__|\.pytest_cache|node_modules|"
    r"[\\/]dist([\\/\s]|$)|\.ruff_cache|[\\/]\.vite([\\/\s]|$)|\.vercel|"
    r"playwright-report|test-results)", re.I)
_RM_PATRON = re.compile(r"\brm\s+-[a-z]*[rf]|remove-item\b[^|;&]*-recurse", re.I)

# --- alcance amplio: ASK -------------------------------------------------
# (regex, motivo, solo_orquestador).
# `solo_orquestador=True` marca lo que el CONTRATO reserva al orquestador: para el
# humano sigue siendo `ask`; para un subagente es `deny`.
_ASK = [
    (r"git\s+push\b",
     "publicar en el remoto es visible para todos: lo confirma el humano", True),
    (r"git\s+commit\b",
     "solo el ORQUESTADOR commitea (CONTRATO §5). Si sos un agente de trabajo, no commitees: "
     "devolve el diff y dejalo en el working tree", True),
    (r"git\s+add\s+(-A\b|--all\b|\.(\s|$))",
     "nunca 'git add .' a ciegas: stagea solo los archivos de TU ficha", True),
    (r"git\s+commit\b[^|;&]*--amend",
     "amend reescribe un commit ya hecho", True),
    (r"git\s+(rebase|cherry-pick|merge)\b",
     "integracion de historia: la decide el orquestador", True),
    (r"git\s+checkout\s+-b|git\s+switch\s+-c",
     "crear rama cambia el aislamiento acordado", False),
    (r"(taskkill|kill)\b[^|;&]*(/f|-9)",
     "matar procesos puede tumbar el dev server :5173 que otra sesion esta verificando", False),
    (r">\s*[^|;&]*\.env(\s|$)|set-content[^|;&]*\.env(\s|$)",
     "escritura sobre .env: secretos y config viva", False),
]

_DENY_C = [(re.compile(p, re.I), m) for p, m in _DENY]
_ASK_C = [(re.compile(p, re.I), m, solo) for p, m, solo in _ASK]

# El hook mira la línea ENTERA, así que un heredoc que DOCUMENTA un comando
# peligroso ("no corras DROP TABLE") se veía igual que ejecutarlo. Para DROP se
# exige además un cliente SQL o un archivo de base en el mismo comando; si no, es prosa.
_CTX_SQL = re.compile(r"(sqlite3?\b|psql\b|mysql\b|mariadb\b|\.db\b|\.sql\b|execute(script)?\s*\()", re.I)

_MOTIVO_SUBAGENTE = (
    "lo intento un SUBAGENTE y esta operacion es exclusiva del orquestador "
    "(CLAUDE.md §o.2: un solo committer). No es algo que el humano pueda confirmar por vos: "
    "devolve el diff en el working tree y que lo cierre el orquestador. Motivo original: "
)


def evaluar(cmd: str, es_subagente: bool = False):
    """(decision, motivo) con decision en {None, 'deny', 'ask'}.

    `es_subagente=True` convierte en `deny` las operaciones marcadas como
    exclusivas del orquestador. El default es False para que `evaluar(cmd)`
    siga significando exactamente lo mismo que antes.
    """
    if not cmd or not cmd.strip():
        return None, ""
    for rx, motivo in _DENY_C:
        if not rx.search(cmd):
            continue
        if motivo.startswith("DROP") and not _CTX_SQL.search(cmd):
            continue
        # rm -rf / Remove-Item: solo se bloquea si NO apunta a una ruta temporal.
        if "rm -rf" in motivo or "Remove-Item" in motivo:
            if _RM_SEGURO.search(cmd):
                continue
            return "deny", ("borrado recursivo forzado fuera de rutas temporales. "
                            "Si de verdad hace falta, lo corre el humano en su terminal.")
        return "deny", motivo
    for rx, motivo, solo_orq in _ASK_C:
        if rx.search(cmd):
            if solo_orq and es_subagente:
                return "deny", _MOTIVO_SUBAGENTE + motivo
            return "ask", motivo
    return None, ""


# --- quién llama ---------------------------------------------------------

# Valor de `promptSource` con el que nace una sesión lanzada por el SDK, o sea
# un subagente. Los humanos nacen 'system' (slash command) o 'typed'.
_NACIMIENTO_SDK = "sdk"


def _nacimiento(transcript: str, ventana_bytes: int = 262144):
    """(primer promptSource, hubo_sidechain) leyendo solo la CABECERA del archivo.

    Se mira la cabecera y no la cola porque lo que se busca es cómo NACIÓ la
    sesión: es una propiedad fija del transcript, no del momento. Además acota
    el costo, que importa porque este hook corre en cada comando.
    """
    try:
        with open(transcript, "rb") as f:
            cabecera = f.read(ventana_bytes)
    except OSError:
        return None, False
    for linea in cabecera.split(b"\n"):
        if not linea.strip():
            continue
        try:
            entry = json.loads(linea.decode("utf-8", "replace"))
        except ValueError:
            continue                      # la última puede venir cortada por la ventana
        if not isinstance(entry, dict):
            continue
        if entry.get("isSidechain"):      # si alguna versión sí lo marca, vale
            return entry.get("promptSource"), True
        if entry.get("promptSource"):
            return entry["promptSource"], False
    return None, False


def es_subagente(payload: dict) -> bool:
    """¿El que pide correr el comando es un SUBAGENTE?

    Fail-open A PROPÓSITO: si no se puede determinar (no hay `transcript_path`,
    el archivo no existe, no parsea, o ninguna entrada dice cómo nació la
    sesión), devuelve False y el comando se queda con el veredicto de siempre.
    La detección solo puede ENDURECER; nunca deja pasar algo que antes se frenaba.
    """
    transcript = payload.get("transcript_path") or ""
    if not transcript or not os.path.isfile(transcript):
        return False
    origen, sidechain = _nacimiento(transcript)
    return bool(sidechain or origen == _NACIMIENTO_SDK)


def main() -> int:
    # La salida la parsea Claude Code como JSON. En Windows, `print` usa la
    # codepage de la consola (cp1252) y un "—" puede salir como byte inválido.
    # Doble red: stdout en UTF-8 y JSON en ASCII puro con escapes \uXXXX.
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except (AttributeError, ValueError):
        pass
    try:
        payload = json.loads(sys.stdin.read() or "{}")
    except Exception:
        return 0
    try:
        entrada = payload.get("tool_input") or {}
        cmd = str(entrada.get("command") or "")
        try:
            sidechain = es_subagente(payload)
        except Exception:
            sidechain = False      # detectar quién llama nunca puede romper el hook
        decision, motivo = evaluar(cmd, es_subagente=sidechain)
        if decision is None:
            return 0
        # AUTO-CONFIRMACIÓN: apagada por defecto. Se activa solo si el usuario
        # define PORTAFOLIO_GUARD_AUTO_OK=1; los `deny` NO cambian.
        auto_ok = os.environ.get("PORTAFOLIO_GUARD_AUTO_OK", "0").strip().lower() \
            in ("1", "true", "si", "sí", "yes")
        if decision == "ask" and auto_ok:
            decision, etiqueta = "allow", "AUTO-CONFIRMADO"
        else:
            etiqueta = "BLOQUEADO" if decision == "deny" else "CONFIRMACION REQUERIDA"
        razon = (
            f"[guard_comandos] {etiqueta}: {motivo}.\n"
            f"Comando: {cmd[:300]}\n"
            "Regla: .claude/orquestador/CONTRATO_ORQUESTADOR.md seccion 5 "
            "(reglas de commit y de escalado)."
        )
        print(json.dumps({"hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": decision,
            "permissionDecisionReason": razon,
        }}, ensure_ascii=True))
    except Exception:
        return 0
    return 0


if __name__ == "__main__":
    sys.exit(main())

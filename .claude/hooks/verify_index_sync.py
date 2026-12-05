#!/usr/bin/env python
# ─────────────────────────────────────────────────────────────
# Enforcement del protocolo INDEX (.claude/CLAUDE.md §j)
#
# Dos modos, un solo criterio: "hubo cambios → hay línea nueva en INDEX.md".
#
#   commit-msg <archivo-mensaje>   (instalado en .git/hooks/commit-msg)
#       Rechaza el commit si no agrega a .claude/INDEX.md una línea
#       `- [YYYY-MM-DD] ...` con la fecha de HOY.
#       Se saltea con: `[wip]` en el mensaje, merges, o `git commit --no-verify`.
#       Instalar (clon nuevo; .git/hooks no se versiona), desde la raíz del repo:
#         printf '#!/bin/sh\nPY=$(command -v python || command -v python3) || exit 0\nexec "$PY" "$(git rev-parse --show-toplevel)/.claude/hooks/verify_index_sync.py" commit-msg "$1"\n' > .git/hooks/commit-msg && chmod +x .git/hooks/commit-msg
#
#   stop                            (hook Stop de Claude Code, .claude/settings.json)
#       Lee el transcript de la sesión. Si en el turno actual se editó código
#       y después no se escribió INDEX.md, frena el cierre UNA vez
#       (stop_hook_active evita el bucle) y le pide al agente la línea.
#
# Fail-open: ante cualquier error inesperado sale 0 — un bug acá no puede
# trabar commits ni sesiones.
# ─────────────────────────────────────────────────────────────

import datetime
import json
import os
import re
import subprocess
import sys

INDEX_REL = ".claude/INDEX.md"
# Raíz del repo: este archivo vive en <repo>/.claude/hooks/
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FORMATO = "- [YYYY-MM-DD] [nombre-del-chat-o-agente] → archivo-modificado — qué hiciste en una frase"
_NO_CODIGO = (".md", ".txt")
_EDIT_TOOLS = {"Write", "Edit", "MultiEdit", "NotebookEdit"}
_SHELL_TOOLS = {"Bash", "PowerShell"}
_ESCRITURA_SHELL = re.compile(r">>|>\s*\S*INDEX\.md|Add-Content|Set-Content|Out-File|\btee\b|sed\s+-i|\.write", re.I)
# `.claude/bitacora.py` es la vía recomendada de §j y NO nombra INDEX.md en el
# comando: sin esto, usarla bien y que el hook frene igual.
_BITACORA_CLI = re.compile(r"bitacora\.py", re.I)


def _hoy() -> str:
    return datetime.date.today().isoformat()


def _git(*args: str) -> str:
    return subprocess.run(["git", *args], capture_output=True, text=True,
                          encoding="utf-8", errors="replace").stdout


# ── commit-msg ───────────────────────────────────────────────

def lineas_index_agregadas(diff: str, fecha: str) -> list[str]:
    patron = re.compile(r"^\+- \[" + re.escape(fecha) + r"\] ")
    return [l for l in diff.splitlines() if patron.match(l)]


def modo_commit_msg(msg_path: str) -> int:
    with open(msg_path, encoding="utf-8", errors="replace") as f:
        mensaje = f.read()
    if re.search(r"\[wip\]", mensaje, re.I):
        return 0
    git_dir = _git("rev-parse", "--git-dir").strip()
    if git_dir and os.path.exists(os.path.join(git_dir, "MERGE_HEAD")):
        return 0

    hoy = _hoy()
    diff = _git("diff", "--cached", "-U0", "--", INDEX_REL)
    if lineas_index_agregadas(diff, hoy):
        return 0

    print(
        "\n⛔ COMMIT RECHAZADO — protocolo INDEX (.claude/CLAUDE.md §j)\n"
        f"   El commit no agrega ninguna línea con fecha de hoy a {INDEX_REL}.\n\n"
        "   Agregá (una línea por archivo tocado) y stageala:\n"
        f"     {FORMATO.replace('YYYY-MM-DD', hoy)}\n"
        f"     git add {INDEX_REL}\n\n"
        "   Si el commit NO cierra una tarea: poné [wip] en el mensaje,\n"
        "   o usá git commit --no-verify.\n",
        file=sys.stderr,
    )
    return 1


# ── stop ─────────────────────────────────────────────────────

def _es_turno_humano(entry: dict) -> bool:
    if entry.get("type") != "user" or entry.get("isMeta") or entry.get("isSidechain"):
        return False
    content = (entry.get("message") or {}).get("content")
    if isinstance(content, str):
        return True
    return isinstance(content, list) and not any(
        isinstance(i, dict) and i.get("type") == "tool_result" for i in content)


def _es_index(path: str) -> bool:
    return path.replace("\\", "/").endswith(INDEX_REL)


def _fuera_del_repo(path: str, raiz: str = None) -> bool:
    """Un archivo fuera del repo no es «código editado» del proyecto.

    Falso positivo real y repetido: scripts temporales en el scratchpad de la
    sesión hacían que el hook frenara el cierre aunque INDEX.md sí se hubiera
    escrito. Ante la duda (ruta relativa o irresoluble) se considera DENTRO del
    repo: el guard no se afloja.
    """
    raiz = os.path.abspath(raiz or REPO_ROOT)
    try:
        abs_path = os.path.abspath(path)
        return os.path.commonpath([abs_path, raiz]) != raiz
    except (ValueError, OSError):   # p.ej. otra unidad en Windows
        return True


def evaluar_turno(entries: list[dict]) -> tuple[bool, list[str]]:
    """(falta_index, archivos_de_codigo_editados_despues_del_ultimo_INDEX) del turno actual."""
    inicio = 0
    for n, e in enumerate(entries):
        if _es_turno_humano(e):
            inicio = n
    pendientes: list[str] = []
    for e in entries[inicio:]:
        # Las ediciones de un SUBAGENTE (isSidechain) cuentan igual que las propias:
        # con el orquestador despachando el trabajo a agentes, filtrarlas dejaba el
        # protocolo INDEX sin ningún control real.
        if e.get("type") != "assistant":
            continue
        for item in (e.get("message") or {}).get("content") or []:
            if not isinstance(item, dict) or item.get("type") != "tool_use":
                continue
            nombre, entrada = item.get("name"), item.get("input") or {}
            if nombre in _EDIT_TOOLS:
                path = str(entrada.get("file_path") or entrada.get("notebook_path") or "")
                if _es_index(path):
                    pendientes = []
                elif (path and not path.lower().endswith(_NO_CODIGO)
                      and not _fuera_del_repo(path)):
                    pendientes.append(os.path.basename(path))
            elif nombre in _SHELL_TOOLS:
                cmd = str(entrada.get("command") or "")
                if _BITACORA_CLI.search(cmd) and " --check" not in cmd:
                    # Vía recomendada por §j: escribe INDEX.md sin nombrarlo ni
                    # redirigir, así que no la ven las dos condiciones de abajo.
                    pendientes = []
                elif "INDEX.md" in cmd and _ESCRITURA_SHELL.search(cmd):
                    pendientes = []
    return bool(pendientes), sorted(set(pendientes))


def modo_stop(payload: dict) -> int:
    if payload.get("stop_hook_active"):
        return 0
    transcript = payload.get("transcript_path") or ""
    if not os.path.isfile(transcript):
        return 0
    entries = []
    with open(transcript, encoding="utf-8", errors="replace") as f:
        for line in f:
            try:
                entries.append(json.loads(line))
            except ValueError:
                continue
    falta, archivos = evaluar_turno(entries)
    if not falta:
        return 0
    razon = (
        "⛔ PROTOCOLO INDEX (.claude/CLAUDE.md §j): en este turno se editó código "
        f"({', '.join(archivos[:8])}) y después no se escribió .claude/INDEX.md.\n"
        f"Si la tarea está cerrando: agregá una línea por archivo con el formato «{FORMATO.replace('YYYY-MM-DD', _hoy())}».\n"
        "Si NO está cerrando (quedan pasos o esperás al usuario): decilo en una línea y terminá; "
        "este aviso no se repite en este turno."
    )
    print(json.dumps({"decision": "block", "reason": razon}, ensure_ascii=False))
    return 0


def main(argv: list[str]) -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except (AttributeError, ValueError):
        pass
    try:
        if len(argv) >= 3 and argv[1] == "commit-msg":
            return modo_commit_msg(argv[2])
        if len(argv) >= 2 and argv[1] == "stop":
            return modo_stop(json.loads(sys.stdin.read() or "{}"))
    except Exception:  # fail-open: nunca trabar por un bug del verificador
        return 0
    print("uso: verify_index_sync.py commit-msg <archivo> | stop", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

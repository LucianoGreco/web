#!/bin/bash

# ─────────────────────────────────────────────────────────────
# PostToolUse[Write|Edit] hook — Portafolio Luciano Greco
# Se ejecuta después de cada Write o Edit en cualquier archivo.
# Recuerda al agente actualizar INDEX.md si la tarea está cerrando.
# No interrumpe — solo avisa.
# ─────────────────────────────────────────────────────────────

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
INDEX="$REPO_ROOT/.claude/INDEX.md"

# Claude Code pasa el evento como JSON por stdin (tool_input.file_path, session_id).
# TOOL_INPUT_FILE_PATH queda como respaldo si alguien lo setea a mano.
PAYLOAD=""
if [ ! -t 0 ]; then
  PAYLOAD="$(cat)"
fi
_json_str() {
  printf '%s' "$PAYLOAD" | sed -n "s/.*\"$1\"[[:space:]]*:[[:space:]]*\"\([^\"]*\)\".*/\1/p" | head -1 | sed 's/\\\{1,\}/\//g'
}
ARCHIVO_MODIFICADO="${TOOL_INPUT_FILE_PATH:-$(_json_str file_path)}"
ARCHIVO_MODIFICADO="${ARCHIVO_MODIFICADO:-desconocido}"
SESION="$(_json_str session_id)"
SESION="${SESION:-sin-sesion}"

# Normalizar separadores para que los patrones funcionen en Windows.
ARCHIVO_MODIFICADO_NORM="$(printf '%s' "$ARCHIVO_MODIFICADO" | tr '\\' '/')"

# Gobernanza del cambio normativo [CLAUDE.md §j.1]:
# se registra si la sesión tocó código; al editar CLAUDE.md/MASTER_PLAN.md sin
# código previo en la sesión, se recuerda la regla del "changelog mínimo".
MARCA_CODIGO="${TMPDIR:-/tmp}/portafolio_hook_codigo_${SESION}"
case "$ARCHIVO_MODIFICADO_NORM" in
  desconocido|*.md|*.txt) ;;
  *) touch "$MARCA_CODIGO" 2>/dev/null ;;
esac
case "$ARCHIVO_MODIFICADO_NORM" in
  *.claude/CLAUDE.md|*/MASTER_PLAN.md)
    if [ ! -f "$MARCA_CODIGO" ]; then
      echo ""
      echo "GOBERNANZA NORMATIVA - $(basename "$ARCHIVO_MODIFICADO_NORM") (CLAUDE.md §j.1)"
      echo "   Esta sesión todavía no modificó código."
      echo "   - Edición sustantiva: commitearla en el MISMO commit que el código que la motiva."
      echo "   - Solo documental: commit propio en esta sesión, con el ID (WEB-NNN) en el mensaje."
      echo "   - La línea de INDEX debe citar el origen (WEB-NNN, P0 <ID> o «pedido del usuario»)."
    fi
    ;;
esac

# No avisar si el archivo modificado ES el INDEX (evita loop)
if [[ "$ARCHIVO_MODIFICADO_NORM" == *"INDEX.md"* ]]; then
  exit 0
fi

# No avisar en archivos temporales o de cache
if [[ "$ARCHIVO_MODIFICADO_NORM" == *"__pycache__"* ]] || \
   [[ "$ARCHIVO_MODIFICADO_NORM" == *".pyc"* ]] || \
   [[ "$ARCHIVO_MODIFICADO_NORM" == *".db-wal"* ]] || \
   [[ "$ARCHIVO_MODIFICADO_NORM" == *".db-shm"* ]] || \
   [[ "$ARCHIVO_MODIFICADO_NORM" == *"node_modules"* ]] || \
   [[ "$ARCHIVO_MODIFICADO_NORM" == *"/dist/"* ]]; then
  exit 0
fi

# Mostrar recordatorio
echo ""
echo "RECORDATORIO INDEX - Portafolio Luciano Greco"
echo "   Archivo modificado: $(basename "$ARCHIVO_MODIFICADO_NORM")"
echo ""
echo "   Si esta es la ÚLTIMA acción de tu tarea:"
echo "   -> Agregá una línea con: python .claude/bitacora.py \"...\""
echo ""
echo "   Formato:"
echo "   - [$(date +%Y-%m-%d)] [nombre-chat] -> $(basename "$ARCHIVO_MODIFICADO_NORM") - qué hiciste"
echo ""
echo "   (Si todavía hay más pasos, ignorá este mensaje)"
echo ""

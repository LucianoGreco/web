#!/bin/bash

# ─────────────────────────────────────────────────────────────
# SessionStart hook — Portafolio Luciano Greco
# Se ejecuta al abrir cualquier chat de Claude Code en este proyecto.
# Muestra el estado actual de INDEX.md para que el agente arranque con
# contexto sin que el usuario tenga que explicar nada.
# ─────────────────────────────────────────────────────────────

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
INDEX="$REPO_ROOT/.claude/INDEX.md"

echo "=============================================================="
echo "  Portafolio Luciano Greco — web"
echo "  Contexto cargado automaticamente"
echo "=============================================================="
echo ""

# Mostrar las últimas entradas reales de INDEX (ignora vacías, comentarios y tablas).
if [ -f "$INDEX" ]; then
  echo "ULTIMAS ENTRADAS EN INDEX.md:"
  echo "--------------------------------------------------------------"
  grep -v "^$\|^#\|^>\|^|\|^<!--" "$INDEX" | tail -15
  echo ""
else
  echo "AVISO: INDEX.md no encontrado en .claude/"
  echo "   Crear: $INDEX"
  echo ""
fi

# Recordatorio del protocolo
echo "--------------------------------------------------------------"
echo "PROTOCOLO ACTIVO:"
echo "   1. Lee INDEX.md antes de arrancar cualquier tarea"
echo "   2. Al terminar: python .claude/bitacora.py \"- [fecha] [chat] -> archivo - que hiciste\""
echo "   3. Formato: - [YYYY-MM-DD] [chat] -> archivo - que hiciste"
echo "   4. Sin esa linea, la tarea NO esta cerrada"
echo "--------------------------------------------------------------"
echo ""

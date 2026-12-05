#!/usr/bin/env bash
# Instala los hooks git versionados de este repo. Idempotente.
# Uso (Git Bash):  bash .claude/hooks/instalar-hooks.sh
set -euo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$RAIZ"

if [ ! -d .git ]; then
  echo "ERROR: $RAIZ no es la raíz de un repo git." >&2
  exit 1
fi

cp .claude/hooks/commit-msg .git/hooks/commit-msg
chmod +x .git/hooks/commit-msg
echo "OK: .git/hooks/commit-msg instalado."

if command -v pre-commit >/dev/null 2>&1; then
  pre-commit install
  echo "OK: .git/hooks/pre-commit instalado via pre-commit."
else
  echo "AVISO: pre-commit no esta en PATH; instala con 'pip install pre-commit' y corre 'pre-commit install'." >&2
fi

"""Chequeo de claves escritas en la config de Claude Code.

Busca contraseñas, claves y tokens dentro de .claude/settings.json y
.claude/settings.local.json (ese archivo no se sube a git, nadie lo revisa).

- Solo LEE. No modifica nada.
- NUNCA imprime un secreto: muestra línea, tipo y los primeros 4 caracteres + ***.
  Las contraseñas no muestran nada.
- Sale con código 1 si encuentra algo (sirve como control automático).

Uso:  python .claude/hooks/chequeo_claves.py [archivo ...]
"""
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent  # carpeta .claude/
POR_DEFECTO = [RAIZ / "settings.json", RAIZ / "settings.local.json"]

# (tipo, regex, mostrar_valor)
PATRONES = [
    ("clave de Google", re.compile(r"AIzaSy[A-Za-z0-9_\-]{25,}"), True),
    ("clave Supabase", re.compile(r"sb_secret_[A-Za-z0-9_\-]{10,}"), True),
    ("clave Groq", re.compile(r"gsk_[A-Za-z0-9]{20,}"), True),
    ("clave Anthropic", re.compile(r"sk-ant-[A-Za-z0-9_\-]{20,}"), True),
    ("clave OpenAI", re.compile(r"sk-[A-Za-z0-9_\-]{30,}"), True),
    ("token GitHub", re.compile(r"ghp_[A-Za-z0-9]{30,}"), True),
    ("token GitHub fine-grained", re.compile(r"github_pat_[A-Za-z0-9_]{20,}"), True),
    ("token Slack", re.compile(r"xoxb-[A-Za-z0-9\-]{20,}"), True),
    ("token Meta", re.compile(r"EAA[A-Za-z0-9]{60,}"), True),
    ("clave AWS", re.compile(r"AKIA[A-Z0-9]{12,}"), True),
    ("token JWT", re.compile(r"eyJ[A-Za-z0-9_\-]{30,}\.[A-Za-z0-9_\-]{10,}"), True),
    ("contraseña", re.compile(r"(?i)\b[A-Z_]*(?:PW|PASS|PASSWORD|PASSWD)[A-Z_]*=[^\s'\"\\]{4,}"), False),
    ("secreto en header", re.compile(r"(?i)x-[a-z\-]*secret'?\s*=\s*'?[A-Za-z0-9_\-]{12,}"), False),
    ("clave en URL", re.compile(r"(?i)[?&](?:key|token|api_key|apikey)=[A-Za-z0-9_\-]{16,}"), False),
    ("login de Cloudflare", re.compile(r"argotunnel\?[^\s\"]*callback=[^\s\"]{20,}"), False),
]


def enmascarar(valor: str) -> str:
    return valor[:4] + "***"


def revisar(ruta: Path) -> int:
    if not ruta.exists():
        print(f"(no existe: {ruta.name})")
        return 0
    hallazgos = 0
    texto = ruta.read_text(encoding="utf-8", errors="replace")
    for n, linea in enumerate(texto.splitlines(), 1):
        for tipo, rx, mostrar in PATRONES:
            m = rx.search(linea)
            if not m:
                continue
            hallazgos += 1
            detalle = f" ({enmascarar(m.group(0))})" if mostrar else ""
            print(f"{ruta.name}:{n}  {tipo}{detalle}")
            break  # un hallazgo por línea alcanza
    return hallazgos


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    archivos = [Path(a) for a in sys.argv[1:]] or POR_DEFECTO
    total = sum(revisar(a) for a in archivos)
    if total:
        print(f"\nRESULTADO: {total} línea(s) con claves. Cambiá esas claves y borrá las líneas.")
        return 1
    print("RESULTADO: sin claves a la vista.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

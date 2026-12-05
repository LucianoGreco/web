# ESTADO DEL SISTEMA — snapshot operativo

> **Snapshot fechado, no fuente de verdad.** Fecha: **2026-12-03** (hora local, Argentina).
> Método: comandos ejecutados en el working tree, salidas reales; no se copiaron cifras de otro
> proyecto. Reemplaza cualquier estado anterior. Antes de citarlo, contrastar contra el código.

## 1. Semáforo

| Capacidad | Estado | Evidencia |
|---|---|---|
| Build de producción | ✅ | `npm run build` → 2.217 módulos, 334 ms, exit 0 |
| Lint | ✅ | `npm run lint` → exit 0; 1 warning preexistente en `review-linkedin.js` |
| Tests automatizados | ⚠️ no existe | `package.json` no tiene script `test` ni carpeta `tests/` |
| Preview local | ✅ | `dist/` servido en 4173; MCP cargó la home |
| MCP Playwright | ✅ | handshake, 22 tools, navegación y captura OK (ver §2) |
| Bitácora | ✅ | `--check` válido exit 0; inválido exit 1 y no escribe |
| Cola del orquestador | ✅ | `listar` 2 fichas; reserva doble rechazada; `preflight` exit 0 |
| Hook `commit-msg` | ✅ | instalado; probado en repo temporal (rechaza sin línea, acepta con línea y `[wip]`) |
| Hook `Stop` | ✅ | transcript de prueba: bloquea sin INDEX, no bloquea con INDEX/bitacora |
| Guard de comandos | ✅ | deny `reset --hard`, ask `commit`, deny para subagente |
| Secret scan | ✅ | `gitleaks detect --no-git` → no leaks; `pre-commit run --all-files` → Passed |
| CI | ⏳ sin ejecutar | YAML parseado; el primer run real requiere push a `main` |
| Subagentes | ⏳ no invocados | estructura validada; este entorno no es Claude Code |

## 2. Verificación en vivo (comandos y resultados)

### Entorno

```text
Python 3.14.10 · Node v26.13.1 · npm 11.20.0 · git 2.56.1.windows.2
gitleaks 8.18.4 · pre-commit 4.7.0
Git Bash: E:\Git\bin\bash.exe (existe)
Chrome: C:\Program Files\Google\Chrome\Application\chrome.exe (existe)
```

### Build y lint

```text
npm run lint  → exit 0 (1 warning preexistente: review-linkedin.js:59)
npm run build → exit 0; JS 274,13 kB (gzip 84,71); CSS 39,25 kB (gzip 8,56); 334 ms
```

### Bitácora

```text
python .claude/bitacora.py --check "<línea válida>" → exit 0
python .claude/bitacora.py --check "<línea sin flecha>" → exit 1, no escribe
```

### Cola

```text
cola.py listar          → 2 APROBADO (WEB-001, WEB-002)
cola.py proponer --n 2  → ambas despachables, archivos disjuntos
cola.py reservar WEB-001 --agente smoke → OK
cola.py reservar WEB-001 --agente smoke2 → exit 1 (ya reservada)
cola.py liberar WEB-001 → OK
cola.py preflight       → exit 0 (árbol sucio no frena fichas sin choque)
cola.py preguntas       → 3 preguntas ABIERTAS
```

### Hooks

```text
session-init.sh (bash y run-hook.cmd) → encabezado + protocolo; INDEX aún sin entradas al probar
post-write.sh con src/App.tsx → recordatorio de INDEX
post-write.sh con INDEX.md → sin salida
post-write.sh con CLAUDE.md sin código previo → aviso de gobernanza
guard: git reset --hard → deny; git commit → ask; subagente + commit → deny
guard: Remove-Item -Recurse -Force node_modules → sin veredicto (ruta segura)
guard: Remove-Item -Recurse -Force C:\datos → deny
verify stop: Edit App.tsx sin INDEX → block; con INDEX o bitacora → sin block
verify commit-msg: línea de hoy → 0; sin línea → 1; [wip] → 0
```

### MCP Playwright

```text
Servidor: node node_modules/@playwright/mcp/cli.js --browser chrome (config .mcp.json)
Handshake: OK (serverInfo Playwright 1.61.0-alpha-...)
Tools: 22 (navigate, screenshot, click, snapshot, console, network, etc.)
Navegación: http://localhost:4173/ → título "Luciano Greco — Desarrollador Full Stack"
Captura: mcp-smoke.png generada (artefacto temporal, borrada)
```

### Git

```text
Rama: main
Último commit: 2468565 (2026-12-02) "Configurar dominio luciano.ferreluc.ar y SEO"
Hooks instalados: .git/hooks/commit-msg, .git/hooks/pre-commit
```

## 3. Capacidades actuales

- Editar contenido y SEO sin tocar componentes (`content.ts` + `index.html`).
- Editar UI y estilos con verificación lint/build/preview.
- Auditar la UI con navegador real vía MCP.
- Orquestar fichas con reservas y commits atómicos (una vez que el humano autorice).
- Detectar secretos antes del commit y en CI.

## 4. Bloqueos humanos

- **Push y deploy:** los confirma el humano; el orquestador no pushea solo.
- **Preguntas abiertas:** WEB-Q1 (tests), WEB-Q2 (auto-confirmación), WEB-Q3 (fichas en cola).
- **CI:** falta el primer push para ver el run real.
- **Subagentes:** no se pueden invocar desde este entorno; se validan al usarlos en Claude Code.
- **Producción:** no se verificó el sitio en vivo en esta sesión; el preview local sí.

## 5. Trampas vigentes

1. `settings.local.json` con `dontAsk` deniega en silencio lo no listado (acá está en `default`).
2. `permissions.deny` matchea por prefijo; el hook es el freno real.
3. `Edit` sin `Read` en `dontAsk` se reporta como permiso denegado.
4. `index.css` es un monolito de 2.340 líneas no vacías; un token afecta todo.
5. El `.gitignore` ignora `*.png` fuera de `public/`; las capturas de QA no se versionan.
6. El build no falla por una ruta de asset rota; falla en producción. Verificar con preview.
7. Los siete puntos de SEO comparten dominio; cambiar uno solo desincroniza.
8. No hay tests: no declares «tests en verde».
9. `.claude/settings.json` usa rutas absolutas de los hooks; si el repo se mueve, hay que
   regenerarlas (los scripts ya derivan su raíz solos).

## 6. Atajos

```bash
npm run dev       # 5173
npm run lint      # oxlint
npm run build     # tsc -b && vite build
npm run preview   # 4173
python .claude/bitacora.py --check "..."
python .claude/orquestador/cola.py estado
python .claude/orquestador/cola.py preflight
python .claude/hooks/chequeo_claves.py
```

## 7. Qué reemplaza

Este snapshot reemplaza cualquier estado previo del entorno. No reemplaza a `.claude/CLAUDE.md`
(arquitectura) ni a `MASTER_PLAN.md` (prioridades). Si el código cambia, se vuelve a medir.

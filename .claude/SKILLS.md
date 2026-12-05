# SKILLS — inventario de herramientas del repo

> Inventario, no manual. Si un `SKILL.md` contradice `.claude/CLAUDE.md`, gana `CLAUDE.md`.
> Máximo **3 skills activas por sesión**. Más contexto no es más capacidad.

## 1. System A vs System B

- **System A (producto):** no existe. El portafolio no tiene agentes, tools ni pipeline propio.
- **System B (entorno de Claude Code):** skills, subagentes, commands y hooks que viven en
  `.claude/`. Es lo que inventaría este archivo.

## 2. Skills propias del proyecto

| Skill | Cuándo activarla | Contenido |
|---|---|---|
| `web-core` | Antes de tocar arquitectura, build o deploy | Stack, entry points, comandos, reglas permanentes, verificación |
| `web-contenido` | Antes de editar textos, proyectos, SEO o assets | `content.ts`, `index.html`, sitemap/robots, acoplamientos |
| `playwright-ui-supervisor` | Para auditar la UI con navegador real | MCP Playwright, capturas, desktop/mobile, reporte QA |

## 3. Skills de context engineering (13, copiadas)

Genéricas; no son específicas del portafolio. Copiadas desde el paquete
`muratcankoylan/Agent-Skills-for-Context-Engineering` el 2026-12-02.

| Skill | Cuándo activarla |
|---|---|
| `context-fundamentals` | Diseñar arquitectura de agentes y ventanas de contexto |
| `multi-agent-patterns` | Supervisor, handoffs, aislamiento de contexto |
| `context-compression` | Comprimir historial, reducir tokens en sesiones largas |
| `context-degradation` | Diagnosticar lost-in-middle, context poisoning |
| `context-optimization` | KV-cache, context budgeting, observation masking |
| `memory-systems` | Memoria persistente entre sesiones |
| `filesystem-context` | Contexto desde archivos, carga just-in-time |
| `evaluation` | Evaluar agentes, LLM-as-judge, quality gates |
| `advanced-evaluation` | Rúbricas, comparación pairwise, mitigación de sesgo |
| `tool-design` | Diseñar tools/interfaces agente-herramienta, MCP |
| `bdi-mental-states` | Modelar estados mentales BDI |
| `project-development` | Pipelines LLM, batch, estimación de costos |
| `hosted-agents` | Agentes en background, ejecución sandboxed |

**Deuda:** 13 skills genéricas son demasiado contexto para un sitio estático. No se activan por
defecto; se usan solo si la tarea lo justifica. La regla de 3 se aplica igual.

## 4. Subagentes

| Agente | Modelo | Tools | Para qué | No hace |
|---|---|---|---|---|
| `constructor` | opus | Read, Edit, Write, Bash, PowerShell, Grep, Glob | Implementar **una** ficha aprobada | Commit, push, stage, tocar INDEX/plan/tablero |
| `verificador` | opus | Read, Grep, Glob, Bash, PowerShell | Revisar el diff contra la ficha | Editar, commitear, aprobar sin evidencia |
| `limpiador` | sonnet | Read, Grep, Glob, Bash, PowerShell, Write | Informe o cuarentena aprobada | Borrar, commitear, mover sin lista |

Contratos completos en `.claude/agents/*.md`. Formatos de reporte: los define cada agente.

## 5. Slash commands

| Command | Qué hace | Escribe |
|---|---|---|
| `/orquestar` | Ciclo completo: preflight → reservar → despachar → verificar → cerrar → commit | Sí (orquestador) |
| `/orq-estado` | Solo lectura: fichas, reservas, bloqueos y próximo paso | No |

## 6. Hooks

| Evento | Matcher | Script | Efecto | Bloquea |
|---|---|---|---|---|
| `SessionStart` | — | `run-hook.cmd session-init.sh` | Muestra últimas 15 entradas + protocolo | No |
| `PostToolUse` | `Write\|Edit` | `run-hook.cmd post-write.sh` | Recuerda la línea de INDEX; avisa gobernanza | No |
| `PreToolUse` | `Bash\|PowerShell` | `guard_comandos.py` | Deny/ask según el comando completo | Sí |
| `Stop` | — | `verify_index_sync.py stop` | Frena el cierre sin línea de INDEX (una vez) | Sí |
| git `commit-msg` | — | `verify_index_sync.py commit-msg` | Rechaza commits sin línea de hoy | Sí |

`chequeo_claves.py` no es hook: es un control manual (`python .claude/hooks/chequeo_claves.py`).
`commit-msg` (sin extensión) es la fuente versionada del hook git; `instalar-hooks.sh` lo copia a
`.git/hooks/` y corre `pre-commit install` (idempotente).

Los comandos de `settings.json` usan rutas absolutas (`D:/Perfil profesional/web/.claude/...`)
porque es la forma verificada en esta máquina con Claude Code 2.1.334. Si el repo se mueve,
regeneralas; los scripts derivan su raíz solos.

## 7. Combinaciones recomendadas

- **Editar contenido:** `web-contenido` + `npm run lint` + `npm run build` + preview.
- **Editar UI:** `web-core` + `contexto_ui.md` + preview desktop/mobile.
- **Auditar UI:** `playwright-ui-supervisor` + `.mcp.json` + reporte en `.claude/reportes/`.
- **Trabajo grande:** `/orquestar` + `constructor` + `verificador` + commit del orquestador.
- **Higiene:** `limpiador` en modo INFORME; nunca en EJECUCIÓN sin lista aprobada.

## 8. Deuda de la carpeta

- 13 skills genéricas sin uso demostrado en este repo.
- No hay skill de deploy/Vercel; el README cubre el comando.
- No hay skill de testing porque no hay suite.
- `playwright-ui-supervisor` depende de Chrome instalado y de `@playwright/mcp@0.0.75` local (ya instalado y fijado en `package.json`).

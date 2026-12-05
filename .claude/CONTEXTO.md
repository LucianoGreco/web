# CONTEXTO — mapa de `.claude/` y orden de lectura

> Si no sabés dónde está algo, empezá acá. Este archivo **enlaza**; no duplica reglas.

## 1. Orden de lectura

1. `.claude/CLAUDE.md` — arquitectura, convenciones y restricciones (leer por sección).
2. `.claude/INDEX.md` — últimas 15 entradas (qué se hizo y qué quedó).
3. `.claude/META_PROCESO.md` — cuánto proceso aplicar según el tamaño.
4. El contexto del módulo que vas a tocar:
   - Contenido, SEO o assets → `.claude/contexto_contenido.md`.
   - Componentes, estilos o responsive → `.claude/contexto_ui.md`.
5. Si hay orquestación: `.claude/orquestador/CONTRATO_ORQUESTADOR.md` y
   `workspace/PLANES/00_TABLERO_ESTADO.md`.

No leas todo el cerebro en cada sesión. Primera vez o cambio de rol: sí, completo.

## 2. Mapa de archivos

| Archivo | Para qué | Cuándo leerlo |
|---|---|---|
| `CLAUDE.md` (raíz) | Regla mínima + import del cerebro | Siempre (lo carga Claude Code) |
| `.claude/CLAUDE.md` | Fuente de verdad §a–§o | Antes de arquitectura, contenido o estilos |
| `.claude/INDEX.md` | Bitácora append-only | Al abrir y al cerrar |
| `.claude/META_PROCESO.md` | Triage y definición de terminado | Antes de empezar una tarea |
| `.claude/CONTEXTO.md` | Este mapa | Cuando no sabés dónde buscar |
| `.claude/SKILLS.md` | Skills, agentes, commands y hooks | Antes de activar una herramienta |
| `.claude/estado_del_sistema.md` | Snapshot operativo fechado | Para saber qué funciona hoy |
| `.claude/contexto_contenido.md` | Contenido, tipos y SEO | Antes de editar textos o metadatos |
| `.claude/contexto_ui.md` | Componentes, CSS y responsive | Antes de editar UI |
| `.claude/bitacora.py` | Cierre de INDEX sin Edit | Al cerrar una tarea |
| `.claude/hooks/` | Frenos y contexto automático | Para entender por qué algo se bloquea |
| `.claude/agents/` | Constructor, verificador, limpiador | Al despachar trabajo |
| `.claude/commands/` | `/orquestar`, `/orq-estado` | Para operar la cola |
| `.claude/orquestador/` | Contrato, cola, preguntas, estado | Al orquestar |
| `.claude/skills/` | Skills de Claude Code | Al activar una skill |
| `.claude/reportes/` | Auditorías y QA fechados | Como evidencia, no como verdad |
| `.claude/prompts-por-chat-de-claude-code/` | Contratos de roles | Si el proyecto crece |
| `workspace/PLANES/` | Fichas y tablero | Para trabajo grande |
| `MASTER_PLAN.md` | P0/P1/P2 | Para decidir prioridad |
| `TEAM.md` | Ownership por área (informativo) | Para saber a quién preguntar |

## 3. Contexto por módulo

- **Contenido/SEO:** `src/data/content.ts` (fuente única), `index.html` (metadatos),
  `public/robots.txt` y `public/sitemap.xml`. Leer `contexto_contenido.md`.
- **UI/estilos:** `src/components/` (13 componentes), `src/App.tsx`, `src/index.css`
  (tokens + estilos). Leer `contexto_ui.md`.
- **Build/deploy:** `package.json`, `vite.config.ts`, tsconfigs, `.github/workflows/ci.yml`,
  Vercel. No hay backend ni DB.
- **Entorno de agentes:** `.claude/` (este árbol). No mezclar con código de producto.

## 4. Trabajo orquestado

- Contrato: `.claude/orquestador/CONTRATO_ORQUESTADOR.md`.
- Cola: `.claude/orquestador/cola.py` (`listar`, `proponer`, `reservar`, `liberar`, `cerrar`,
  `estado`, `preflight`, `preguntas`).
- Fichas: `workspace/PLANES/NN_WEB_PLAN_IMPLEMENTACION.md`.
- Tablero: `workspace/PLANES/00_TABLERO_ESTADO.md`.
- Reservas: `.claude/orquestador/estado.json` (efímero, gitignoreado).
- Escaladas: `.claude/orquestador/PREGUNTAS_ABIERTAS.md`.

## 5. Gobernanza

- **Edición libre:** cifras medidas con fecha, marcar ✅/tachar verificado, advertencias con
  `archivo:línea`, normalizar TODOs.
- **Edición con origen:** arquitectura, convenciones, restricciones o prioridades. Requiere ficha
  aprobada, tarea P0/P1 o pedido explícito del usuario. La línea de INDEX cita el origen.
- **Un solo escritor** de `INDEX.md`, tablero, planes y `estado.json`; **un solo committer**.

## 6. Archivo e histórico

- `dist/` y `.vercel/`: generados, no se leen ni se editan.
- `.claude/reportes/`: snapshots fechados. No son fuente de verdad; contrastar contra el código.
- `test-github.js`: script suelto de Playwright, no es suite ni se actualiza salvo pedido.
- No hay bitácoras paralelas: si aparece una, se enlaza desde INDEX y se aclara que no compite.

## 7. Regla de oro

Si un documento contradice `.claude/CLAUDE.md`, gana `.claude/CLAUDE.md`. Si una skill contradice
el cerebro, gana el cerebro. Si el código contradice a ambos, se mide el código y se corrige el
documento con fecha.

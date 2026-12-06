# RESPUESTAS AL BRIEF — decisiones de diseño del entorno

> Decisiones tomadas al instalar el sistema el **2026-12-02**, con la alternativa descartada.
> Sirve para que la próxima sesión no re-litigue lo mismo. Si cambia una decisión, se agrega una
> entrada nueva; no se borra la anterior.

## D1 — Destino de la instalación

- **Decisión:** instalar en `D:\Perfil profesional\web`, el repo git real del portafolio.
- **Alternativa descartada:** la raíz `D:\Perfil profesional` (no es repo git; mezclaría el prompt
  con el proyecto).
- **Consecuencia:** todos los hooks y documentos viven en `web/`.

## D2 — Alcance del producto

- **Decisión:** tratar el sitio como SPA estática: sin backend, DB, auth, API ni router.
- **Alternativa descartada:** agregar una capa de tests/servidor para “parecerse” a LucIA.
- **Consecuencia:** la verificación es lint + build + preview; no se inventan comandos de test.

## D3 — Graphify

- **Decisión:** no instalar graphify ni su hook `PreToolUse[Glob|Grep]`.
- **Motivo:** el repo no usa `graphify-out/`; una regla sobre algo inexistente es peor que nada.

## D4 — Skills

- **Decisión:** copiar las 13 skills genéricas de context engineering y crear 3 propias:
  `web-core`, `web-contenido`, `playwright-ui-supervisor`.
- **Alternativa descartada:** copiar las skills `lucia-*` (son de otro dominio).
- **Consecuencia:** máximo 3 skills activas por sesión; las genéricas no se activan por defecto.

## D5 — MCP de Playwright

- **Decisión:** instalar `@playwright/mcp@0.0.75` como dependencia local y apuntar `.mcp.json` a
  `node_modules/@playwright/mcp/cli.js` con Chrome.
- **Alternativa descartada:** ruta global absoluta (no portable) o versión flotante.
- **Consecuencia:** el lockfile fija la versión; el MCP requiere `npm ci` en un clon nuevo.

## D6 — Guard de comandos

- **Decisión:** empezar con `ask` real para commit/push/add -A; auto-confirmación **apagada**
  (`PORTAFOLIO_GUARD_AUTO_OK` no definido).
- **Alternativa descartada:** copiar el `dontAsk` + 959 allow de LucIA.
- **Consecuencia:** el humano confirma lo amplio; lo irreversible se bloquea siempre.

## D7 — Escritor y committer únicos

- **Decisión:** el orquestador es el único que escribe INDEX, tablero, planes y `estado.json`, y el
  único que commitea. Los constructores dejan el trabajo en el working tree.
- **Alternativa descartada:** varias sesiones commiteando en paralelo.
- **Consecuencia:** `verify_index_sync.py` y `guard_comandos.py` lo fuerzan.

## D8 — Worktrees

- **Decisión:** no usarlos por defecto; aislamiento por lista de archivos y reserva.
- **Motivo:** un worktree no trae `node_modules`, `dist`, `.env` ni el preview vivo.
- **Excepción:** código puro que no necesita el entorno.

## D9 — Planes y tablero

- **Decisión:** planes en `workspace/PLANES/`, prefijo `WEB`, tablero único
  `00_TABLERO_ESTADO.md`.
- **Consecuencia:** `cola.py` parsea `*_PLAN_IMPLEMENTACION.md`; el tablero lo escribe solo el
  orquestador.

## D10 — CI

- **Decisión:** workflow con Node 22, `npm ci`, `npm run lint`, `npm run build` y gitleaks.
- **Alternativa descartada:** correr tests inexistentes o matrices de Node.
- **Consecuencia:** el primer run real requiere push; localmente solo se valida sintaxis YAML.

## D11 — Commits durante la instalación

- **Decisión:** no commitear ni stagear la instalación desde este agente.
- **Motivo:** el usuario no lo pidió y la regla del proyecto reserva el commit al orquestador/humano.
- **Consecuencia:** el working tree queda con los archivos nuevos para revisión y commit manual.

## D12 — Contenido de LucIA

- **Decisión:** copiar mecánica (scripts, hooks, formatos, contratos), no contenido (métricas,
  ADRs, fichas ESAF, reportes, decisiones de negocio).
- **Consecuencia:** todas las cifras de este repo se midieron acá y tienen fecha/método.

## D13 — Rutas de los hooks

- **Decisión:** usar rutas absolutas con barras normales en `.claude/settings.json`
  (`D:/Perfil profesional/web/.claude/...`), igual que el setup de LucIA que funciona en esta
  máquina con Claude Code 2.1.334.
- **Alternativa descartada:** `$CLAUDE_PROJECT_DIR` (más portable, pero no se pudo verificar en
  hooks de Windows).
- **Consecuencia:** si el repo se mueve de ruta, hay que regenerar las cuatro rutas de
  `settings.json`; los scripts en sí ya derivan su raíz de `__file__`/`BASH_SOURCE`.

## D14 — WEB-Q3 (fichas de auditoría)

- **Decisión (usuario, 2026-12-05):** mantener `WEB-001` y `WEB-002` en la cola y ejecutarlas
  (opción 1).
- **Consecuencia:** `WEB-001` y `WEB-002` se ejecutaron y cerraron el 2026-12-05 con reportes
  `.claude/reportes/qa-ui-2026-12-05.md` y `.claude/reportes/auditoria-a11y-seo-2026-12-05.md`.

## D15 — WEB-Q1 (suite mínima de tests)

- **Decisión (usuario, 2026-12-05):** opción 2 — agregar Playwright smoke con 3–5 casos (carga,
  secciones, enlaces y metadatos SEO), sin tests unitarios.
- **Consecuencia:** se creará la ficha `WEB-004` con alcance y comando de test; la suite corre
  contra el build de preview. No se agregan Vitest ni Testing Library.

## D16 — WEB-Q2 (auto-confirmación del guard)

- **Decisión (usuario, 2026-12-05):** opción 1 — mantener el `ask` real para commit, push y
  `git add -A`; no se define `PORTAFOLIO_GUARD_AUTO_OK`.
- **Consecuencia:** cada commit y push sigue esperando confirmación humana; los `deny` no cambian.

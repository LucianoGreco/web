# PLAN DE IMPLEMENTACIÓN — Portafolio Luciano Greco

> Fuente de verdad del estado de cada ficha. Creado: **2026-12-02**.
> Estados: `APROBADO`, `IMPLEMENTADO`, `BLOQUEADA`, `NO VIABLE`. `EN_CURSO` vive en
> `.claude/orquestador/estado.json` (reserva), no acá.
> **Nota de honestidad:** `WEB-001` y `WEB-002` se cargaron como `APROBADO` para que la cola tenga
> trabajo real y se pueda probar el pipeline. Son auditorías de solo lectura; revisalas antes de
> despachar (ver `PREGUNTAS_ABIERTAS.md` WEB-Q3).

## WEB-001 — Auditoría UI con Playwright (desktop y mobile)

Estado: IMPLEMENTADO (2026-12-05)
**Prioridad:** Alto · Esfuerzo: M
**Archivos:** `.claude/reportes/qa-ui-2026-12-02.md`
**Dependencias:** ninguna

### Contexto

El sitio no tiene suite de tests ni auditoría visual registrada. La skill
`playwright-ui-supervisor` y el MCP de Playwright ya están configurados. Hace falta una línea base
fechada para detectar regresiones de layout, enlaces rotos y problemas de interacción antes de
tocar UI.

### Cambios

1. Levantar el sitio con `npm run preview` (puerto 4173) o `npm run dev` (5173).
2. Recorrer la home completa a 1280×720 y 375×812 con el MCP de Playwright.
3. Probar: menú móvil, modal de certificados, copiar email, enlaces de proyectos, descarga de CV.
4. Revisar consola/Network: errores, 404 de assets, enlaces externos.
5. Escribir `.claude/reportes/qa-ui-2026-12-02.md` con ✅/❌/⚠️ por ítem, capturas referenciadas
   (las capturas viven en `.playwright-mcp/`, gitignoreado) y próximos pasos priorizados.

### Verificación

`npm run lint` y `npm run build` deben seguir pasando (no se toca código). El reporte debe existir y
citar la fecha, el método y las resoluciones probadas.

## WEB-002 — Auditoría de accesibilidad y SEO on-page

Estado: IMPLEMENTADO (2026-12-05)
**Prioridad:** Medio · Esfuerzo: M
**Archivos:** `.claude/reportes/auditoria-a11y-seo-2026-12-02.md`
**Dependencias:** ninguna

### Contexto

El SEO está centralizado en `index.html` + `public/robots.txt` + `public/sitemap.xml`, y hay
acoplamientos que se pueden desincronizar (canonical, OG, JSON-LD, dominio). No hay auditoría de
accesibilidad registrada (contraste, foco, headings, `alt`, navegación por teclado).

### Cambios

1. Revisar metadatos: title, description, canonical, OG, Twitter, JSON-LD, sitemap y robots.
2. Verificar que las URLs coincidan con `https://luciano.ferreluc.ar/`.
3. Revisar accesibilidad: skip link, foco visible, contraste, jerarquía de headings, `alt` de
   imágenes, cierre del modal con `Escape`, navegación por teclado del menú móvil.
4. Probar con el navegador a 375×812 y 1280×720.
5. Escribir `.claude/reportes/auditoria-a11y-seo-2026-12-02.md` con hallazgos, severidad y
   recomendación (sin aplicar cambios de código en esta ficha).

### Verificación

`npm run lint` y `npm run build` siguen pasando. El reporte debe citar archivo:línea cuando
corresponda y distinguir ✅ CONFIRMADO / 🟡 INFERIDO / 🔵 RECOMENDACIÓN.

## WEB-003 — Corregir hallazgos de accesibilidad de WEB-002

Estado: IMPLEMENTADO (2026-12-05)
**Prioridad:** Media · Esfuerzo: S
**Archivos:** `src/components/Hero.tsx`, `src/components/Education.tsx`,
`.claude/reportes/fix-a11y-2026-12-05.md`
**Dependencias:** ninguna (sale de WEB-002)

### Contexto

La auditoría de WEB-002 confirmó tres problemas menores: el `<pre>` decorativo del code-card entra
en el orden de tabulación en mobile (está dentro de `aria-hidden`), el `aria-label` de
`.hero__stack` se ignora porque el `div` no tiene rol, y el modal de certificados no aísla el fondo
con `inert`. Pedido del usuario en la sesión del 2026-12-05.

### Cambios

1. `Hero.tsx`: `tabIndex={-1}` en `<pre className="code-card__body">`.
2. `Hero.tsx`: convertir `.hero__stack` en `<ul>` y los chips en `<li>` (mantiene el `aria-label` y
   usa la semántica nativa de lista; el reset global de `ul` ya existe).
3. `Education.tsx`: renderizar el modal con `createPortal` a `document.body` y aplicar `inert` a
   `#contenido`, `.footer` y `.navbar` mientras está abierto, restaurando el estado previo en el
   cleanup. El portal evita que el `inert` de `main` alcance al propio modal.

### Verificación

`npm run lint` y `npm run build`. Re-medir con axe y tab walk a 375×812: el `<pre>` no debe ser
parada de Tab, `aria-prohibited-attr` no debe aparecer, el fondo debe quedar `inert` y el modal debe
cerrar con `Escape` devolviendo el foco a la tarjeta. Reporte en
`.claude/reportes/fix-a11y-2026-12-05.md`.

## WEB-004 — Smoke tests con Playwright

Estado: IMPLEMENTADO (2026-12-05)
**Prioridad:** Baja · Esfuerzo: S
**Archivos:** `tests/smoke.test.mjs`, `package.json`, `.github/workflows/ci.yml`, `.claude/reportes/smoke-tests-2026-12-05.md`
**Dependencias:** ninguna (decisión D15 sobre WEB-Q1)

### Contexto

No hay red automática contra enlaces rotos, secciones faltantes o metadatos desincronizados. El
usuario aprobó Playwright smoke con 3–5 casos y sin tests unitarios. `playwright` ya es
devDependency; no se agregan paquetes nuevos.

### Cambios

1. `tests/smoke.test.mjs`: 5 casos con `node:test` + `playwright`: carga y secciones, anclas del
   menú, enlaces internos/externos, metadatos SEO, menú móvil y modal.
2. `package.json`: `pretest` (build) y `test` (`node --test`), sin dependencias nuevas.
3. `.github/workflows/ci.yml`: el paso de build pasa a `npm test`, que construye vía `pretest`.
4. Reporte de la corrida local y en CI.

### Verificación

`npm test` verde en local y en CI; `npm run lint` sigue verde.

## Backlog propuesto (no son fichas todavía)

- **P2-CSS-SPLIT:** evaluar partir `src/index.css` (2.340 líneas no vacías) en capas sin regresiones.
  Requiere ficha aprobada y verificación visual completa.
- **P2-TESTS:** aprobado; la ficha es `WEB-004`.
- **P2-DEPLOY:** verificar producción después del próximo deploy y comparar con preview.

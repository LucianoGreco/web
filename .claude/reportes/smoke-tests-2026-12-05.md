# Smoke tests con Playwright (WEB-004) — 2026-12-05

**Método:** `node:test` + `playwright` 1.65.2 sobre `vite preview` (puerto 4174), Chrome real
headless. Sin dependencias nuevas: `playwright` ya estaba en devDependencies.

## Casos (5/5 OK, 9,1 s)

1. Carga 200, título y H1, y las 7 secciones (`#inicio` + las 6 del menú).
2. Las 6 anclas del menú resuelven y actualizan el hash.
3. Enlaces: anclas internas resueltas, `mailto:`/`tel:`/rutas internas válidas y externos con
   `rel` seguro cuando abren en pestaña nueva.
4. SEO: `lang` es, title, description de 50–200 caracteres, robots `index`, canonical/OG/Twitter y
   JSON-LD `Person` + `WebSite`.
5. Mobile 375×812: el menú abre y cierra con `inert`; el modal tiene `role=dialog`, el fondo queda
   `inert`, cierra con `Escape` y devuelve el foco a la tarjeta.

## Integración

- `npm test` ejecuta `pretest` (build) y `node --test tests/smoke.test.mjs`.
- CI: el paso «Build» pasa a «Build y test» (`npm test`), así el build sigue verificado.
- `npm run lint` verde (warning preexistente de `review-linkedin.js`, que no se versiona).

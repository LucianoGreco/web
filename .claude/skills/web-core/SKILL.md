---
name: web-core
description: "Arquitectura, stack, comandos y reglas permanentes del portafolio React + Vite de Luciano Greco. Usala antes de tocar build, estructura, componentes compartidos o deploy."
---

# web-core — mapa operativo del portafolio

## Qué es este proyecto

Sitio personal estático de Luciano Gabriel Greco, Desarrollador Full Stack. SPA de una página con
navegación por anclas. **No** tiene backend, base de datos, auth, router ni API. El deploy es
estático en Vercel.

## Stack verificado (2026-12-02)

- React 19.3.1 + React DOM 19.3.1
- TypeScript 7.0.2
- Vite 8.4.1 + `@vitejs/plugin-react` 6.3.1
- Oxlint 1.96.0
- `lucide-react` 1.86.0
- Fontsource Inter / Space Grotesk 5.3.0
- Playwright 1.65.2 (script suelto, no suite)
- Node local 26.13.1, npm 11.20.0

## Entry points

```text
index.html → /src/main.tsx → src/App.tsx → secciones
src/data/content.ts  ← contenido y tipos
src/index.css        ← tokens y todos los estilos
public/              ← CV, certificados, OG, robots, sitemap
```

## Comandos

```bash
npm run dev       # 5173
npm run lint      # oxlint
npm run build     # tsc -b && vite build
npm run preview   # 4173, sirve dist/
```

**No existe `npm test`.** No lo inventes. La verificación es lint + build + preview.

## Reglas permanentes

1. Un solo escritor de `INDEX.md`/tablero/planes y un solo committer: el orquestador.
2. Antes de tocar código con orquestación, reservá la ficha.
3. Al cerrar, una línea de INDEX por archivo con `python .claude/bitacora.py`.
4. No `git add .`; commit archivo por archivo.
5. No agregues backend, DB, auth ni dependencias de UI sin ficha.
6. Los `id` de sección, los tipos de `content.ts` y los tokens de `index.css` son contratos: cambialos
   con consumidores incluidos.
7. No edites `dist/`, `node_modules/`, `.vercel/` ni `package-lock.json` a mano.

## Verificación antes de cerrar

```bash
npm run lint
npm run build
npm run preview
```

Abrir 1280×720 y 375×812. Revisar consola y Network. Si hay UI nueva, probar teclado y foco.

## Cuándo NO usar esta skill

- Para editar textos o SEO: usá `web-contenido`.
- Para auditar visualmente con navegador: usá `playwright-ui-supervisor`.
- Para trabajo grande: usá `/orquestar` y el contrato del orquestador.

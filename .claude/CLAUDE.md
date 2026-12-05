# Cerebro del proyecto — Portafolio Luciano Greco

> Fuente de verdad de arquitectura, convenciones y restricciones. Se lee **por sección**, no entera.
> Snapshot medido: **2026-12-03**. Método: comandos indicados en §a sobre el working tree.
> Regla: toda cifra que aparezca en más de un documento tiene **una** fuente acá y los demás enlazan.

---

## a) Descripción del sistema (estado real del código)

**Qué es:** sitio personal estático de Luciano Gabriel Greco, Desarrollador Full Stack (San Rafael,
Mendoza). Presenta perfil, proyectos, habilidades, experiencia, formación, certificaciones y contacto.
Es una SPA de una sola página con navegación por anclas; **no** tiene backend, base de datos, auth,
router ni API propia.

**Entry point:** `index.html` → `/src/main.tsx` → `src/App.tsx` → secciones.
`src/App.tsx:20` monta `<main id="contenido" tabIndex={-1}>` con Hero, About, Projects, Skills,
Experience, Education y Contact, más Navbar, Footer y BackToTop. `src/main.tsx:8` hace
`createRoot(...).render`.

**Puertos:** dev `5173` (`npm run dev`); preview de producción `4173` (`npm run preview`).

**Qué está activo:** build de producción, lint, deploy estático en Vercel, SEO on-page
(canonical, Open Graph, Twitter Card, JSON-LD), assets de CV y certificados.

**Qué está apagado / no existe:** suite de tests automatizada (no hay script `test` ni carpeta
`tests/`), backend, base de datos, autenticación, analítica, CMS, graphify. `test-github.js` es un
script Playwright de una sola vez, **no** una suite.

**Cifras clave medidas (2026-12-03):**

| Dato | Valor | Método |
|---|---|---|
| Archivos en `src/` | 17 | `Get-ChildItem src -Recurse -File` |
| Líneas no vacías en `src/` | 4.361 | `Get-Content ... \| Where-Object { $_.Trim() }` |
| Componentes en `src/components/` | 13 | listado del directorio |
| Líneas no vacías en componentes | 1.505 | idem |
| `src/index.css` | 2.340 líneas no vacías | idem |
| `src/data/content.ts` | 472 no vacías / 492 físicas | idem + lectura completa |
| Secciones de navegación | 6 | `navItems` en `content.ts:6` |
| Proyectos / experiencias / formación / certificaciones | 7 / 3 / 3 / 3 | conteo del array en `content.ts` |
| Build | 2.217 módulos; JS 274,13 kB (gzip 84,71); CSS 39,25 kB (gzip 8,56); 334 ms (última corrida) | `npm run build` |
| Lint | 1 warning preexistente en `review-linkedin.js` | `npm run lint` (oxlint) |

**Regla de cifras:** si un número no se midió, no se escribe. Fecha y método al lado. Si cambia el
código, se vuelve a medir; no se copia el número viejo.

---

## b) Árbol de módulos con propósito

```text
web/
├── index.html              ✅ Shell HTML + SEO/OG/JSON-LD. No tiene lógica de render.
├── src/
│   ├── main.tsx            ✅ Bootstrap: fuentes, CSS global, StrictMode, createRoot.
│   ├── App.tsx             ✅ Composición de la página + skip link + fondo decorativo.
│   ├── data/content.ts     ⚠️ Fuente única del contenido editable y de sus tipos.
│   ├── components/         ✅ 13 componentes presentacionales (ver abajo).
│   └── index.css           ⚠️ Tokens de diseño + TODOS los estilos (2.340 líneas no vacías).
├── public/
│   ├── cv/                 ✅ PDF y DOCX del CV (assets binarios, no regenerables desde el repo).
│   ├── certificaciones/    ✅ Imágenes de certificados.
│   ├── luciano-greco.jpg   ✅ Retrato de portada.
│   ├── favicon.svg         ✅ Icono.
│   ├── apple-touch-icon.png✅ Icono iOS.
│   ├── og-image.png        ✅ Imagen Open Graph (regenerar si cambia la portada).
│   ├── robots.txt          ✅ Allow total + Sitemap.
│   └── sitemap.xml         ✅ Una sola URL canónica.
├── .claude/                ✅ Entorno de agentes (documentos, hooks, cola, skills).
├── workspace/PLANES/       ✅ Planes con fichas y tablero del pipeline.
├── .github/workflows/      ✅ CI (lint + build + secret scan).
├── dist/                   ⛔ Generado por el build. No editar ni versionar.
├── node_modules/           ⛔ Dependencias instaladas. No editar ni versionar.
├── .vercel/                ⛔ Config local del deploy. Gitignoreado.
└── package-lock.json       ⛔ Lockfile. No editar a mano.
```

**Componentes (`src/components/`):**

| Archivo | Rol | Estado |
|---|---|---|
| `Navbar.tsx` | Navegación fija, menú móvil, sección activa por scroll | ✅ |
| `Hero.tsx` | Portada con retrato, propuesta y estadísticas | ✅ |
| `About.tsx` | Perfil y principios de trabajo | ✅ |
| `Projects.tsx` | Tarjetas de proyectos con métricas y enlaces | ✅ |
| `Skills.tsx` | Grupos de habilidades | ✅ |
| `Experience.tsx` | Experiencia laboral | ✅ |
| `Education.tsx` | Formación + modal de certificados | ✅ |
| `Contact.tsx` | Contacto, copiar email, WhatsApp y CV | ✅ |
| `Footer.tsx` | Pie de página | ✅ |
| `Reveal.tsx` | Animación de aparición con IntersectionObserver | ✅ |
| `SectionHeading.tsx` | Encabezado reutilizable de sección | ✅ |
| `BrandIcon.tsx` | Iconos de marca propios | ✅ |
| `BackToTop.tsx` | Botón de volver arriba, oculto en contacto | ✅ |

**Qué NO hay que confundir:** `content.ts` no es configuración de build; es contenido editorial.
`index.css` no es un framework: es CSS propio con tokens. Los componentes no hacen fetch ni guardan
estado global; solo estado local de UI (menú, modal, copiado, scroll).

---

## c) Stack tecnológico verificado

| Capa | Tecnología | Versión medida | Estado |
|---|---|---|---|
| Runtime local | Node.js | 26.13.1 | ✅ |
| Package manager | npm | 11.20.0 | ✅ |
| UI | React + React DOM | 19.3.1 | ✅ |
| Lenguaje | TypeScript | 7.0.2 | ✅ |
| Bundler | Vite | 8.4.1 | ✅ |
| Plugin React | `@vitejs/plugin-react` | 6.3.1 | ✅ |
| Lint | Oxlint | 1.96.0 | ✅ |
| Iconos | `lucide-react` | 1.86.0 | ✅ |
| Fuentes | Fontsource Inter / Space Grotesk | 5.3.0 | ✅ |
| Navegador para QA | Playwright | 1.65.2 | ✅ (script suelto) |
| MCP de navegador | `@playwright/mcp` | 0.0.75 (local, exacto) | ✅ instalado |
| Deploy | Vercel (estático) | — | ✅ configurado |
| CI | GitHub Actions | — | ✅ workflow nuevo |
| Secret scan | gitleaks + pre-commit | 8.18.4 / 4.7.0 | ✅ local |

**Fuentes de verdad:** contenido → `src/data/content.ts`; estilos → `src/index.css`; SEO →
`index.html` + `public/robots.txt` + `public/sitemap.xml`; build → `vite.config.ts` + tsconfigs;
estado del pipeline → `workspace/PLANES/` + `.claude/orquestador/estado.json` (efímero).

**Comandos:** `npm run dev` · `npm run lint` · `npm run build` · `npm run preview`.
**No existe** `npm test` (verificado en `package.json:6`).

---

## d) Convenciones de código

1. **Archivos de componentes:** PascalCase (`Hero.tsx`, `SectionHeading.tsx`); datos y utilidades en
   camelCase (`content.ts`); CSS en un único `index.css`.
2. **Exportaciones:** componente con `export function X()` o `export const X`; `App` con
   `export default App` (`src/App.tsx:35`). Mantener el patrón existente.
3. **Tipos:** los contratos de contenido viven junto a los datos en `src/data/content.ts`
   (`Project`, `Certification`, `ProjectVisual`, `SkillIcon`, etc.). No duplicar tipos en componentes.
4. **Contenido:** todo texto editable va en `content.ts`; los componentes solo renderizan. No
   hardcodear copy nuevo en JSX salvo microcopy de UI.
5. **Estilos:** usar las variables de `:root` (`--bg`, `--surface`, `--accent`, `--font-body`,
   `--container`, `--radius`). No introducir colores sueltos si existe un token.
6. **Clases:** BEM-ish descriptivo (`project-card`, `section-heading`, `nav-links`); no CSS-in-JS.
7. **Imports:** relativos (`./components/Hero`); fuentes y CSS global solo en `main.tsx`.
8. **Estado:** `useState`/`useEffect` locales. No hay store global; no agregar uno para una sección.
9. **Accesibilidad:** `alt` en imágenes, `aria-*` en controles, foco visible, skip link
   (`src/App.tsx:14`). Los botones deben ser `<button>`; los enlaces, `<a>`.
10. **Responsive:** mobile-first en `index.css`; breakpoints existentes. Probar 375×812 y 1280×720.
11. **Idioma:** todo el sitio en español (`lang="es"`); nombres de archivos, tipos y claves en inglés.
12. **SEO:** título, descripción, canonical y OG se editan en `index.html`; las URLs de sitemap y
    robots deben coincidir con el dominio canónico.
13. **Assets:** imágenes en `public/` referenciadas con ruta absoluta (`/certificaciones/...`).
14. **Deuda:** `// TODO(YYYY-MM-DD, autor): descripción` — con fecha y autor, nunca suelto.
15. **Formato:** 2 espacios, sin punto y coma, comillas simples en TS/TSX (estilo actual). Oxlint
    manda; no reformatear archivos ajenos a la ficha.

---

## e) Guía de navegación — «para hacer X, ir a Y»

| Quiero… | Ir a… |
|---|---|
| Cambiar textos, proyectos, skills o contacto | `src/data/content.ts` |
| Cambiar la estructura de una sección | `src/components/<Sección>.tsx` |
| Reordenar o agregar una sección | `src/App.tsx` |
| Cambiar colores, tipografía, espaciado o responsive | `src/index.css` (tokens en `:root`) |
| Cambiar el título o la descripción SEO | `index.html` |
| Cambiar canonical, OG o JSON-LD | `index.html` |
| Cambiar la URL del sitemap | `public/sitemap.xml` y `public/robots.txt` |
| Reemplazar el CV | `public/cv/Luciano_Greco_Desarrollador.pdf` (+ `.docx`) y `contact.cv` |
| Agregar una certificación | `content.ts` (`certifications`) + imagen en `public/certificaciones/` |
| Cambiar el favicon o el icono iOS | `public/favicon.svg` / `public/apple-touch-icon.png` |
| Cambiar la foto de portada | `public/luciano-greco.jpg` + `portrait` en `content.ts` |
| Regenerar la imagen social | `public/og-image.png` + metadatos en `index.html` |
| Ver el estado del pipeline | `workspace/PLANES/00_TABLERO_ESTADO.md` |
| Ver prioridades | `MASTER_PLAN.md` §3 |
| Cerrar una tarea | `python .claude/bitacora.py "..."` |
| Orquestar fichas | `/orquestar` o `.claude/orquestador/CONTRATO_ORQUESTADOR.md` |
| Ver reservas y preguntas | `python .claude/orquestador/cola.py estado` |
| Auditar la UI | skill `playwright-ui-supervisor` + `.mcp.json` |
| Ver reglas de agentes | `.claude/SKILLS.md` y `.claude/CONTEXTO.md` |

---

## f) Zonas frágiles o en construcción

| Zona | Estado | Evidencia / nota |
|---|---|---|
| `src/index.css` monolítico | ⚠️ vigente | 2.340 líneas no vacías; un cambio de token afecta todas las secciones. No partirlo sin ficha. |
| `src/data/content.ts` como fuente única | ⚠️ vigente | Los tipos y los arrays alimentan 13 componentes; renombrar un campo rompe el build. |
| Acoplamiento SEO | ⚠️ vigente | `index.html:9` (canonical), `:31` (og:image), `:42` (JSON-LD), `public/sitemap.xml:5`, `public/robots.txt:4`. Cambiar el dominio exige tocar los cinco. |
| `.gitignore` ignora `*.png` fuera de `public/` | ⚠️ vigente | `.gitignore:16`; las capturas de Playwright no se versionan (a propósito), pero un asset nuevo fuera de `public/` se pierde. |
| Sin tests automatizados | ⚠️ vigente | No hay `test` en `package.json`; la verificación es lint + build + revisión visual. |
| `dist/` y `.vercel/` | ⛔ no tocar | Generados/config local; gitignoreados. |
| `test-github.js` | ⚠️ frágil | Script suelto de una vez; no es suite ni se corre en CI. |

---

## g) Dependencias críticas entre módulos (NO ROMPER)

1. **`content.ts` → componentes:** `Project`, `Certification`, `SkillGroup`, `PrincipleIcon` y
   `ProjectVisual` se consumen en `Projects.tsx`, `Education.tsx`, `Skills.tsx` y `About.tsx`.
   Cambiar un campo o un valor de unión rompe TypeScript.
2. **`navItems[].href` ↔ `id` de sección:** `#sobre-mi`, `#proyectos`, `#habilidades`,
   `#experiencia`, `#formacion`, `#contacto` deben existir en los componentes. Si renombrás un `id`,
   actualizá `content.ts:6` y el CSS que lo referencie.
3. **`contact.cv` ↔ archivo real:** `content.ts:25` apunta a
   `/cv/Luciano_Greco_Desarrollador.pdf`; si cambiás el nombre, actualizá el asset y el enlace.
4. **`certifications[].image` ↔ `public/certificaciones/*`:** las tres rutas deben existir; un
   rename deja imágenes rotas sin error de build.
5. **SEO ↔ dominio:** canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD, sitemap y robots
   comparten `https://luciano.ferreluc.ar/`. Cambiar uno solo desincroniza el resto.
6. **Tokens CSS ↔ componentes:** las clases usan `var(--accent)`, `var(--surface)`, etc. Borrar un
   token de `:root` deja estilos silenciosamente inválidos.
7. **`tsc -b` ↔ tsconfigs:** `tsconfig.json` referencia `tsconfig.app.json` y `tsconfig.node.json`;
   no agregar `paths` sin actualizar ambos.
8. **Build ↔ assets públicos:** Vite copia `public/` tal cual; una ruta absoluta rota no falla el
   build, falla en producción. Verificar con preview.
9. **`portrait.src` ↔ asset:** `content.ts` apunta a `/luciano-greco.jpg`; si cambiás el archivo,
   actualizá ruta, `alt` y dimensiones para evitar saltos de layout.

**Radio de impacto:** un cambio en `content.ts` o `index.css` puede afectar todas las secciones;
un cambio en `index.html` afecta SEO y previews sociales; un cambio en `public/` afecta producción
sin pasar por TypeScript.

---

## h) Restricciones del proyecto (qué no tocar)

- ⛔ **No agregar backend, base de datos, auth ni API**: el sitio es estático y se despliega en Vercel.
- ⛔ **No borrar ni renombrar** `public/cv/` ni `public/certificaciones/`: son assets binarios que no
  se regeneran desde el código.
- ⛔ **No commitear** `.env*`, `*.db*`, `dist/`, `node_modules/`, `.vercel/`,
  `.claude/settings.local.json`, `.claude/orquestador/estado.json`.
- ⛔ **No editar** `package-lock.json` a mano ni `dist/`.
- ⛔ **No cambiar el dominio canónico** en un solo archivo: seguir la lista de §g.5.
- ⛔ **No introducir claves** en `index.html`, componentes, `settings*.json` ni `.mcp.json`.
- ⛔ **No usar `git add .`**: stagear archivo por archivo (lo exige la convivencia multi-sesión).
- ⛔ **No commitear ni pushear** desde un agente de trabajo: lo hace el orquestador o el humano.
- ⚠️ **No romper los `id` de sección** sin actualizar `navItems` y los enlaces internos.
- ⚠️ **No agregar dependencias** sin justificar tamaño, licencia y alternativa nativa; el sitio es
  chico y el bundle importa.

---

## i) Glosario

| Término | Definición |
|---|---|
| SPA | Single Page Application: una sola página HTML que compone secciones por anclas. |
| Sección | Bloque con `id` navegable (`#proyectos`, `#contacto`, etc.). |
| `content.ts` | Fuente única del contenido editorial y de los tipos que lo describen. |
| Token de diseño | Variable CSS de `:root` (`--accent`, `--surface`, `--radius`). |
| OG | Open Graph: metadatos para previews en redes y mensajería. |
| Canonical | URL oficial de la página para buscadores. |
| JSON-LD | Datos estructurados Schema.org embebidos en `index.html`. |
| Preview | `npm run preview`: sirve `dist/` como en producción (puerto 4173). |
| Ficha | Unidad de trabajo con ID `WEB-NNN`, estado y lista de archivos. |
| INDEX | Bitácora append-only de `.claude/INDEX.md`. |
| Orquestador | Rol que reserva, despacha, verifica, cierra y commitea. |
| Reserva | Bloqueo temporal (90 min) de una ficha y sus archivos. |
| Árbol sucio | Working tree con cambios sin commitear; frena las fichas que tocan esos archivos. |

---

## j) Protocolo de cierre — bitácora INDEX

**Formato exacto:**

```text
- [YYYY-MM-DD] [nombre-del-chat-o-agente] → archivo-modificado — qué hiciste en una frase
```

**Reglas:**

1. Nunca borrar entradas; lo obsoleto se tacha con `~~texto~~`.
2. Una línea por archivo tocado.
3. Sin línea, la tarea **no está cerrada**.
4. Las entradas van **siempre al final** del archivo (append-only).
5. La fecha debe ser **la de hoy**; el hook `commit-msg` la exige.

**Vía recomendada:** `python .claude/bitacora.py "..."` (no requiere Read y hace append atómico).
Para varias líneas, usar un archivo y `--desde`:

```bash
python .claude/bitacora.py --desde .claude/reportes/cierre.txt
```

**Vía plan B:** `Edit`, pero **Read primero**. En modo `dontAsk`, un `Edit` sin `Read` se reporta
como denegación de permisos y hace perder tiempo.

**Enforcement:** hook `Stop` (`verify_index_sync.py stop`) y hook `commit-msg`
(`verify_index_sync.py commit-msg`). `[wip]` y los merges son la excepción.

---

## j.1) Gobernanza del cambio normativo

Dos tipos de edición sobre `CLAUDE.md` y `MASTER_PLAN.md`:

- **Libre:** corregir una cifra con valor medido y fecha; marcar ✅/tachar algo verificado; agregar
  una advertencia con `archivo:línea`; normalizar TODOs.
- **Con origen:** reescribir arquitectura, convenciones, restricciones o prioridades. Requiere
  (1) ficha aprobada, (2) tarea P0/P1 explícita, o (3) pedido explícito del usuario en esa sesión.
  La línea de INDEX debe **citar el origen** (`WEB-NNN`, `P0 <ID>` o «pedido del usuario»).
- **Changelog mínimo:** la edición sustantiva se commitea en el mismo commit que el código que la
  motiva. Si es solo documental, commit propio en la misma sesión, con el ID en el mensaje.

---

## k) Referencias al plan

- **Prioridades:** `MASTER_PLAN.md` §3 (P0/P1/P2). Esta sección **enlaza**, no duplica.
- **Planes con fichas:** `workspace/PLANES/NN_WEB_PLAN_IMPLEMENTACION.md`.
- **Tablero vigente:** `workspace/PLANES/00_TABLERO_ESTADO.md` (solo lo escribe el orquestador).
- **Reportes y QA:** `.claude/reportes/` (snapshots fechados, no fuente de verdad).
- **Estado efímero:** `.claude/orquestador/estado.json` (reservas; gitignoreado).
- **Exports o copias:** no hay; si aparecen, son snapshots y se contrastan contra el código.

---

## l) Próximos pasos de mayor impacto

Ver `MASTER_PLAN.md` §3. Resumen: P0 = mantener build/lint verdes y cerrar el protocolo INDEX;
P1 = auditoría UI con Playwright y accesibilidad/SEO; P2 = evaluar partición de `index.css`.
No mantener una lista paralela acá.

---

## m) Chats/roles especializados

| Rol | Actividad | Área | Solapamientos |
|---|---|---|---|
| Humano | Decide prioridades, credenciales y publicación | Todo | Único que aprueba push |
| Orquestador | Reserva, despacha, verifica, cierra y commitea | Pipeline | Constructor/verificador |
| Constructor | Implementa **una** ficha aprobada | Código de la ficha | Otras fichas con archivos disjuntos |
| Verificador | Revisa el diff sin editar | Calidad | Constructor |
| Limpiador | Informe o cuarentena de archivos | Higiene | Todos (solo con lista aprobada) |

Si el proyecto crece, cada rol puede tener su contrato en
`.claude/prompts-por-chat-de-claude-code/`.

---

## n) Formato de respuesta obligatorio

1. Pocas palabras. Si entra en 3 líneas, no uses 10.
2. Sin jerga en el cuerpo: no rutas `archivo:línea`, IDs de ficha ni siglas salvo que se pidan.
3. La conclusión primero.
4. Una pregunta a la vez, en castellano simple.
5. **Excepción:** si piden detalle técnico, se da completo.

---

## o) Trabajo orquestado

**Las 4 reglas de convivencia (aplican a cualquier sesión):**

1. **Un solo escritor** de `INDEX.md`, tablero, planes y `estado.json`.
2. **Un solo committer.** Si hay orquestador, commitea él.
3. **Reservá antes de tocar código.** Las reservas vencen a los 90 min.
4. **Árbol compartido, archivos disjuntos.** No se usan worktrees por defecto.

**Frenos automáticos:**

- `guard_comandos.py` (`PreToolUse[Bash|PowerShell]`): deny para lo irreversible; ask para commit,
  push, `add -A`; deny para subagentes en operaciones exclusivas del orquestador.
- `verify_index_sync.py stop` (hook `Stop`): frena el cierre sin línea de INDEX, una vez.
- `verify_index_sync.py commit-msg`: rechaza commits sin línea de hoy (`[wip]`/merge exceptuados).
- `permissions.deny` de `settings.json` es la segunda barrera; el hook es la primera.

**Límites:** 2–3 constructores en paralelo (arrancar con 2); 2 reintentos por ficha; TTL 90 min;
5–8 fichas por sesión de orquestador; modelo caro para prioridad alta y económico para baja.

**Worktree:** solo para código puro que no necesita el entorno vivo (no trae `.env`,
`node_modules`, `dist` ni servidor). Acá el default es árbol compartido.

**Comandos:** `/orquestar` y `/orq-estado`; cola en `.claude/orquestador/cola.py`; contrato en
`.claude/orquestador/CONTRATO_ORQUESTADOR.md`.

---

## Trampas conocidas

1. `Edit` sin `Read` en modo `dontAsk` se reporta como «Permission denied», no como «leé primero».
2. `settings.local.json` con `dontAsk` deniega en silencio todo lo no listado.
3. `deny` gana sobre `allow`; las listas se combinan entre archivos.
4. `permissions.deny` matchea por prefijo; `algo && git reset --hard` se le escapa. El hook lee la
   línea entera.
5. El hook no distingue ejecutar de documentar: usá `Write`/`Edit` o `bitacora.py --desde`.
6. `.git/hooks` no se versiona: en un clon nuevo hay que reinstalar `commit-msg`.
7. Los worktrees no traen `.env`, `node_modules`, `dist` ni el servidor vivo.
8. Las listas de archivos de las fichas envejecen; re-localizá con Grep antes de construir.
9. Los snapshots fechados no son fuente de verdad; contrastá contra el código.
10. Los números en documentos se desincronizan; fecha y método al lado.
11. No dupliques reglas: una fuente, muchos enlaces.
12. No hardcodees rutas de otra máquina; si usás ruta absoluta (hooks de Windows), documentá que
    hay que regenerarla al mover el repo. Los scripts derivan su raíz solos.
13. Máximo 3 skills activas; más contexto no es más capacidad.
14. No «arregles» lo que la ficha no pide.

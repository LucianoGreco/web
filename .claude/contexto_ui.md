# Contexto de UI y estilos

> Snapshot: **2026-12-03**. Cubre `src/App.tsx`, `src/components/` y `src/index.css`.
> Reglas de arquitectura en `.claude/CLAUDE.md` §d, §g y §h.

## 1. Composición

`src/App.tsx` arma la página en este orden: Navbar → Hero → About → Projects → Skills → Experience →
Education → Contact → Footer → BackToTop. Antes va un `skip-link` y un `div.site-bg` decorativo.
Las secciones tienen `id` que deben coincidir con `navItems` (`content.ts:6`); todas son focusables
con `tabIndex={-1}` para que el menú móvil pueda llevar el foco al destino.

| Componente | Estado local / efecto | Puntos de cuidado |
|---|---|---|
| `Navbar` | scroll, menú móvil, sección activa, IntersectionObserver | IDs de sección; `inert` en `main`/footer; foco al destino |
| `Hero` | ninguno | CTA, estadísticas, retrato y tarjeta de código |
| `About` | ninguno | Principios y texto de perfil |
| `Projects` | ninguno | Tarjetas, métricas, enlaces, `featured`/`flip` |
| `Skills` | ninguno | Iconos mapeados desde `SkillIcon` |
| `Experience` | ninguno | Timeline y tags |
| `Education` | modal de certificados, `Escape`, foco | `alt` de imágenes; focus trap y restauración |
| `Contact` | copiar email | Feedback de copiado; WhatsApp y CV |
| `Footer` | ninguno | Enlaces y año |
| `BackToTop` | scroll e IntersectionObserver | Se oculta al entrar en contacto |
| `Reveal` | IntersectionObserver | `prefers-reduced-motion` |
| `SectionHeading` | ninguno | Jerarquía h2/eyebrow |
| `BrandIcon` | ninguno | Iconos de marca |

No hay router, store global ni fetch. Si una interacción necesita estado, va local al componente.

## 2. CSS

`src/index.css` tiene **2.340 líneas no vacías** y concentra tokens, layout y todos los componentes.
Es un monolito deliberado: no partirlo sin ficha aprobada.

**Tokens (`:root`, líneas 1–30):** `--bg`, `--bg-soft`, `--surface`, `--surface-strong`, `--border`,
`--border-strong`, `--text`, `--text-strong`, `--muted`, `--accent`, `--accent-strong`,
`--accent-soft`, `--accent-2`, `--font-body`, `--font-display`, `--font-mono`, `--container`,
`--radius`, `--radius-lg`, `--shadow`.

**Estructura:** base/reset (líneas 30–130), `.container` (146), `.section` (184), tipografía de
sección (189–225), botones (267), Hero (485), tarjetas de proyecto (1467), y media queries al
final (2310+).

**Breakpoints existentes:** `1100–1081px`, `1080px`, `1024px`, `860px`, `720px`, `520px`,
`print` y `prefers-reduced-motion: reduce` (línea 2714).

**Convenciones:**
- Usar tokens; no introducir hex sueltos si existe variable.
- Clases descriptivas, no CSS-in-JS.
- Nuevos estilos al final, en el bloque de su componente, y su media query en el bloque existente.
- No duplicar reglas entre secciones; si dos componentes comparten patrón, extraer clase común.
- Respetar `prefers-reduced-motion` en animaciones nuevas.

## 3. Accesibilidad

- Toda imagen necesita `alt` útil (el retrato y los certificados ya lo tienen).
- Los controles interactivos deben ser `<button>`/`<a>` con foco visible.
- El modal de certificados debe cerrar con `Escape` y devolver el foco.
- El menú móvil debe poder cerrarse y no atrapar el scroll del body sin salida.
- Mantener el `skip-link` y el orden de headings.
- Verificar contraste de texto muted sobre fondos `--bg`/`--surface`.

## 4. Responsive y verificación

1. `npm run dev` (5173) o `npm run preview` (4173).
2. Revisar 1280×720 y 375×812 como mínimo.
3. Probar: menú móvil, modal de certificados, copiar email, enlaces de proyectos, descarga de CV.
4. `npm run lint` y `npm run build` antes de cerrar.
5. Para auditoría formal, usar la skill `playwright-ui-supervisor` con MCP y dejar reporte en
   `.claude/reportes/`.

## 5. Trampas

- Cambiar un `id` de sección sin actualizar `navItems` rompe la navegación y el observer del Navbar.
- Cambiar un token puede afectar todas las secciones; revisar más de una pantalla.
- `.gitignore` ignora `*.png` fuera de `public/`: las capturas de QA no se versionan (a propósito).
- Un `index.css` gigante invita a duplicar reglas; buscá antes de agregar.
- No agregar una librería de UI para un componente: el sitio no tiene dependencias de estilo.

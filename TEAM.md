# TEAM — mapa de ownership por área

> **Informativo, no normativo.** No hay acceso exclusivo ni dueño único. El freno real es la
> reserva de `.claude/orquestador/cola.py` y la lista de archivos de cada ficha.
> Medido desde `.claude/INDEX.md`, no desde git. Snapshot: **2026-12-02**.

## Estado de la medición

`INDEX.md` se creó en esta instalación y todavía **no tiene entradas históricas** (0 al momento de
escribir este archivo; las líneas de cierre se agregan al final). Por eso la columna «Tráfico» no
se puede medir aún: se completa cuando haya al menos una semana de entradas.

## Ownership por área

| Área | Archivos típicos | Tráfico (entradas INDEX) | Convención de nombre | Notas |
|---|---|---|---|---|
| Contenido | `src/data/content.ts` | Sin historial aún | camelCase; tipos junto a datos | Fuente única; editar acá, no en componentes |
| UI / componentes | `src/components/*.tsx`, `src/App.tsx` | Sin historial aún | PascalCase | 12 componentes; estado local únicamente |
| Estilos | `src/index.css` | Sin historial aún | clases descriptivas; tokens `--*` | Monolito de 1.987 líneas no vacías; no partir sin ficha |
| SEO / assets | `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/og-image.png` | Sin historial aún | rutas absolutas desde `public/` | Cambiar dominio exige tocar los cinco puntos de §g.5 |
| Build / CI | `package.json`, `vite.config.ts`, tsconfigs, `.github/workflows/` | Sin historial aún | scripts npm en inglés | No hay suite de tests; verificación = lint + build |
| Deploy | `.vercel/` (local), README | Sin historial aún | — | Solo el humano publica; `vercel deploy --prod` |
| Entorno de agentes | `.claude/**`, `workspace/PLANES/**` | Instalación 2026-12-02 | ver `.claude/SKILLS.md` | Lo escribe el orquestador, no los constructores |

## Reglas de convivencia

1. Antes de tocar un área, reservá la ficha con `python .claude/orquestador/cola.py reservar`.
2. Si otra reserva viva incluye un archivo del área, no lo toques: esperá o pedí serialización.
3. Si el área no tiene ficha (cambio trivial), aplicá igual el protocolo de INDEX.
4. Este mapa se re-mide cuando haya datos; si queda desfasado, se actualiza con fecha, no se borra.

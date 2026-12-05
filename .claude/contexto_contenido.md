# Contexto de contenido y SEO

> Snapshot: **2026-12-03**. Cubre `src/data/content.ts`, `index.html` y `public/`.
> No duplica reglas: las de arquitectura están en `.claude/CLAUDE.md` §d, §g y §h.

## 1. Fuente única

`src/data/content.ts` (472 líneas no vacías / 492 físicas) es el único lugar para texto editorial
del sitio. Los componentes **renderizan**; no hardcodean copy nuevo salvo microcopy de UI.

| Export | Contenido | Consumidores |
|---|---|---|
| `navItems` (6) | Etiquetas y anclas del menú | `Navbar`, `Footer` |
| `contact` | Nombre, rol, disponibilidad, email, teléfono, WhatsApp, ubicación, GitHub, LinkedIn, CV | `Navbar`, `Hero`, `About`, `Contact`, `Footer` |
| `heroStats` (4) | Cifras de portada | `Hero` |
| `portrait` | Retrato de portada (ruta, alt y dimensiones) | `Hero` |
| `principles` (3) | Principios de trabajo | `About` |
| `skillGroups` (6) | Grupos de habilidades | `Skills` |
| `projects` (7) | Proyectos, stack, métricas y enlaces | `Projects` |
| `experience` (3) | Experiencia laboral | `Experience` |
| `education` (3) | Formación | `Education` |
| `certifications` (3) | Certificados, imagen y texto alternativo | `Education` |

Tipos: `NavItem`, `PrincipleIcon`, `SkillIcon`, `ProjectVisual`, `ProjectLink`, `Project`,
`ProjectStatusTone`, `Certification`, `Portrait`. Si agregás un valor a una unión (`ProjectVisual`,
`SkillIcon`, `PrincipleIcon`, `ProjectStatusTone`), actualizá el componente que lo mapea o el build
falla.

## 2. Recetas de edición

### Cambiar un proyecto
1. Editá el objeto en `projects` (`content.ts:208`).
2. Mantené `id` único y `visual` dentro de `ProjectVisual`.
3. Si hay métricas, que sean medibles; no inventes números.
4. Si agregás un enlace, usá `kind: 'live' | 'repo'`.
5. Verificá que `stack` y `highlights` no prometan algo que el proyecto no hace.

### Agregar una certificación
1. Copiá la imagen a `public/certificaciones/` con un nombre estable.
2. Agregá el objeto en `certifications` (`content.ts:467`) con `image` y `alt` reales.
3. `Education` abre el modal; no hace falta tocar el componente.

### Cambiar el CV
1. Reemplazá `public/cv/Luciano_Greco_Desarrollador.pdf` (y `.docx` si existe).
2. Si cambiás el nombre, actualizá `contact.cv` (`content.ts:25`).
3. Verificá que el enlace de `Contact` descargue el archivo correcto.

### Cambiar la foto de portada
1. Reemplazá `public/luciano-greco.jpg` por el nuevo retrato (mismo nombre o actualizá la ruta).
2. Ajustá `portrait` (`content.ts:53`) con `alt`, `width` y `height` reales.
3. Si cambia la proporción, revisá el recorte de `.hero__portrait` en `index.css`.

### Cambiar datos de contacto
1. Editá `contact` (`content.ts:15`).
2. Actualizá también el `email` del JSON-LD en `index.html:49` si cambia.
3. Revisá `README.md` (documentación) para que no quede desactualizado.
4. Si cambia el teléfono, actualizá `whatsapp` y `phoneDisplay` juntos.

## 3. SEO y assets

- `index.html` es la fuente de: `<title>`, `description`, `keywords`, canonical, Open Graph,
  Twitter Card y JSON-LD. Las URLs usan `https://luciano.ferreluc.ar/`.
- `public/robots.txt` permite todo y declara el sitemap.
- `public/sitemap.xml` tiene una sola URL (la home), `changefreq=monthly`, `priority=1.0`.
- `public/og-image.png` se referencia con URL absoluta; si cambia la portada o el nombre, regenerala
  con el mismo nombre y proporción.
- `public/favicon.svg` y `public/apple-touch-icon.png` son los iconos.
- `public/luciano-greco.jpg` es el retrato de portada; se referencia desde `portrait`.
- Las imágenes de certificados y el CV **no** se regeneran desde el código: son assets binarios.

**Checklist al cambiar el dominio:** canonical (`index.html:9`), `og:url` (`:22`), `og:image`
(`:31`), `twitter:image` (`:41`), JSON-LD (`:42`), `sitemap.xml` y `robots.txt`. Los siete deben
coincidir.

## 4. Verificación

1. `npm run lint` y `npm run build`.
2. `npm run preview` y abrir `http://localhost:4173/`.
3. Revisar que no haya enlaces rotos ni imágenes faltantes (consola/Network).
4. Ver el código fuente: title, description, canonical, OG y JSON-LD actualizados.
5. Probar la sección en desktop 1280×720 y mobile 375×812.

## 5. Trampas

- El build **no** falla por una ruta de imagen rota en `public/`: falla en producción. Revisar.
- `content.ts` es TypeScript: un campo faltante o un `visual` inválido rompe `tsc -b`.
- El `.gitignore` ignora `*.png` fuera de `public/`; una imagen nueva debe ir a `public/` o no se
  versiona.
- No dupliques el mismo dato en dos arrays: si un proyecto aparece en `projects` y en `experience`,
  que sea intencional y coherente.
- Los números de portada (`heroStats`, métricas de proyectos) son afirmaciones públicas: medilos o
  quitálos.

# Portfolio profesional — Luciano Greco

Sitio personal de Luciano Gabriel Greco, Desarrollador Full Stack. Presenta perfil, proyectos, habilidades, experiencia, formación, certificaciones y vías de contacto.

## Stack

- React 19 + TypeScript
- Vite 8
- CSS propio con diseño responsive
- lucide-react para iconografía
- Fontsource: Space Grotesk + Inter
- Oxlint para linting

## Desarrollo

```bash
npm install
npm run dev
```

Abre la URL que indica Vite (por defecto `http://localhost:5173`).

## Build y preview

```bash
npm run build
npm run preview
```

El build se genera en `dist/`. `npm run preview` sirve esa carpeta para verificar la versión de producción.

## Lint

```bash
npm run lint
```

## Estructura

```text
src/
  components/       Secciones y componentes reutilizables
  data/content.ts   Todo el contenido editable del sitio
  index.css         Estilos globales y responsive
  App.tsx           Composición de la página
public/
  certificaciones/  Imágenes de certificados
  cv/               CV en PDF y DOCX
  luciano-greco.jpg Retrato de portada
  favicon.svg
  og-image.png
  apple-touch-icon.png
  robots.txt
index.html          Metadatos SEO, Open Graph y JSON-LD
```

## Editar contenido

Casi todo el contenido está centralizado en `src/data/content.ts`:

- Datos de perfil y contacto.
- Foto de portada (ruta, alt y dimensiones).
- Proyectos, skills, experiencia, formación y certificaciones.
- Enlaces de GitHub, LinkedIn y CV.

### Antes de publicar

1. Verificar que el CV exista en `public/cv/Luciano_Greco_Desarrollador.pdf`. Si se cambia el nombre, actualizar `contact.cv` en `content.ts`.

2. Revisar email, teléfono y WhatsApp en `src/data/content.ts`.

3. Si se cambia el dominio, actualizar `canonical`, `og:url`, `og:image`, `twitter:image` y JSON-LD en `index.html`, más la URL de `public/sitemap.xml` y la línea `Sitemap` de `public/robots.txt`.

4. Si se cambia el nombre o la propuesta principal, regenerar `public/og-image.png` para que coincida con la portada.

### Producción

- Sitio: https://luciano.ferreluc.ar
- GitHub: https://github.com/LucianoGreco/web
- Deploy: `vercel deploy --prod`

## Deploy

El sitio es estático y no necesita backend.

### Vercel

- Importar el repositorio.
- Framework preset: Vite.
- Build command: `npm run build`.
- Output directory: `dist`.

### Netlify

- Build command: `npm run build`.
- Publish directory: `dist`.

### Cloudflare Pages

- Build command: `npm run build`.
- Build output directory: `dist`.

## Contacto

- Email: grecolucianogabriel@gmail.com
- WhatsApp: +54 260 433 1727
- Sitios: [ferreluc.ar](https://ferreluc.ar) · [lucia.ferreluc.ar](https://lucia.ferreluc.ar)

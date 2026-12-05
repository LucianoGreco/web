---
name: web-contenido
description: "Cómo editar el contenido, los proyectos, el CV y el SEO del portafolio sin romper tipos, enlaces ni metadatos. Usala para cambios en content.ts, index.html, sitemap, robots o assets."
---

# web-contenido — contenido, CV y SEO

## Fuente única

`src/data/content.ts` (472 líneas no vacías / 492 físicas) contiene todo el texto editorial:
`navItems` (6), `contact`, `heroStats` (4), `principles` (3), `skillGroups` (6), `projects` (7),
`experience` (3), `education` (3), `certifications` (3). Los componentes solo renderizan.

## Reglas

1. Editá `content.ts`, no los componentes, para textos y datos.
2. Mantené los tipos: si agregás un `visual`, `icon` o `kind`, actualizá el mapa del componente.
3. Los `navItems[].href` deben coincidir con los `id` de sección (`#sobre-mi`, `#proyectos`,
   `#habilidades`, `#experiencia`, `#formacion`, `#contacto`).
4. `contact.cv` debe apuntar a un archivo real en `public/cv/`.
5. `certifications[].image` debe existir en `public/certificaciones/`; `alt` descriptivo obligatorio.
6. `portrait.src` debe existir en `public/`; `alt`, `width` y `height` deben coincidir con la foto.
6. No inventes métricas ni experiencia: `heroStats`, `metrics` y `highlights` son afirmaciones
   públicas.
7. El sitio está en español; nombres de archivos, tipos y claves en inglés.

## SEO

La fuente es `index.html`: title, description, keywords, canonical, Open Graph, Twitter Card y
JSON-LD. `public/robots.txt` declara el sitemap; `public/sitemap.xml` tiene la home.

**Si cambia el dominio, actualizá los siete puntos:** canonical, `og:url`, `og:image`,
`twitter:image`, JSON-LD, sitemap y robots. Todos usan `https://luciano.ferreluc.ar/`.

Si cambia el nombre o la propuesta, regenerá `public/og-image.png` con el mismo nombre.

## Assets

- CV: `public/cv/Luciano_Greco_Desarrollador.pdf` (+ `.docx`).
- Retrato de portada: `public/luciano-greco.jpg` (referenciado por `portrait`).
- Certificados: `public/certificaciones/`.
- Iconos: `public/favicon.svg`, `public/apple-touch-icon.png`.
- El `.gitignore` ignora `*.png` fuera de `public/`: todo asset nuevo va en `public/`.

## Verificación

1. `npm run lint` y `npm run build`.
2. `npm run preview` y revisar la sección.
3. Confirmar que no hay 404 en Network.
4. Ver el código fuente: metadatos actualizados.
5. Revisar 1280×720 y 375×812.

## Checklist rápido

- [ ] El dato vive en `content.ts`, no duplicado en JSX.
- [ ] El tipo sigue siendo válido.
- [ ] La ruta del asset existe y está en `public/`.
- [ ] Los enlaces internos y externos funcionan.
- [ ] El dominio es consistente en los siete puntos de SEO.
- [ ] Hay línea de INDEX al cerrar.

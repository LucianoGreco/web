# Auditoría de accesibilidad y SEO — 2026-12-05

**Método:** build de producción servido con `npm run preview` (`http://localhost:4173`), Chrome real
headless vía Playwright, `axe-core 4.10.2` (descargado a temporada, no agregado como dependencia),
recorrido de teclado y cálculo manual de contraste. Viewports 1280×720 y 375×812. Se comparó además
contra la producción (`https://luciano.ferreluc.ar/`).

**Resultado:** axe sin violaciones en los tres estados auditados (desktop, modal abierto, menú móvil
abierto). 61 chequeos propios: 0 FAIL y 11 WARN (revisiones/observaciones). Quedan **3 hallazgos
confirmados, todos menores**, y 3 recomendaciones. No se modificó código.

## Hallazgos confirmados

### ✅ CONFIRMADO — El foco entra en contenido `aria-hidden` en mobile
**Severidad:** media-baja
**Qué:** en 375 px, el `<pre class="code-card__body">` tiene overflow horizontal (341 px visibles,
393 px de contenido) y Chrome lo vuelve focusable por teclado. Está dentro de
`.code-card[aria-hidden="true"]`, así que el foco aterriza en un bloque decorativo que el lector de
pantalla no anuncia.
**Evidencia:** recorrido de Tab mobile: 8.ª parada = `PRE.code-card__body`, con ancestro
`aria-hidden`; axe no lo detecta porque no considera focusables las regiones scrolleables.
**Archivos:** `src/components/Hero.tsx:151` y `:167`; `src/index.css:694-701`.
**Recomendación:** agregar `tabIndex={-1}` al `<pre>` (sigue scrolleable con rueda/touch pero sale del
orden de tabulación) o, si se prefiere exponerlo, quitar `aria-hidden` y rotularlo.

### ✅ CONFIRMADO — `aria-label` sin rol en `.hero__stack`
**Severidad:** baja
**Qué:** el `div` que agrupa los chips de tecnologías tiene `aria-label="Tecnologías principales"`
pero ningún rol; ARIA no permite nombrar un `div` genérico, así que la etiqueta se ignora.
**Evidencia:** axe incomplete `aria-prohibited-attr` (1 nodo: `.hero__stack`).
**Archivo:** `src/components/Hero.tsx:124`.
**Recomendación:** usar `<ul>`/`<li>` o `role="list"` + `role="listitem"`; si no aporta, quitar el
`aria-label`.

### ✅ CONFIRMADO — El modal no aísla el fondo
**Severidad:** media-baja
**Qué:** con el certificado abierto, `main`, `footer` y `header` no reciben `inert` ni `aria-hidden`.
El trap de Tab funciona y `aria-modal="true"` mitiga en lectores modernos, pero el cursor virtual del
lector puede seguir recorriendo el fondo.
**Evidencia:** al abrir el modal: `main inert=false`, `footer inert=false`, `header inert=false`.
**Archivos:** `src/components/Education.tsx:21-68` (efecto del modal), `:73-74` (`role="dialog"` y
`aria-modal`). El menú móvil ya aplica `inert` en `src/components/Navbar.tsx:25-34`.
**Recomendación:** replicar el patrón del Navbar: `inert` en `#contenido` y `.footer` (y `header` si
se quiere) mientras el modal está abierto, restaurando en el cleanup.

## Recomendaciones

### 💡 RECOMENDACIÓN — Meta description larga
197 caracteres; Google suele truncar alrededor de 155–160. `index.html:21-24`. Recortar sin perder
las keywords principales.

### 💡 RECOMENDACIÓN — `lastmod` del sitemap desactualizado
`public/sitemap.xml:5` declara 2026-12-03; la página cambió el 2026-12-04 (retrato). Actualizarlo en
cada cambio de contenido.

### 💡 RECOMENDACIÓN — Targets táctiles chicos (informativo)
Enlaces inline de 16–23 px de alto (nav 20 px, sociales 16–22 px, footer). WCAG 2.2 AA target-size
tiene excepción para inline/spacing y axe no marcó violación; si se prioriza touch, sumar padding a
los enlaces sociales y del footer (`src/index.css:437-444`).

## Lo que está bien (confirmado)

- **axe-core:** 0 violaciones en desktop, modal abierto y menú móvil abierto. Los incompletos son por
  gradientes/pseudo-elementos (contraste no determinable) y por el skip link con `main[inert]` en el
  menú móvil (esperado; al cerrar el menú el destino vuelve a ser focusable).
- **Contraste:** 190 elementos con fondo plano verificados, 0 fallas. 108 textos sobre gradientes no
  son medibles automáticamente; no hay violación reportada (ver inferidos).
- **Teclado:** skip link funciona y lleva a `#contenido`; 32 paradas desktop, todas con indicador de
  foco; focus trap del modal (link ↔ cerrar); menú móvil no deja entrar el foco al fondo; Escape
  cierra menú y modal y devuelve el foco.
- **Movimiento:** `prefers-reduced-motion` reduce animaciones/transiciones a 0.01 ms y desactiva
  scroll suave.
- **Estructura:** 1 `h1`, jerarquía h1→h2→h3 sin saltos, landmarks header/nav/main/footer, 0 IDs
  duplicados, 0 interactivos anidados, 9 imágenes con `alt`, 0 enlaces sin nombre accesible.
- **SEO on-page:** canonical, `og:url`, `twitter:image`, JSON-LD, sitemap y robots coinciden con
  `https://luciano.ferreluc.ar/`. Title de 40 caracteres. `og:image` real 1200×630. JSON-LD `Person`
  + `WebSite` parsean; URL, email, `sameAs` e `inLanguage` correctos. Assets (favicon, apple-touch,
  OG, retrato, CV y 3 certificados) responden 200. Producción responde y coincide en canonical y
  title.
- **Metadatos:** `lang="es-AR"` coherente con `og:locale es_AR` y `WebSite.inLanguage`; viewport sin
  `user-scalable=no`; `robots` index,follow.

## Notas / inferidos

- ⚠️ **INFERIDO:** el contraste de textos sobre gradientes (hero y spotlights) no se pudo medir
  automáticamente; la revisión visual y los tokens no muestran problemas.
- ⚠️ **INFERIDO:** al ser una SPA, el HTML inicial no trae el contenido; Google renderiza JS y el
  `noscript` cubre el fallback. Riesgo bajo.
- ℹ️ El hallazgo de axe sobre el skip link en el menú móvil se debe a que `main` está `inert`
  mientras el menú está abierto; no es un defecto.

## Próximos pasos

1. Ficha de corrección para los 3 hallazgos confirmados (pre, `hero__stack`, `inert` del modal).
2. Ajustes SEO menores: recortar description y actualizar `lastmod`.
3. Re-medir con axe y el recorrido de teclado después de la ficha.

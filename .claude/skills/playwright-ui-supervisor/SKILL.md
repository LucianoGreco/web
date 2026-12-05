---
name: playwright-ui-supervisor
description: "Audita la UI del portafolio con el MCP de Playwright y Chrome real: capturas antes/después, desktop y mobile, enlaces, consola y reporte fechado. Usala para QA visual o para verificar un cambio de UI."
---

# playwright-ui-supervisor — QA visual con navegador real

## Regla de oro

⛔ **Para UI interactiva, siempre MCP de Playwright, nunca Bash/PowerShell.** El MCP abre Chrome
real, navega, hace clic y captura. Un script suelto o `curl` no reemplaza la verificación visual.

## Requisitos

- `@playwright/mcp@0.0.75` instalado local (`node_modules/@playwright/mcp/cli.js`).
- Chrome instalado (el MCP usa `--browser chrome`).
- Sitio corriendo: `npm run preview` (4173) o `npm run dev` (5173).

## Flujo

1. **Preparar:** levantar el sitio y confirmar la URL.
2. **Captura inicial:** screenshot de la home completa a 1280×720.
3. **Recorrido desktop:** navegar cada sección (`#sobre-mi`, `#proyectos`, `#habilidades`,
   `#experiencia`, `#formacion`, `#contacto`), abrir el modal de certificados, probar copiar email,
   descargar CV y abrir enlaces de proyectos.
4. **Captura después de cada acción** relevante; verificar que el resultado visual coincide con lo
   esperado.
5. **Recorrido mobile:** viewport 375×812; abrir/cerrar el menú, navegar, probar el modal y el layout.
6. **Consola/Network:** anotar errores, warnings y 404.
7. **Reporte:** escribir `.claude/reportes/qa-ui-YYYY-MM-DD.md` con ✅/❌/⚠️ por ítem, método,
   resoluciones y próximos pasos. Las capturas van a `.playwright-mcp/` (gitignoreado) y se
   referencian por nombre.

## Qué mirar

- Layout: solapamientos, overflow horizontal, textos cortados, imágenes deformadas.
- Navegación: anclas correctas, sección activa, menú móvil.
- Interacción: modal (abre/cierra con Escape), copiar email, descarga de CV, enlaces externos.
- Accesibilidad básica: foco visible, `alt`, contraste, orden de tabulación.
- Performance percibida: fuentes, flashes, animaciones con `prefers-reduced-motion`.

## Reporte mínimo

```text
# QA UI — YYYY-MM-DD
Método: MCP Playwright + Chrome; desktop 1280×720; mobile 375×812; preview 4173.
✅ <ítem> — <evidencia/captura>
❌ <ítem> — <qué falló> — <archivo:línea si aplica>
⚠️ <ítem> — <riesgo>
Próximos pasos: <lista priorizada>
```

## Límites

- No edites código en una auditoría: reportá y dejá que una ficha apruebe los cambios.
- No commitees ni stagees.
- No subas capturas al repo (`.playwright-mcp/` está gitignoreado).
- Si el MCP no está disponible, decilo y usá `npm run preview` + revisión manual; no simules el
  resultado.

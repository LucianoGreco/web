# Reportes y auditorías

> Snapshots fechados. **No son fuente de verdad**: se contrastan contra el código antes de citarlos.
> El estado del pipeline vive en `workspace/PLANES/`, no acá.

## Convención de nombres

- QA visual: `qa-ui-YYYY-MM-DD.md`.
- Accesibilidad/SEO: `auditoria-a11y-seo-YYYY-MM-DD.md`.
- Limpieza: `limpieza-YYYY-MM-DD.md`.
- Otros: `<tema>-YYYY-MM-DD.md`.

## Contenido mínimo

1. Fecha, autor (chat/agente), método y comandos ejecutados.
2. Qué se midió y con qué resultado.
3. Hallazgos con severidad y evidencia (`archivo:línea`, captura o comando).
4. Qué reemplaza o supersede, si aplica.
5. Próximos pasos priorizados.

## Reglas

- No incluir secretos ni tokens; si aparece uno, enmascarar.
- No borrar reportes viejos; marcar supersedido en la primera línea.
- Las capturas de Playwright viven en `.playwright-mcp/` (gitignoreado); el reporte las referencia.
- Un reporte no autoriza cambios: para ejecutar, hace falta ficha aprobada.

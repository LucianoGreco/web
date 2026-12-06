# TABLERO DE ESTADO — Portafolio Luciano Greco

> **Solo lo escribe el orquestador.** Una fila por ficha o framework. No editar a mano desde otro
> rol. Snapshot: **2026-12-05**. Próxima revisión: **2026-12-16**.

| Ficha / área | Framework | Estado | Prioridad | Dueño | Notas |
|---|---|---|---|---|---|
| Instalación del entorno | `.claude/` | ✅ IMPLEMENTADO | P0 | Orquestador | Documentos, hooks, cola, agentes, commands, skills, MCP, CI y smoke tests |
| `P0-CI` | CI | ✅ IMPLEMENTADO | P0 | Humano / orquestador | Workflow verde en `main` (run 47566113534); configuración de gitleaks corregida |
| `WEB-001` | QA UI | ✅ IMPLEMENTADO | P1 | opencode | 53/53 chequeos OK; reporte `.claude/reportes/qa-ui-2026-12-05.md` |
| `WEB-002` | A11Y/SEO | ✅ IMPLEMENTADO | P1 | opencode | axe sin violaciones; 3 hallazgos menores; reporte `.claude/reportes/auditoria-a11y-seo-2026-12-05.md` |
| `WEB-003` | A11Y | ✅ IMPLEMENTADO | P1 | opencode | 15/15 chequeos OK; axe sin violaciones; reporte `.claude/reportes/fix-a11y-2026-12-05.md` |
| `WEB-004` | Testing | ✅ IMPLEMENTADO | P2 | opencode | 5/5 smoke tests Playwright en 7,1 s; lint sin errores; reporte `.claude/reportes/smoke-tests-2026-12-05.md` |
| `P2-CSS-SPLIT` | Estilos | 🔵 PROPUESTO | P2 | Humano | Requiere ficha antes de tocar `index.css` |
| `P2-TESTS` | Testing | ✅ IMPLEMENTADO | P2 | opencode | Ejecutado como `WEB-004` |

## Reglas

- Los estados del plan son `APROBADO`, `IMPLEMENTADO`, `BLOQUEADA`, `NO VIABLE`.
- `EN_CURSO` vive solo en `estado.json` (reserva); no se escribe acá ni en el plan.
- Al cerrar una ficha: actualizar esta fila, el plan (`cola.py cerrar --aplicar`) y INDEX.
- Los tableros viejos no se borran: se marcan como supersedidos en la primera línea.

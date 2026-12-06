---
proyecto: Portafolio Luciano Greco
actualizado: 2026-12-05
proxima_revision: 2026-12-16
cadencia: quincenal
fuente_de_verdad: este archivo §3
---

# MASTER_PLAN — prioridades del portafolio

> Se revisa, no se reescribe por capricho. Las tareas grandes entran por ficha aprobada en
> `workspace/PLANES/`, no por una lista paralela. El detalle de ejecución vive en la ficha;
> acá solo la prioridad y la condición de cierre.

## 1. Cómo se usa

- **P0:** si falla, el sitio no se puede publicar o se pierde trazabilidad. Se atiende ya.
- **P1:** mejora concreta de calidad o alcance. Entra en la próxima sesión de orquestador.
- **P2:** idea o deuda que requiere decisión; no se ejecuta sin ficha aprobada.
- Cada ítem tiene ID, estado, dueño y condición de cierre medible.
- Si un ítem P1/P2 se convierte en trabajo, se crea la ficha `WEB-NNN` y se enlaza acá.

## 2. Revisión

- Última revisión: **2026-12-05** (cierre de CI, QA y A11Y).
- Próxima revisión: **2026-12-16** (quincenal).
- En cada revisión: cerrar lo cumplido, re-priorizar y anotar una línea en `.claude/INDEX.md`.
- No cambiar prioridades sin origen: pedido del usuario, ficha aprobada o incidente medido.

## 3. Prioridades

| ID | Prioridad | Estado | Dueño | Condición de cierre |
|---|---|---|---|---|
| `P0-BUILD` | P0 | ✅ Cumplido (2026-12-02) | Cualquier sesión | `npm run lint` y `npm run build` pasan sin errores |
| `P0-INDEX` | P0 | ✅ Cumplido (2026-12-02) | Orquestador / humano | Hooks instalados y primera tarea cerrada con línea de INDEX |
| `P0-CI` | P0 | ✅ Cumplido (2026-12-05) | Humano / orquestador | El workflow de GitHub Actions corre verde en `main` |
| `P1-QA-UI` | P1 | ✅ Cumplido (2026-12-05) | Orquestador | Reporte `qa-ui-2026-12-05.md` con desktop 1280×720 y mobile 375×812, sin enlaces rotos |
| `P1-A11Y-SEO` | P1 | ✅ Cumplido (2026-12-05) | Orquestador | Reporte `auditoria-a11y-seo-2026-12-05.md` con hallazgos priorizados y metadatos consistentes |
| `P2-CSS-SPLIT` | P2 | 🔵 Propuesto | Humano / orquestador | Ficha aprobada que evalúe partir `index.css` sin regresiones visuales |
| `P2-TESTS` | P2 | ✅ Cumplido (2026-12-05) | opencode | Ficha `WEB-004`: 5 smoke tests Playwright verdes en local; `npm test` integrado a CI |

## 4. Enlaces

- Fichas: `workspace/PLANES/01_WEB_PLAN_IMPLEMENTACION.md`.
- Tablero: `workspace/PLANES/00_TABLERO_ESTADO.md`.
- Reglas y stack: `.claude/CLAUDE.md`.
- Snapshot operativo: `.claude/estado_del_sistema.md`.
- Decisiones del orquestador: `.claude/orquestador/RESPUESTAS_AL_BRIEF.md`.

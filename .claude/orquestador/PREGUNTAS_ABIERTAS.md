# PREGUNTAS ABIERTAS — escaladas al humano

> Solo preguntas que **ningún agente puede resolver solo**: credenciales, decisiones de negocio,
> dinero, alcance o stack. Una entrada por pregunta. `cola.py preguntas` lista las que tienen
> `Estado: ABIERTA`. Cuando se responde, cambiar a `Estado: RESPONDIDA` y registrar la decisión en
> `RESPUESTAS_AL_BRIEF.md`.

## WEB-Q1 — ¿Agregar una suite mínima de tests automatizados?

Estado: RESPONDIDA (2026-12-05)
Origen: instalación 2026-12-02 · `MASTER_PLAN.md` P2-TESTS
Contexto: hoy no existe script `test` ni carpeta `tests/` (medido en `package.json:6`). La
verificación es `npm run lint` y `npm run build` más revisión visual. Una suite mínima podría ser
Playwright para smoke de carga, enlaces y secciones, más un chequeo de metadatos SEO.
Opciones:
1. No agregar tests por ahora; mantener lint + build + QA visual.
2. Agregar Playwright smoke (sin unit tests) con 3–5 casos.
3. Agregar Vitest + Testing Library para componentes.
Recomendación: opción 2 cuando se apruebe una ficha; evita dependencias de test unitario en un sitio
casi presentacional.
Impacto si no se decide: el pipeline sigue sin red automática contra enlaces rotos o metadatos
desincronizados.
Decisión: opción 2 — Playwright smoke (3–5 casos), sin tests unitarios. Se creará la ficha
`WEB-004` con alcance y comando de test; ver D15 en `RESPUESTAS_AL_BRIEF.md`.

## WEB-Q2 — ¿Activar la auto-confirmación de los comandos «ask»?

Estado: RESPONDIDA (2026-12-05)
Origen: instalación 2026-12-02 · `guard_comandos.py`
Contexto: el guard deja `git commit`, `git push`, `git add -A` y operaciones similares en `ask`
(confirmación humana). La auto-confirmación está apagada por defecto; se activa con
`PORTAFOLIO_GUARD_AUTO_OK=1`.
Opciones:
1. Mantener `ask` real (recomendado hasta confiar en el flujo).
2. Activar auto-confirmación solo para el orquestador.
3. Activar auto-confirmación global (no recomendado: los `deny` siguen, pero se pierde el freno
   humano en commit/push).
Recomendación: opción 1. Si se activa, dejar traza en el motivo y documentarlo.
Decisión: opción 1 — se mantiene el `ask` real; no se define
`PORTAFOLIO_GUARD_AUTO_OK`. Ver D16 en `RESPUESTAS_AL_BRIEF.md`.

## WEB-Q3 — ¿Mantener las fichas WEB-001 y WEB-002 en la cola?

Estado: RESPONDIDA (2026-12-05)
Origen: instalación 2026-12-02 · `workspace/PLANES/01_WEB_PLAN_IMPLEMENTACION.md`
Contexto: se cargaron como `APROBADO` para que la cola tenga trabajo real y se pueda probar
`listar`/`reservar`. Son auditorías de solo lectura que escriben un reporte; no tocan código de
producto.
Opciones:
1. Mantenerlas y despacharlas en la próxima sesión de orquestador.
2. Desprioritarlas a P2 hasta que haya un cambio de UI.
3. Reemplazarlas por otras fichas.
Recomendación: opción 1; son baratas y dejan evidencia útil.
Decisión: opción 1 — se mantienen. `WEB-001` se ejecutó y cerró el 2026-12-05; ver D14 en
`RESPUESTAS_AL_BRIEF.md`.

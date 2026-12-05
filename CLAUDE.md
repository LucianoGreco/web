# Portafolio Luciano Greco — reglas de sesión

Sitio estático React + TypeScript + Vite. El contrato completo vive en `.claude/CLAUDE.md`
y se importa abajo; leelo **por sección** antes de tocar arquitectura, contenido o estilos.

@.claude/CLAUDE.md

## Reglas que aplican siempre

1. Antes de empezar: leé el final de `.claude/INDEX.md` y la sección del cerebro que corresponda.
2. Al cerrar: una línea por archivo tocado en `.claude/INDEX.md` con
   `python .claude/bitacora.py "..."` (formato en §j). **Sin línea, la tarea no está cerrada.**
3. No commitees, pushees ni stagees si hay un orquestador activo: commitea él. Si no hay
   orquestador, commité archivo por archivo; `git add .` está prohibido.
4. Los comandos destructivos están bloqueados por `.claude/hooks/guard_comandos.py`; no busques
   rodearlos.
5. Verificación mínima: `npm run lint` y `npm run build`. **No hay suite de tests** (medido
   2026-12-02); no inventes un comando de test.
6. No agregues secretos a `.claude/settings*.json`, `.env` ni al código.
7. Respondé corto: conclusión primero, sin jerga; una pregunta a la vez.

## Dónde está cada cosa

- Cerebro y convenciones: `.claude/CLAUDE.md` (§a–§o).
- Bitácora: `.claude/INDEX.md`.
- Proceso por tamaño de tarea: `.claude/META_PROCESO.md`.
- Mapa de `.claude/`: `.claude/CONTEXTO.md`.
- Skills, hooks y agentes: `.claude/SKILLS.md`.
- Prioridades: `MASTER_PLAN.md`.
- Orquestación: `.claude/orquestador/CONTRATO_ORQUESTADOR.md`.

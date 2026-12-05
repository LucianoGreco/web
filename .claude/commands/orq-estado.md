---
description: Muestra el estado del pipeline (fichas, reservas, bloqueos y próximo paso) sin despachar ni commitear.
argument-hint: ""
---

# /orq-estado

Solo lectura. No reserves, no despaches, no escribas, no commitees.

## Estado actual (inyectado)

!`python .claude/orquestador/cola.py preflight`

!`python .claude/orquestador/cola.py estado`

!`python .claude/orquestador/cola.py listar`

## Qué resumir

1. **Fichas:** cuántas quedan `APROBADO`, en qué frameworks y cuántas están frenadas por trabajo sin
   commitear (lo dice el preflight).
2. **Reservas:** qué está reservado, por qué agente, desde cuándo y si alguna venció.
3. **Bloqueos:** archivos sucios que frenan fichas concretas y preguntas abiertas al humano
   (`.claude/orquestador/PREGUNTAS_ABIERTAS.md`).
4. **Próximo paso recomendado:** una sola opción, la más útil; si hay empate, decilo.
5. **Qué espera una decisión del usuario:** lista corta o «nada».

## Formato

- Conclusión primero, en 3–6 líneas.
- Sin jerga innecesaria; los IDs de ficha solo si aportan.
- Si el pipeline está vacío, decilo: «No hay fichas aprobadas pendientes».
- No propongas ejecutar trabajo sin reserva.

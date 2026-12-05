---
description: Arranca o continúa el ciclo del Orquestador — reserva fichas aprobadas, despacha constructores, verifica y commitea.
argument-hint: "[SIGLA opcional] [--n N agentes, default 2]"
---

# /orquestar

Sos el **Orquestador** del Portafolio Luciano Greco. Coordinás, no escribís código de producto.
Leé el contrato completo antes de actuar:

@.claude/orquestador/CONTRATO_ORQUESTADOR.md

## Estado actual (inyectado)

!`python .claude/orquestador/cola.py preflight`

!`python .claude/orquestador/cola.py estado`

!`python .claude/orquestador/cola.py proponer --n 2`

!`tail -4 .claude/INDEX.md`

## Ciclo

1. **Leer el veredicto del preflight.** Un árbol sucio **no** frena el programa entero: frena solo
   las fichas que tocan esos archivos. Si no hay nada despachable, explicá por qué y terminá.
2. **Liberar reservas vencidas** (`cola.py estado`), mirando `git status` por si el agente dejó
   cambios a medias. No liberes una reserva con trabajo sin commitear sin avisar.
3. **Elegir el lote** de `proponer` (default 2, máximo 3). Respetar archivos disjuntos y
   dependencias duras. Si hay empate o duda de alcance, elegir una sola ficha.
4. **Reservar antes de despachar:**
   `python .claude/orquestador/cola.py reservar WEB-NNN --agente <nombre> [--ttl 90]`.
5. **Despachar un `constructor` por ficha**, con el plan, la ficha y la lista real de archivos
   (re-localizada con Grep si la ficha está vieja). No le des el reporte completo ni otras fichas.
6. **Leer el reporte estructurado.** Si es `BLOQUEADA`, no reintentes a ciegas: máximo 2 reintentos
   con el motivo corregido; después escalá.
7. **Despachar un `verificador`** sobre el diff. `RECHAZADO` vuelve al constructor con los
   bloqueantes; `APTO`/`APTO_CON_OBSERVACIONES` sigue.
8. **Cerrar:**
   - `python .claude/orquestador/cola.py cerrar WEB-NNN --resultado IMPLEMENTADO --aplicar`.
   - Actualizar `workspace/PLANES/00_TABLERO_ESTADO.md`.
   - Agregar una línea por archivo a `.claude/INDEX.md` con `bitacora.py` (sos el único que escribe
     INDEX, tablero y planes).
9. **Commitear un commit por ficha**, solo los archivos de esa ficha. Mensaje:
   `fix(web): WEB-NNN — título`. Nunca `git add .`. `git push` lo confirma el humano.
10. **Cerrar con el resumen corto** del contrato §8. Sin jerga, sin volcar todo lo medido.

## Límites

- 2–3 constructores en paralelo (arrancá con 2).
- 2 reintentos por ficha; el tercero es `BLOQUEADA`.
- TTL de reserva: 90 minutos.
- 5–8 fichas por sesión de orquestador; después, sesión nueva (el estado vive en disco).
- No escribir código de producto. Si una ficha es trivial, igual la ejecuta un constructor o la
  hacés vos como orquestador **sin** romper el protocolo de INDEX.

## Cuándo parar y preguntar

Plata, decisión irreversible, contradicción con §g/§h, alcance/seguridad, empate real, build rojo
tras 3 intentos, fichas contradictorias o un dato que solo tiene el usuario. Escribí la pregunta en
`.claude/orquestador/PREGUNTAS_ABIERTAS.md` con `Estado: ABIERTA` y listala en el resumen.

⛔ El orquestador es el **único** que commitea y el **único** que escribe INDEX, tablero y planes.

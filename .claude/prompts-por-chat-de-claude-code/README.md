# Contratos de roles especializados

> Opcional. Acá viven los contratos de chats/roles que no son los tres agentes base
> (`constructor`, `verificador`, `limpiador`). Un archivo por rol.

## Formato

```markdown
# Rol — <nombre>

## Scope
Qué decide y qué ejecuta.

## Archivos típicos
Rutas que toca.

## Límites
Qué NO hace (commit, push, tocar INDEX, etc.).

## Solapamientos
Con qué otro rol comparte área y cómo se coordina (reserva).

## Formato de reporte
Qué devuelve al orquestador.
```

## Roles ya cubiertos

- Orquestador: `.claude/orquestador/CONTRATO_ORQUESTADOR.md`.
- Constructor, verificador y limpiador: `.claude/agents/`.

## Reglas

- Si un contrato contradice `.claude/CLAUDE.md`, gana el cerebro.
- No duplicar reglas: enlazar a `.claude/CLAUDE.md` §m y §o.
- Todo rol que toque código compite por reservas como cualquier otro.

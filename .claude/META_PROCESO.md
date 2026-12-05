# META_PROCESO — cuánto proceso aplicar

> No describe el sistema: describe **cuánto proceso** necesita cada tarea y cuándo parar.
> Fuente de verdad del sistema: `.claude/CLAUDE.md`. Prioridades: `MASTER_PLAN.md` §3.

## 1. Triage por tamaño

| Tamaño | Ejemplos | Proceso | Verificación |
|---|---|---|---|
| Trivial | typo, texto de UI, un color, un espaciado | Cambio + 1 línea de INDEX | `npm run lint` (si tocó TS) y revisión visual |
| Pequeña | bug acotado en un componente, ajuste responsive, un enlace | Línea de INDEX normal | lint + build + revisión de la sección |
| Mediana | sección nueva, refactor de un componente, cambio de SEO | Línea de INDEX + revisar §g/§h del cerebro | lint + build + preview (4173) + desktop/mobile |
| Grande | partir `index.css`, cambiar el stack, alterar la arquitectura de contenido, deploy | **Ficha aprobada** + plan + estados + verificación | Todo lo anterior + reporte fechado |

**Regla:** si la tarea es grande y no hay ficha, no se empieza: se crea la ficha en
`workspace/PLANES/` y se aprueba. No se improvisa arquitectura en un chat.

## 2. Regla de veracidad

Toda afirmación técnica en un documento lleva uno de estos estados:

- ✅ **CONFIRMADO** — verificado en código, configuración o ejecutando un comando.
- 🟡 **INFERIDO** — conclusión razonable, no verificada directamente.
- 🔵 **RECOMENDACIÓN** — propuesta, no hecho del proyecto.

Si no mediste un número, no lo escribas. Si no comprobaste una ruta, no la afirmes.
«No existe» es un dato válido.

## 3. Definición de terminado

Una tarea está terminada cuando:

1. El cambio hace **exactamente** lo que pedía, sin extras.
2. `npm run lint` pasa sin hallazgos.
3. `npm run build` pasa (incluye `tsc -b`).
4. Si hay superficie visible, se revisó en preview a 1280×720 y 375×812.
5. No quedan `catch` silenciosos, `console.log` de debug ni TODOs sin fecha.
6. Hay una línea de INDEX por archivo tocado, con la fecha de hoy.
7. Si había ficha: el estado del plan y el tablero se actualizaron (solo el orquestador).

**No hay suite de tests** (medido 2026-12-02). No se declara «tests en verde»: se declara
«lint/build en verde y revisión visual hecha» o se dice exactamente qué no se pudo probar.

## 4. Checkpoint de reflexión

Cada **3 tareas medianas** o **1 tarea grande**, pausar y responder:

- ¿Esto acerca al objetivo del portafolio o es higiene lateral?
- ¿El cambio introdujo deuda nueva (CSS duplicado, tipo duplicado, enlace roto)?
- ¿Hay que actualizar `MASTER_PLAN.md`, una ficha o un contexto de módulo?

Registrar la conclusión en una línea de INDEX. Si la respuesta es «no acerca», parar y consultar.

## 5. Contexto por sesión

Orden mínimo:

1. Final de `.claude/INDEX.md` (últimas 15 entradas).
2. La sección de `.claude/CLAUDE.md` que toca la tarea (no todo, salvo primera vez).
3. `.claude/contexto_contenido.md` o `.claude/contexto_ui.md` según el área.
4. `MASTER_PLAN.md` §3 si hay que decidir prioridad.

No releer todo el cerebro en cada sesión. No leer reportes históricos completos: solo el
resumen o la sección citada.

## 6. Formato de respuesta por tamaño

| Tamaño | Respuesta |
|---|---|
| Trivial | Una línea: qué cambió y dónde. |
| Pequeña | 2–3 líneas: qué, verificación y si queda algo. |
| Mediana | Resumen breve + archivos tocados + verificación. |
| Grande | Reporte estructurado + plan/ficha + riesgos + siguiente paso. |

En todos los casos: conclusión primero, sin jerga, una pregunta a la vez.

Asunto: Re: Desarrollador Full Stack / IA — Luciano Greco

Hola Valeria,

Gracias por contactarme. Me interesa el puesto y te respondo punto por punto.

1) Asistentes de IA en la IDE
Trabajo a diario con Claude Code y opencode para analizar repositorios, implementar cambios, refactorizar, escribir tests y revisar diffs. También uso Playwright MCP para automatizar el navegador y validar flujos, y diseñé/integré n8n-MCP en LucIA. Mi uso no es solo autocompletado: defino la tarea, acoto el contexto, reviso el diff y ejecuto lint/build/tests antes de cerrar. Puntaje MCP: 4/5.

2) Proyecto de Q&A sobre documentos
En LucIA construí un módulo RAG sobre documentación normativa y técnica:
- Chunking de Markdown (~500 tokens, 60 de solapamiento) con breadcrumbs y números de línea.
- Embeddings con sentence-transformers/ONNX MiniLM y fallback léxico TF-IDF para entornos sin runtime nativo.
- Índice vectorial en ChromaDB con fallback numpy/coseno; top-k con tope por archivo para diversificar fuentes.
- Prompt de grounding con citas archivo/línea y respuestas que no inventan si no hay contexto.
- API FastAPI para ingesta, estado y consulta; 54 tests; evaluación top-4 con preguntas conocidas (incluido un caso de plurales, "dockerfiles", que corregí).
Puntaje RAG: 4/5.

3) Puntajes
MCP 4/5, RAG 4/5, LLMs 4/5. Uso LLMs en producción con Groq, Claude, OpenAI y OpenRouter, con fallback entre proveedores; me falta profundizar en fine-tuning y en evaluación formal a gran escala.

4) Estudios universitarios
Tecnicatura Superior en Higiene, Seguridad y Ambiente (IES 9-012): cursada hasta 2° año, incompleta. Además, Professional Developer / Certified Tech Developer en Digital House (1.568 horas, completo, 2023) y secundario completo.

5) Seniority
Me postulo como SSR. En LucIA fui arquitecto y desarrollador principal: 457 endpoints, ~196 skills, pipeline multi-agente, RAG, seguridad multi-tenant, CI/CD y puesta en producción. No ocupé formalmente un rol de Tech Lead, pero coordiné el proyecto de punta a punta y documenté las decisiones.

6) Inglés
Tengo nivel Upper Intermediate (B2): uso inglés técnico a diario para documentación, APIs y código; puedo sostener reuniones y escribir documentación.

7) Expectativa salarial
Mi expectativa es USD 35 por hora, según el alcance y la modalidad de 164 h/mes. Quedo abierto a conversar el rango según los desafíos del rol.

8) CV
Adjunto el CV actualizado. También podés ver el portfolio en https://luciano.ferreluc.ar y mi GitHub en https://github.com/LucianoGreco.

Sobre las condiciones: entiendo que es contractor en USD, con pago por hora efectivamente trabajada, promedio de 164 h/mes, sin vacaciones, feriados ni días off pagos. Me parece claro; mi única consulta es si el horario requiere overlap con algún cliente en particular y cómo se factura/abona.

Quedo a disposición para una entrevista técnica o para mostrar una demo de LucIA.

Saludos,
Luciano Greco
Desarrollador Full Stack
+54 260 433 1727
grecolucianogabriel@gmail.com
https://luciano.ferreluc.ar

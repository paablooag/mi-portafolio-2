---
title: "RAG vs contexto largo: cuál elegir (y cuándo combinarlos)"
description: "Comparativa práctica entre RAG y meter todo en un contexto largo: coste, latencia, precisión, actualización de datos y una guía de decisión con casos reales."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["IA aplicada", "RAG", "LLMs", "Contexto largo", "Arquitectura"]
draft: false
---

Cuando quieres que un LLM responda sobre **tus** documentos hay dos caminos principales: recuperar solo los fragmentos relevantes y dárselos al modelo (**RAG**), o meter los documentos enteros en una ventana de contexto muy grande (**contexto largo**). Los modelos actuales aceptan contextos enormes, así que la pregunta es legítima: ¿sigue mereciendo la pena el RAG?

La respuesta honesta: **depende de cuatro factores**, y a menudo la mejor solución combina ambos.

## Recordatorio rápido

- **RAG**: indexas tus documentos, buscas los fragmentos más relevantes para cada pregunta y solo esos van al prompt. Lo expliqué en [RAG: dar memoria a los LLMs](/blog/rag-sistemas-recuperacion).
- **Contexto largo**: pones el documento (o un conjunto de documentos) completo en el prompt y haces la pregunta.

## Los cuatro factores de decisión

### 1. Volumen de datos

- Unas pocas páginas o un manual: **contexto largo** funciona y es mucho más simple.
- Miles de documentos o una base de conocimiento que crece: **no cabe** en un prompt. RAG.

### 2. Coste y latencia por consulta

Con contexto largo, **cada pregunta paga el procesamiento de todos los documentos**. Con RAG, solo el de los fragmentos recuperados. Dos matices:

- Con [prompt caching](/blog/prompt-caching-ahorrar-costes), repetir el mismo documento largo se abarata mucho, lo que hace mucho más viable el contexto largo en sesiones con varias preguntas sobre el mismo texto.
- Procesar contextos enormes aumenta la latencia de la primera respuesta.

### 3. Calidad de la respuesta

- Con contextos muy largos, los modelos pueden **pasar por alto información** situada en el medio del texto o perder precisión; el rendimiento no es uniforme.
- RAG reduce el ruido pero introduce **otro punto de fallo**: si la búsqueda no recupera el fragmento correcto, el modelo no puede acertar.

Por eso hay que **medir**, no suponer ([evals de LLM](/blog/evals-llm-produccion)).

### 4. Frecuencia de cambio y trazabilidad

- Datos que cambian a diario: RAG permite reindexar solo lo modificado.
- Si necesitas **citar la fuente exacta** y controlar qué documentos puede ver cada usuario, RAG ofrece más control (filtrado por permisos y metadatos).

## Tabla de decisión

| Situación | Recomendación |
|---|---|
| Analizar un contrato o informe concreto | Contexto largo |
| Preguntas repetidas sobre el mismo documento | Contexto largo + caché |
| Base de conocimiento grande y cambiante | RAG |
| Permisos distintos por usuario | RAG con filtros |
| Necesitas citar fragmentos precisos | RAG |
| Prototipo rápido con pocos documentos | Contexto largo |

## Un ejemplo mínimo de cada enfoque

**Contexto largo** (todo el documento en el prompt):

```python
documento = open("politica_devoluciones.md", encoding="utf-8").read()

prompt = f"""Responde solo con la información del documento.
Si no está, di que no lo sabes.

<documento>
{documento}
</documento>

Pregunta: ¿Cuántos días tengo para devolver un producto?"""
```

**RAG** (solo los fragmentos relevantes):

```python
fragmentos = buscador.buscar("plazo de devolución", k=4)   # tu búsqueda vectorial
contexto = "\n\n".join(f.texto for f in fragmentos)

prompt = f"""Responde solo con este contexto. Cita la fuente.

{contexto}

Pregunta: ¿Cuántos días tengo para devolver un producto?"""
```

## El enfoque híbrido

Muchos sistemas buenos combinan ambos:

1. **RAG** para encontrar los documentos o secciones relevantes entre miles.
2. **Contexto largo** para darle al modelo el documento o capítulo **completo** (no solo un trocito) y que razone con todo el contexto.

Es especialmente útil cuando los fragmentos pequeños pierden el contexto necesario para entender la respuesta.

## Errores comunes

1. **Montar RAG cuando bastaba con pegar el documento.** Complejidad innecesaria.
2. **Meter 500 páginas en el prompt "porque cabe"** y esperar precisión perfecta.
3. **No evaluar la recuperación**: si la búsqueda falla, ningún modelo lo arregla.
4. **Ignorar el coste por consulta** a escala.

## Conclusión

Contexto largo para lo pequeño y puntual; RAG para lo grande, cambiante y con permisos; híbrido cuando necesites lo mejor de ambos. Y en cualquier caso, **mide con tus propias preguntas** antes de decidir.

Si quieres diseñar un asistente sobre la documentación de tu empresa, [pídeme una llamada](/#contacto).

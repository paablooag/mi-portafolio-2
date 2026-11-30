---
title: "Modelos de lenguaje pequeños (SLM): cuándo son mejores que un LLM gigante"
description: "Qué son los small language models, qué puedes hacer con ellos en tu propio servidor, cuánta memoria necesitan y cuándo compensan frente a un LLM grande en la nube."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["IA aplicada", "SLM", "Ollama", "LLMs", "Privacidad"]
draft: false
---

La conversación sobre IA suele girar en torno a modelos enormes en la nube. Pero hay una tendencia que ya es práctica en producción: los **small language models (SLM)**, modelos de unos pocos miles de millones de parámetros que se ejecutan en un portátil, en un servidor modesto o incluso en el propio dispositivo. Para muchas tareas son suficientes, más baratos y más privados.

## Qué es un SLM

No hay una frontera oficial, pero se suele llamar SLM a modelos de entre ~1.000 y ~14.000 millones de parámetros (1B-14B). Ejemplos de familias que puedes ejecutar en local: Llama, Gemma, Phi, Qwen o Mistral, en versiones pequeñas.

Lo importante no es el número sino lo que implica: **caben en memoria de consumo** y responden rápido sin depender de un servicio externo.

## Para qué tareas son suficientes

Los modelos pequeños brillan cuando la tarea está **bien acotada**:

- Clasificar (tickets, emails, sentimiento, intención).
- Extraer campos estructurados de un texto (nombre, fecha, importe) en JSON.
- Resumir textos cortos.
- Reescribir o normalizar texto.
- Responder preguntas **sobre documentos que tú le das** (con [RAG](/blog/rag-sistemas-recuperacion)).
- Autocompletar o sugerir código en tareas simples.

## Para qué NO son la mejor opción

- Razonamiento largo y de varios pasos con problemas nuevos.
- Tareas abiertas y creativas de alta calidad.
- Cuando necesitas conocimiento amplio del mundo sin darle contexto.
- Instrucciones largas y muy complejas.

En esos casos un modelo grande sigue siendo mejor. La clave es **elegir el modelo mínimo suficiente** para cada tarea, una idea que ya veíamos en [IA open source vs cloud](/blog/ia-open-source-vs-cloud).

## Cuánta memoria necesitan

Los modelos se distribuyen **cuantizados** (con los pesos en menos bits) para reducir el tamaño. Como regla orientativa, con cuantización de 4 bits un modelo necesita algo más de medio gigabyte por cada mil millones de parámetros, más un margen para el contexto:

| Tamaño | Memoria aproximada (4 bits) | Dónde corre |
|---|---|---|
| 1B-3B | 2-4 GB | Portátil, móvil, Raspberry Pi 5 |
| 7B-8B | 5-8 GB | Portátil con 16 GB de RAM |
| 13B-14B | 9-12 GB | GPU de gama media o 32 GB de RAM |

Son cifras de orden de magnitud: dependen del modelo, de la cuantización y de la longitud de contexto que uses.

## Ejecutarlo en local con Ollama

```bash
ollama pull llama3.2        # un modelo pequeño de uso general
ollama run llama3.2 "Clasifica este mensaje como queja, duda o elogio: 'Llegó tarde y roto'"
```

Y desde Python, pidiendo salida JSON:

```python
import requests, json

r = requests.post(
    "http://localhost:11434/api/generate",
    json={
        "model": "llama3.2",
        "prompt": "Extrae nombre y fecha en JSON de: 'Reunión con Ana el 3 de marzo'",
        "format": "json",
        "stream": False,
    },
    timeout=60,
)
print(json.loads(r.json()["response"]))
```

Detalles de instalación y uso en la [guía completa de Ollama](/blog/ollama-guia-completa).

## Cuándo compensa un SLM frente a un LLM en la nube

| Factor | SLM local | LLM en la nube |
|---|---|---|
| **Privacidad** | Los datos no salen de tu red | Dependen del proveedor y del contrato |
| **Coste a volumen alto** | Fijo (hardware) | Por token, crece con el uso |
| **Latencia** | Muy baja, sin red | Depende de red y carga |
| **Calidad en tareas abiertas** | Menor | Mayor |
| **Mantenimiento** | Lo gestionas tú | Lo gestiona el proveedor |

Regla práctica: si la tarea es **repetitiva, acotada y con datos sensibles**, un SLM es muy buen candidato. Si es **abierta y de alta exigencia**, usa un modelo grande.

## El patrón híbrido que mejor funciona

1. Un **SLM** resuelve la mayoría de peticiones sencillas.
2. Si no está seguro, o la tarea es compleja, **escala a un modelo grande**.
3. Mide cuántas peticiones llegan al segundo nivel: ahí está tu ahorro.

Es lo que explico también en [cuánto cuesta realmente implementar IA](/blog/cuanto-cuesta-ia-empresa).

## Cómo comprobar que tu SLM es suficiente

No lo supongas, **mídelo**: crea 30-50 ejemplos reales con la respuesta correcta y compara modelos pequeños y grandes. Cómo hacerlo en [evals de LLM en producción](/blog/evals-llm-produccion).

## Conclusión

Los modelos pequeños no son una versión peor de los grandes: son una herramienta distinta, ideal para tareas acotadas, privadas y de alto volumen. Elegir el tamaño adecuado es una decisión de ingeniería que ahorra dinero y riesgo.

Si quieres evaluar qué parte de tus procesos podría resolverse con modelos locales, [pídeme una llamada](/#contacto).

---
title: "Cómo evaluar un sistema con LLMs (evals): guía práctica para producción"
description: "Cómo saber si tu aplicación con IA funciona: dataset de referencia, métricas, LLM como juez, evaluación de RAG y un script en Python para empezar hoy."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["IA aplicada", "Evals", "LLMs", "Calidad", "Testing"]
draft: false
---

La pregunta que casi nadie responde bien en un proyecto con IA es: **¿cómo sabes que funciona?** Una demo que "parece buena" con tres ejemplos no es evidencia. Cambias un prompt, o el proveedor actualiza el modelo, y no sabes si has mejorado o empeorado. Las **evals** (evaluaciones) son el equivalente de los tests para sistemas con LLMs, y son lo que separa un experimento de un producto.

## Por qué los tests normales no bastan

En software tradicional, la misma entrada da la misma salida. Con un LLM, la salida varía y "correcta" admite muchas formas. Por eso no se evalúa con `assert resultado == esperado`, sino con **conjuntos de ejemplos y criterios de calidad** que se miden de forma repetible.

## Paso 1: crea tu conjunto de referencia (golden set)

Es la pieza más valiosa y la más ignorada.

- Reúne **30-100 casos reales** (de tu producto, no inventados).
- Para cada uno, anota la **respuesta o comportamiento correcto**.
- Incluye **casos difíciles y casos límite**: preguntas ambiguas, datos faltantes, intentos de salirse del tema.
- Ve ampliándolo con cada fallo que encuentres en producción.

Un buen conjunto de 50 casos te da más información que mil pruebas manuales dispersas.

## Paso 2: elige qué medir

Según la tarea:

| Tarea | Qué medir |
|---|---|
| Clasificación / extracción | Exactitud, precisión y exhaustividad por campo |
| JSON estructurado | % de salidas válidas contra el esquema |
| Resumen o redacción | Criterios (fidelidad, completitud, tono) puntuados |
| Preguntas sobre documentos (RAG) | Fidelidad al contexto y relevancia (ver abajo) |
| Agentes | Tasa de tareas completadas, pasos usados, errores de herramienta |

Mide también **coste y latencia**: una mejora de calidad que triplica el gasto puede no compensar.

## Paso 3: un script mínimo en Python

```python
import json
from dataclasses import dataclass

@dataclass
class Caso:
    entrada: str
    esperado: str

CASOS = [
    Caso("Llegó roto y tarde", "queja"),
    Caso("¿Hacéis envíos a Canarias?", "duda"),
    Caso("Genial, repetiré", "elogio"),
]

def sistema(texto: str) -> str:
    """Aquí va tu llamada al modelo (o a tu pipeline completo)."""
    ...

def evaluar():
    aciertos = 0
    fallos = []
    for c in CASOS:
        salida = sistema(c.entrada).strip().lower()
        if salida == c.esperado:
            aciertos += 1
        else:
            fallos.append({"entrada": c.entrada, "esperado": c.esperado, "obtenido": salida})
    print(f"Exactitud: {aciertos}/{len(CASOS)} = {aciertos/len(CASOS):.0%}")
    print(json.dumps(fallos, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    evaluar()
```

Ejecútalo **antes y después de cada cambio** de prompt, modelo o parámetros. Guarda los resultados con la fecha: así ves la evolución.

## Paso 4: LLM como juez (con precauciones)

Para respuestas de texto libre, no hay una única respuesta correcta. Una técnica habitual es usar **otro modelo como juez**, dándole una rúbrica:

```
Eres un evaluador. Puntúa del 1 al 5 la respuesta según:
- Fidelidad: solo afirma lo que está en el contexto.
- Completitud: cubre lo que se preguntó.
Devuelve JSON: {"fidelidad": n, "completitud": n, "motivo": "..."}
```

Funciona, pero tiene sesgos conocidos:

- Tiende a preferir respuestas **largas** y las **suyas** (mismo modelo).
- Es sensible al orden y a la redacción de la rúbrica.
- **Valídalo con humanos**: revisa a mano una muestra y comprueba que el juez coincide contigo.

## Evaluar un sistema RAG

Un [RAG](/blog/rag-sistemas-recuperacion) tiene dos partes que pueden fallar por separado, así que evalúalas por separado:

1. **Recuperación**: ¿los fragmentos que encuentra contienen la respuesta? (exhaustividad y precisión del contexto)
2. **Generación**: ¿la respuesta se basa en esos fragmentos y responde la pregunta? (fidelidad y relevancia)

Si la respuesta es mala, saber cuál de las dos falló te dice dónde actuar. Más en [RAG vs contexto largo](/blog/rag-vs-contexto-largo).

## Evals en el ciclo de desarrollo

- **En local**: antes de cambiar un prompt.
- **En CI**: un subconjunto rápido en cada pull request; falla si baja de un umbral.
- **En producción**: registra una muestra de interacciones reales, revísala y conviértela en nuevos casos.

Así encaja con el resto de buenas prácticas de [integrar IA en tu flujo de trabajo](/blog/ia-en-flujo-de-trabajo-dev) y con [tests generados con IA](/blog/ia-para-generar-tests).

## Errores comunes

1. **Evaluar con los mismos ejemplos con los que ajustaste el prompt.** Separa un conjunto de prueba que no toques.
2. **Un solo número.** Mira los fallos uno a uno: ahí está el aprendizaje.
3. **Ignorar la variabilidad.** Si la salida cambia entre ejecuciones, repite cada caso varias veces.
4. **No medir lo que cuesta.**

## Conclusión

No necesitas una plataforma sofisticada para empezar: necesitas **50 casos reales, un script y disciplina para ejecutarlo en cada cambio**. Eso ya te pone por delante de la mayoría de proyectos con IA.

Si quieres montar un sistema de evaluación para tu producto con IA, [hablemos](/#contacto).

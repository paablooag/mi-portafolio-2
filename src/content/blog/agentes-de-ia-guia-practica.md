---
title: "Agentes de IA: qué son, cuándo usarlos y cómo construir uno"
description: "Guía práctica de agentes de IA: qué los diferencia de un chatbot, el bucle de herramientas, un ejemplo en Python, riesgos y cuándo NO necesitas un agente."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["IA aplicada", "Agentes de IA", "LLMs", "Automatización", "Arquitectura"]
draft: false
---

"Agente de IA" es el término de moda, y como todo término de moda, se usa para casi cualquier cosa. En esta guía te explico qué es realmente un agente, en qué se diferencia de un chatbot o de un flujo automatizado, cómo se construye uno con un ejemplo en Python y, sobre todo, **cuándo no necesitas uno**.

## Qué es un agente de IA

Un agente es un sistema en el que un modelo de lenguaje **decide qué hacer a continuación** dentro de un bucle: elige una herramienta, la ejecuta, observa el resultado y decide si sigue o si ya puede responder.

La diferencia con otras cosas se ve fácil:

| Sistema | Quién decide los pasos | Ejemplo |
|---|---|---|
| Chatbot | Nadie: solo responde | Responder preguntas frecuentes |
| Flujo (workflow) | El desarrollador, en código | "Extrae datos → valida → guarda" |
| Agente | El modelo, en tiempo de ejecución | "Investiga este incidente y propón una solución" |

Si los pasos son siempre los mismos, **no necesitas un agente: necesitas un flujo**. Es más barato, más rápido y más fácil de depurar.

## El bucle básico de un agente

Todo agente, por sofisticado que parezca, repite lo mismo:

1. Recibe un objetivo y el historial de la conversación.
2. El modelo decide: ¿respondo o uso una herramienta?
3. Si usa una herramienta, tu código la ejecuta y devuelve el resultado al modelo.
4. Se repite hasta que el modelo responde o se alcanza un límite de pasos.

## Ejemplo mínimo en Python

Este código usa el SDK de Anthropic (el patrón es equivalente en otros proveedores). Define una herramienta, y un bucle que ejecuta las herramientas que pida el modelo:

```python
import anthropic

client = anthropic.Anthropic()
MODELO = "..."  # usa el identificador de modelo vigente en tu cuenta

tools = [{
    "name": "buscar_pedido",
    "description": "Devuelve el estado de un pedido a partir de su id.",
    "input_schema": {
        "type": "object",
        "properties": {"id": {"type": "string"}},
        "required": ["id"],
    },
}]

def ejecutar(nombre: str, args: dict) -> str:
    if nombre == "buscar_pedido":
        return f"Pedido {args['id']}: enviado, llega mañana."
    return "herramienta desconocida"

messages = [{"role": "user", "content": "¿Dónde está mi pedido A-123?"}]

for _ in range(6):  # límite de pasos: nunca bucles infinitos
    resp = client.messages.create(
        model=MODELO, max_tokens=1024, tools=tools, messages=messages
    )
    if resp.stop_reason != "tool_use":
        print(resp.content[0].text)
        break

    messages.append({"role": "assistant", "content": resp.content})
    resultados = []
    for bloque in resp.content:
        if bloque.type == "tool_use":
            salida = ejecutar(bloque.name, bloque.input)
            resultados.append({
                "type": "tool_result",
                "tool_use_id": bloque.id,
                "content": salida,
            })
    messages.append({"role": "user", "content": resultados})
```

Tres detalles que marcan la diferencia entre una demo y algo usable:

- **Límite de pasos** (`range(6)`): sin él, un error de razonamiento se convierte en un bucle caro.
- **Herramientas pequeñas y bien descritas**: el modelo elige según la descripción. Una descripción vaga produce llamadas erróneas.
- **Validación de los argumentos** antes de ejecutar nada con efectos reales.

## Cuándo SÍ tiene sentido un agente

- Tareas **abiertas** donde el camino depende de lo que se vaya encontrando (investigar un incidente, depurar un fallo, preparar un informe con datos de varias fuentes).
- Cuando hay muchas herramientas posibles y la combinación correcta no se puede fijar de antemano.
- Cuando el coste de un error es bajo o hay una persona que revisa el resultado.

## Cuándo NO usar un agente

- El proceso es fijo y repetible: usa un flujo en código.
- Necesitas **respuestas deterministas** (cálculos de facturación, cumplimiento normativo).
- No puedes tolerar latencia o coste variables: cada vuelta del bucle es una llamada al modelo.
- No tienes forma de evaluar si el agente lo hace bien (ver [cómo evaluar LLMs en producción](/blog/evals-llm-produccion)).

## Riesgos reales

1. **Acciones con efectos**: borrar, pagar, enviar emails. Pide confirmación humana en lo irreversible.
2. **Inyección de instrucciones**: si el agente lee contenido externo, ese contenido puede intentar darle órdenes. Lo trato en [seguridad en aplicaciones con LLMs](/blog/seguridad-llm-prompt-injection).
3. **Coste**: un agente puede hacer decenas de llamadas por tarea. Mira [cuánto cuesta realmente implementar IA](/blog/cuanto-cuesta-ia-empresa) y [prompt caching](/blog/prompt-caching-ahorrar-costes).
4. **Fiabilidad**: la probabilidad de acertar cae con cada paso encadenado. Pocos pasos, herramientas claras.

## Cómo empezar sin complicarte

1. Escribe el proceso como flujo. Si funciona, ya está.
2. Si hay un punto donde la decisión es genuinamente abierta, convierte **solo ese punto** en agente.
3. Registra cada llamada a herramienta (qué pidió, qué devolvió).
4. Crea 20 casos de prueba reales antes de dar nada por bueno.

## Conclusión

Un agente es una herramienta potente para problemas abiertos, no una forma moderna de llamar a la automatización. Empieza simple, limita pasos y permisos, y mide antes de ampliar.

Si estás valorando automatizar un proceso con agentes en tu empresa, puedes [pedirme una llamada](/#contacto) y lo revisamos con tu caso.

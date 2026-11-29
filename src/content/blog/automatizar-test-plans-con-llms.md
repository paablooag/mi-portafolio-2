---
title: "Automatizar Test Plans con LLMs y Ollama: arquitectura práctica"
description: "Cómo generar, validar y mantener Test Plans y casos de prueba con modelos de lenguaje ejecutados en local, sin enviar datos sensibles a servicios externos."
pubDate: 2026-11-14
author: "Pablo Alcalde García"
tags: ["Ollama", "LLMs", "Testing", "Automatización", "IA aplicada"]
draft: false
---

Escribir Test Plans y casos de prueba es imprescindible para la calidad del software, pero también es una de las tareas más lentas y repetitivas de QA. En mi trabajo actual en UST, en un proyecto para Telefónica, he construido una solución que usa **modelos de lenguaje ejecutados en local con Ollama** para acelerar esa parte sin perder control. Aquí te explico la arquitectura de forma general, sin entrar en datos de cliente.

## El problema

Un Test Plan parte de requisitos o especificaciones. A partir de ahí hay que derivar:

- Casos de prueba con precondiciones, pasos y resultado esperado.
- Tests unitarios o de integración para cada comportamiento.
- Documentación que explique qué se cubre y qué queda fuera.

Hacerlo a mano es lento, y es fácil que se pierdan casos límite. Usar un LLM en la nube resuelve la velocidad, pero puede no ser aceptable si los requisitos contienen información sensible. Por eso la opción local es clave.

## Arquitectura en cinco pasos

1. **Entrada estructurada**: requisitos y especificaciones en un formato fijo.
2. **Prompt con plantilla**: el modelo recibe instrucciones claras y un esquema de salida.
3. **Generación local**: un modelo cuantizado en Ollama produce la propuesta.
4. **Validación automática**: se comprueba el esquema, los campos obligatorios y los duplicados antes de aceptar nada.
5. **Revisión humana y trazabilidad**: una persona aprueba el resultado y todo queda versionado.

El punto 4 es el más importante. Un LLM puede equivocarse en el formato o inventar un campo; por eso nunca se confía en la salida sin validarla.

## Ejemplo: generar casos de prueba desde un requisito

Ollama expone una API HTTP local. Con `format: "json"` le pedimos una respuesta JSON, que después validamos:

```python
import json
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

def generar_casos(requisito: str) -> list[dict]:
    prompt = f"""Eres un ingeniero de QA. Genera casos de prueba en formato JSON
como una lista de objetos con los campos: id, titulo, precondiciones, pasos y resultado_esperado.
Requisito: {requisito}"""

    r = requests.post(
        OLLAMA_URL,
        json={"model": "llama3.2", "prompt": prompt, "format": "json", "stream": False},
        timeout=120,
    )
    r.raise_for_status()
    casos = json.loads(r.json()["response"])

    # Validación mínima antes de aceptar la salida
    campos = {"id", "titulo", "precondiciones", "pasos", "resultado_esperado"}
    for caso in casos:
        faltan = campos - caso.keys()
        if faltan:
            raise ValueError(f"Caso {caso.get('id', '?')} incompleto: faltan {faltan}")
    return casos
```

Este fragmento es deliberadamente simple. En un sistema real añadiría reintentos, control de duplicados y un esquema validado con una librería como Pydantic.

## Qué ganas con este enfoque

- **Velocidad**: el primer borrador de un Test Plan aparece en minutos.
- **Cobertura**: el modelo sugiere casos límite que a veces se olvidan.
- **Privacidad**: los requisitos no salen de tu infraestructura.
- **Coste predecible**: no pagas por token en cada ejecución.

## Lo que no conviene olvidar

- Los modelos locales suelen ser menos capaces que los grandes modelos en la nube. Hay que medir la calidad con casos de referencia.
- La IA propone; la persona decide. El objetivo es reducir el trabajo manual, no eliminar la revisión.
- Versiona los prompts igual que el código. Un cambio pequeño en la plantilla puede alterar mucho los resultados.

## Para terminar

Automatizar Test Plans con LLMs es una mejora real cuando se diseña con validación, revisión humana y datos bajo control. Si tu equipo de QA quiere explorar algo así, puedes [pedirme una llamada](/#contacto) y lo vemos con tu caso concreto.

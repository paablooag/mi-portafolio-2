---
title: "Prompt caching: cómo reducir el coste y la latencia de tus llamadas a LLMs"
description: "Qué es el prompt caching, cómo funciona en Anthropic y OpenAI, cuándo ahorra de verdad y cómo estructurar tus prompts para aprovecharlo con ejemplos en Python."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["IA aplicada", "Prompt Caching", "Costes", "LLMs", "Optimización"]
draft: false
---

En casi todas las aplicaciones con LLMs hay una parte del prompt que **se repite en cada llamada**: las instrucciones del sistema, la descripción de las herramientas, un documento largo, unos ejemplos. Pagar y procesar ese texto idéntico una y otra vez es un desperdicio. El **prompt caching** (caché de prompts) permite al proveedor reutilizar el trabajo ya hecho sobre esa parte fija.

## Cómo funciona, a alto nivel

El modelo procesa tu prompt de principio a fin. Si el **comienzo** del prompt es idéntico al de una llamada reciente, el proveedor puede reutilizar su procesamiento interno en lugar de repetirlo. Resultado: las llamadas posteriores son **más baratas y más rápidas** en esa parte.

Dos consecuencias importantes:

1. **Solo cuenta el prefijo idéntico.** Si cambias algo al principio del prompt, la caché de lo que viene detrás no sirve.
2. **El contenido variable debe ir al final.** Lo fijo primero, lo que cambia después.

## Qué ofrecen los proveedores (a grandes rasgos)

Las condiciones, descuentos y duraciones **cambian con el tiempo y por modelo**, así que consulta siempre la documentación y tarifas vigentes. Lo que sí es estable en concepto:

| | Anthropic | OpenAI |
|---|---|---|
| Activación | **Explícita**: marcas los bloques con `cache_control` | **Automática** para prompts largos |
| Caché | Dura unos minutos y se renueva con cada uso (existen opciones de más duración) | Se mantiene un tiempo limitado sin uso |
| Precio | Leer de la caché cuesta bastante menos que procesar de nuevo; escribir en caché puede costar algo más que una llamada normal | Descuento sobre los tokens de entrada cacheados |

En ambos casos hay un **tamaño mínimo** de prompt para que se aplique.

## Ejemplo con Anthropic

Marcas el bloque que quieres cachear (por ejemplo, un system prompt largo con instrucciones y ejemplos):

```python
import anthropic

client = anthropic.Anthropic()
MODELO = "..."  # modelo vigente en tu cuenta

INSTRUCCIONES_LARGAS = open("manual_soporte.md", encoding="utf-8").read()

resp = client.messages.create(
    model=MODELO,
    max_tokens=500,
    system=[
        {
            "type": "text",
            "text": INSTRUCCIONES_LARGAS,
            "cache_control": {"type": "ephemeral"},  # bloque cacheable
        }
    ],
    messages=[{"role": "user", "content": "¿Cómo devuelvo un pedido?"}],
)

print(resp.content[0].text)
print(resp.usage)  # incluye tokens leídos y escritos en caché
```

Mira `resp.usage`: te dice cuántos tokens se leyeron de caché y cuántos se escribieron. Es la forma de **comprobar que funciona**.

## Con OpenAI

Al ser automático, no hay que marcar nada, pero sí **ordenar bien el prompt**: lo fijo (instrucciones, ejemplos, documento) al principio, lo variable (la pregunta) al final. La respuesta incluye en `usage` el número de tokens de entrada cacheados.

## Cuándo ahorra de verdad

- **Prompts de sistema largos** (manuales, políticas, esquemas).
- **Muchas preguntas sobre el mismo documento** (analizar un contrato con 20 preguntas).
- **Agentes y bucles con herramientas**, donde en cada vuelta se reenvían las mismas definiciones y el historial.
- **Ejemplos few-shot** extensos.

## Cuándo NO ayuda

- Prompts cortos (por debajo del mínimo).
- Llamadas muy espaciadas en el tiempo: la caché caduca antes de reutilizarse.
- Prompts que cambian desde el principio en cada petición (por ejemplo, metes la fecha y hora al comienzo).

## Errores típicos que rompen la caché

1. **Datos variables al inicio**: timestamps, IDs de usuario o saludos personalizados en el primer párrafo.
2. **Reordenar herramientas** o cambiar su descripción entre llamadas.
3. **Cambiar parámetros** que invalidan la caché según el proveedor.
4. **No medir.** Sin mirar el uso de tokens cacheados, no sabes si ahorras.

## Una estructura de prompt que cachea bien

```
[1] Instrucciones del sistema (fijas)
[2] Definición de herramientas (fijas, mismo orden)
[3] Documento o contexto grande (fijo para la sesión)   <- punto de caché
[4] Historial de conversación (crece)
[5] Pregunta actual (variable)                          <- siempre al final
```

## Combínalo con otras palancas de coste

La caché no es la única. Elegir el modelo mínimo suficiente, usar un [modelo pequeño](/blog/modelos-de-lenguaje-pequenos-slm) para lo sencillo, limitar la longitud de las respuestas y procesar por lotes lo que no es urgente suman. Tienes el panorama completo en [cuánto cuesta implementar IA](/blog/cuanto-cuesta-ia-empresa) y en la [comparativa de precios de APIs](/blog/precios-apis-ia-2025). Si construyes [agentes](/blog/agentes-de-ia-guia-practica), es de lo primero que debes activar.

## Conclusión

El prompt caching es una de las optimizaciones con mejor relación esfuerzo-resultado: estructura tu prompt con lo fijo primero, actívalo (o asegúrate de que se aplica) y **verifica en el uso de tokens que realmente ahorras**.

Si quieres auditar el gasto en LLMs de tu producto, [hablemos](/#contacto).

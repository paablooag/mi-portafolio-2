---
title: "MCP (Model Context Protocol): qué es y cómo crear tu primer servidor"
description: "Qué es el Model Context Protocol, por qué importa para conectar LLMs con tus datos y herramientas, y cómo crear un servidor MCP en Python paso a paso."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["IA aplicada", "MCP", "LLMs", "Agentes de IA", "Python"]
draft: false
---

Cada vez que quieres que un modelo de lenguaje use una herramienta (consultar tu base de datos, leer un repositorio, crear un ticket) hay que escribir una integración a medida. Multiplica eso por cada aplicación y cada proveedor y tienes un problema de mantenimiento enorme. El **Model Context Protocol (MCP)** nace para resolverlo: un estándar abierto para que las aplicaciones de IA se conecten a herramientas y datos de forma común.

## Qué es MCP, en una frase

MCP es un protocolo abierto, presentado por Anthropic a finales de 2024, que define cómo una aplicación de IA (**cliente**) se comunica con un programa que le ofrece capacidades (**servidor**). Se suele comparar con un "USB-C para la IA": un conector común en lugar de un cable distinto para cada dispositivo.

## Las tres piezas que expone un servidor

| Primitiva | Qué es | Quién la controla | Ejemplo |
|---|---|---|---|
| **Tools** | Funciones que el modelo puede invocar | El modelo | `crear_ticket(titulo)` |
| **Resources** | Datos que la aplicación puede leer | La aplicación | El contenido de un archivo |
| **Prompts** | Plantillas de instrucciones reutilizables | El usuario | "Revisar este PR" |

Para empezar, casi todo el valor está en las **tools**.

## Cómo se comunican cliente y servidor

El protocolo admite varios transportes. Los dos que debes conocer:

- **stdio**: el cliente lanza el servidor como un proceso local y hablan por entrada/salida estándar. Ideal para herramientas en tu máquina.
- **HTTP (streamable)**: el servidor es remoto y varios clientes se conectan por red. Es lo que necesitas para compartirlo con un equipo.

## Tu primer servidor MCP en Python

El SDK oficial de Python incluye una interfaz sencilla (`FastMCP`):

```bash
pip install "mcp[cli]"
```

```python
# servidor_demo.py
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("demo")

@mcp.tool()
def sumar(a: int, b: int) -> int:
    """Suma dos números enteros."""
    return a + b

@mcp.tool()
def estado_pedido(id_pedido: str) -> str:
    """Devuelve el estado de un pedido a partir de su identificador."""
    # Aquí iría la consulta real a tu sistema
    return f"Pedido {id_pedido}: enviado"

if __name__ == "__main__":
    mcp.run()  # por defecto usa stdio
```

El decorador `@mcp.tool()` publica la función. El **docstring y los tipos** se convierten en la descripción y el esquema que ve el modelo, así que escribirlos bien no es opcional: es lo que determina si el modelo elige y usa bien la herramienta.

Para probarlo con el inspector oficial:

```bash
mcp dev servidor_demo.py
```

## Conectarlo a un cliente

Los clientes compatibles (editores, asistentes de escritorio, agentes) se configuran con un pequeño JSON que indica cómo lanzar el servidor. La forma habitual:

```json
{
  "mcpServers": {
    "demo": {
      "command": "python",
      "args": ["servidor_demo.py"]
    }
  }
}
```

El nombre exacto del archivo de configuración y su ubicación dependen de cada cliente; consúltalo en su documentación.

## Buenas prácticas de diseño

1. **Pocas herramientas, bien nombradas.** Con decenas de tools similares, el modelo se confunde. Mejor 5 claras que 30 ambiguas.
2. **Descripciones para el modelo, no para humanos.** Di cuándo usarla y cuándo no.
3. **Devuelve texto útil y corto.** Un volcado de 50.000 caracteres consume contexto y dinero.
4. **Permisos mínimos.** Una tool que lee no debería poder escribir.
5. **Valida y limita.** Nunca ejecutes SQL o comandos que el modelo te pase sin restringirlos.

## Seguridad: lo que no puedes ignorar

Un servidor MCP es una puerta de entrada a tus sistemas. Antes de publicar uno:

- Instala solo servidores en los que confíes: ejecutan código en tu máquina.
- Aplica el principio de mínimo privilegio y autenticación en servidores remotos.
- Recuerda que el contenido que devuelve una herramienta llega al modelo: puede contener instrucciones maliciosas. Más en [seguridad en aplicaciones con LLMs](/blog/seguridad-llm-prompt-injection).

## ¿Cuándo merece la pena MCP?

- Quieres que **varias aplicaciones de IA** usen la misma herramienta sin reescribirla.
- Construyes [agentes](/blog/agentes-de-ia-guia-practica) que necesitan acceso a sistemas internos.
- Quieres separar claramente "lo que sabe hacer el modelo" de "lo que hacen tus sistemas".

Si solo tienes una aplicación y dos funciones, una llamada de herramienta directa (function calling) es más sencilla. MCP compensa cuando hay varias aplicaciones o varios equipos.

## Conclusión

MCP no hace más inteligente al modelo: hace más fácil y más ordenado darle acceso a tus herramientas. Empieza con un servidor pequeño de lectura, mide, y amplía poco a poco los permisos.

Si quieres integrar IA con tus sistemas internos de forma segura, [hablemos](/#contacto).

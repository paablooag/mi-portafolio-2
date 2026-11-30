---
title: "Desarrollo guiado por especificaciones con IA: escribe la spec, deja que la IA implemente"
description: "Qué es el spec-driven development, por qué mejora el código generado por IA, una plantilla de especificación lista para usar y cómo integrarlo en tu equipo."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["IA aplicada", "Spec-driven development", "Productividad", "Calidad", "Programación"]
draft: false
---

Quien programa con asistentes de IA descubre pronto un patrón: **la calidad del resultado depende casi por completo de la claridad de lo que pides**. Si describes la tarea en una frase vaga, obtienes código plausible pero poco fiable. Si describes con precisión qué debe hacer, qué no, y cómo se comprobará, el resultado mejora drásticamente.

El **desarrollo guiado por especificaciones** (spec-driven development) convierte esa observación en método: **primero se escribe la especificación, después se implementa** (con ayuda de la IA) y se verifica contra ella. Es, en esencia, lo que buenos equipos han hecho siempre, pero ahora con un incentivo enorme para hacerlo bien.

## Por qué funciona especialmente bien con IA

1. **Reduce la ambigüedad.** Un modelo rellena los huecos con suposiciones; una spec cierra los huecos.
2. **Facilita la revisión.** Revisas "¿cumple la spec?" en lugar de "¿me gusta este código?".
3. **Es verificable.** Los criterios de aceptación se convierten en tests.
4. **Sobrevive al código.** La spec documenta la intención, que es lo que se pierde con el tiempo.
5. **Permite iterar barato.** Cambiar un párrafo de la spec es más barato que reescribir código.

## Qué debe tener una buena especificación

No hace falta un documento de 30 páginas. Una página bien pensada basta.

1. **Contexto y objetivo**: qué problema resuelve y para quién.
2. **Alcance**: qué entra y, sobre todo, **qué NO entra**.
3. **Comportamiento esperado**: casos de uso y flujos principales.
4. **Casos límite y errores**: qué pasa con datos vacíos, duplicados, fallos de red.
5. **Restricciones técnicas**: stack, convenciones, rendimiento, seguridad.
6. **Criterios de aceptación**: lista comprobable de "esto está hecho cuando…".

## Plantilla lista para copiar

```markdown
# Spec: <nombre de la funcionalidad>

## Contexto
<Por qué existe esto, quién lo usa, qué problema resuelve>

## Alcance
- Incluye: ...
- No incluye: ...

## Comportamiento
1. Cuando el usuario ..., el sistema ...
2. Si ..., entonces ...

## Casos límite
- Entrada vacía: ...
- Usuario sin permisos: ...
- Fallo del servicio externo: ...

## Restricciones
- Stack: ...
- Convenciones del proyecto: ...
- Seguridad: no registrar datos personales, validar entradas, ...

## Criterios de aceptación
- [ ] ...
- [ ] ...
- [ ] Hay tests que cubren los casos límite
```

## El flujo de trabajo

### 1. Redacta la spec (tú, con ayuda si quieres)

Puedes pedirle a la IA que te haga preguntas para completar huecos antes de escribirla:

```
Voy a implementar [funcionalidad]. Antes de escribir código, hazme las
preguntas necesarias para completar una especificación: casos límite,
errores, permisos, rendimiento. No propongas código todavía.
```

### 2. Revisa la spec

Es la revisión más barata y rentable. Un error de diseño aquí cuesta minutos; en el código, horas.

### 3. Pide primero los tests

```
Con esta especificación, escribe los tests que verificarían cada criterio
de aceptación. No implementes todavía.
```

Revisa que los tests tengan sentido y **fallen** (no hay implementación aún).

### 4. Implementa en pasos pequeños

Pide la implementación por partes, ejecutando los tests tras cada una. Si algo falla, **corrige la spec o el código**, pero no dejes que diverjan.

### 5. Verifica contra la spec

Antes de dar nada por terminado, recorre los criterios de aceptación uno a uno.

## Un ejemplo breve

**Spec** (fragmento): "Un usuario puede solicitar una llamada. Debe aportar nombre y teléfono válidos. Si el email ya existe en las últimas 24 h, no se crea una solicitud duplicada y se muestra un aviso."

**Test derivado** (Vitest):

```typescript
import { describe, it, expect } from 'vitest'
import { solicitarLlamada } from './solicitarLlamada'

describe('solicitarLlamada', () => {
  it('rechaza teléfonos inválidos', async () => {
    const r = await solicitarLlamada({ nombre: 'Ana', telefono: 'abc' })
    expect(r.ok).toBe(false)
  })

  it('no duplica solicitudes en 24 h', async () => {
    await solicitarLlamada({ nombre: 'Ana', telefono: '600000000', email: 'a@x.com' })
    const r = await solicitarLlamada({ nombre: 'Ana', telefono: '600000000', email: 'a@x.com' })
    expect(r.duplicada).toBe(true)
  })
})
```

La spec produjo los casos de prueba casi sola; la IA completa la implementación.

## Cómo encaja con tu repositorio

Guarda las specs **en el repositorio** (por ejemplo, `docs/specs/`) y referéncialas en los pull requests. Un archivo de instrucciones del proyecto con convenciones y comandos ayuda a que la IA las respete; lo explico en [documentar proyectos con IA](/blog/documentar-proyectos-con-ia).

## Cuándo NO hace falta una spec

- Cambios triviales (renombrar, ajustar estilos).
- Exploración y prototipado rápido, donde aún no sabes qué quieres ([vibe coding](/blog/vibe-coding-buenas-practicas)).

La regla: **cuanto más caro sea un error, más precisa debe ser la spec.**

## Conclusión

La IA no elimina la necesidad de pensar qué construir; la hace más importante, porque ahora implementar es barato y **especificar mal es lo caro**. Escribir una buena spec, verificarla con tests y revisar contra ella es la forma más fiable de sacar partido a los asistentes de código.

Más prácticas en [integrar IA en tu flujo de trabajo](/blog/ia-en-flujo-de-trabajo-dev). Si quieres implantar este método en tu equipo, [hablemos](/#contacto).

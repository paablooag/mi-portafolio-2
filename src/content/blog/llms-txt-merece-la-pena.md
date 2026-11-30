---
title: "llms.txt: qué es, para qué sirve y si merece la pena crearlo"
description: "Qué es el archivo llms.txt, cómo se escribe, qué dicen (y no dicen) los datos sobre su uso por parte de las IA y cuándo tiene sentido añadirlo a tu web."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["SEO", "llms.txt", "IA", "SEO Técnico", "GEO"]
draft: false
---

Si sigues el mundo del SEO, habrás visto `llms.txt` por todas partes. Se presenta como "el `robots.txt` para la IA". Antes de dedicarle una tarde, conviene separar qué es, qué se sabe de verdad y qué es entusiasmo.

## Qué es llms.txt

Es una **propuesta** (publicada por Jeremy Howard en 2024) para colocar en la raíz de tu sitio (`tudominio.com/llms.txt`) un archivo en **Markdown** que resume tu web de forma legible para un modelo de lenguaje: de qué trata, y enlaces a las páginas clave con una breve descripción.

La motivación es práctica: los modelos tienen contexto limitado y las webs están llenas de navegación, anuncios y JavaScript. Un índice limpio y curado les ahorra trabajo.

## Cómo se escribe

El formato propuesto es sencillo: un título, un resumen en una cita y secciones con listas de enlaces.

```markdown
# Pablo Alcalde García

> Portafolio y blog de un AI Software Engineer: IA aplicada, desarrollo
> full-stack con Astro, Nuxt y FastAPI, y SEO técnico.

## Servicios

- [Contacto y solicitud de llamada](https://pabloalcalde.dev/#contacto): cómo trabajar juntos
- [Proyectos](https://pabloalcalde.dev/proyectos): casos reales

## Guías destacadas

- [Qué hace un AI Software Engineer](https://pabloalcalde.dev/blog/que-hace-un-ai-software-engineer): perfiles y cuándo contratarlos
- [Ollama: modelos en local](https://pabloalcalde.dev/blog/ollama-guia-completa): instalación y uso

## Opcional

- [Blog completo](https://pabloalcalde.dev/blog)
```

Existe también la variante `llms-full.txt`, con el contenido completo de la documentación en un solo archivo, pensada sobre todo para documentación técnica.

## ¿Lo usan realmente los buscadores y asistentes?

Aquí viene la parte incómoda: **no hay confirmación pública y generalizada** de que los grandes buscadores o asistentes lean `llms.txt` para decidir qué citar o cómo posicionar. Algunos representantes de buscadores han dicho expresamente que no lo usan como señal de posicionamiento. En cambio, hay **herramientas de desarrollo y agentes** que sí lo consumen, sobre todo para documentación de librerías.

Traducción: no esperes un empujón de posicionamiento por tenerlo.

## Entonces, ¿merece la pena?

| Caso | Valor |
|---|---|
| Documentación técnica de una librería o API | **Alto**: los asistentes de código la consultan |
| Web de contenido con muchas páginas | Bajo-medio, coste mínimo |
| Tienda o web corporativa pequeña | Bajo: tu tiempo rinde más en otras cosas |

Si tienes documentación para desarrolladores, ponlo. En el resto de casos, es un experimento barato (30 minutos), pero **no sustituye a lo que sí funciona**.

## Lo que sí mueve la aguja antes que llms.txt

1. Contenido útil y original ([cómo funciona el algoritmo de Google](/blog/como-funciona-el-algoritmo-google)).
2. Base técnica sana: rastreo, velocidad, HTML en el servidor ([SEO técnico](/blog/seo-tecnico-guia)).
3. Datos estructurados correctos ([JSON-LD en 2026](/blog/json-ld-datos-estructurados-2026)).
4. Una estrategia pensada para respuestas de IA ([GEO](/blog/seo-para-ia-geo)).

## Cómo publicarlo en Astro o Nuxt

Es un archivo estático. En **Astro**, ponlo en `public/llms.txt`. En **Nuxt**, en `public/llms.txt` (Nuxt 4: `public/` en la raíz). Se sirve tal cual en `/llms.txt`. Si lo generas desde tu contenido, hazlo en el build para que no se quede obsoleto.

## Conclusión

`llms.txt` es una idea razonable con evidencia limitada de impacto en el SEO. Úsalo si tienes documentación técnica o si te cuesta media hora; no le atribuyas milagros. Invierte primero en lo básico.

¿Quieres una revisión técnica de tu web antes de adoptar tendencias? [Pídeme una llamada](/#contacto).

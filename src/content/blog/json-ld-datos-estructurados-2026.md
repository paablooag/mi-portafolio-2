---
title: "JSON-LD y datos estructurados en 2026: qué implementar y qué ya no compensa"
description: "Guía práctica de datos estructurados con JSON-LD: tipos que sí importan (Organization, Article, Product, LocalBusiness), @graph, validación y errores comunes."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["SEO", "Datos Estructurados", "JSON-LD", "SEO Técnico", "Schema.org"]
draft: false
---

Los datos estructurados son código que describe **qué es** el contenido de una página (un artículo, un producto, una empresa, un evento) en un formato que las máquinas entienden sin adivinar. Se escriben casi siempre en **JSON-LD**, el formato que recomienda Google. En 2026 siguen siendo útiles, pero conviene saber **qué compensa implementar** y qué ya no da resultados visibles.

## Para qué sirven (y para qué no)

Sirven para:

- Ayudar a los buscadores a **entender entidades** (quién eres, qué ofreces, quién escribió esto).
- Optar a **resultados enriquecidos** (rich results) cuando el tipo está soportado.
- Dar **datos limpios y consistentes** a sistemas que resumen contenido, incluidas las respuestas generadas por IA ([SEO para IA](/blog/seo-para-ia-geo)).

**No** sirven para:

- Garantizar mejores posiciones por sí solos. No son un factor de ranking directo.
- "Engañar": marcar datos que no están visibles en la página incumple las directrices y puede acarrear acciones manuales.

## Qué ha cambiado: no todo da resultado visible

Google ha ido **restringiendo o retirando** varios resultados enriquecidos con los años. Por ejemplo, los de **FAQ y HowTo** quedaron muy limitados en la práctica. Por eso, antes de invertir tiempo, comprueba en la **galería oficial de datos estructurados de Google** qué tipos tienen hoy función visible. Aun cuando no haya rich result, un marcado correcto sigue aportando contexto semántico, pero priorízalo en consecuencia.

## Los tipos que sí compensa implementar

| Tipo | Úsalo en | Para qué |
|---|---|---|
| `Organization` / `Person` | Home / sobre mí | Identidad, enlaces a perfiles (`sameAs`), contacto |
| `WebSite` | Home | Identifica el sitio y su nombre |
| `Article` / `BlogPosting` | Artículos | Autor, fechas, titular, imagen |
| `BreadcrumbList` | Páginas con jerarquía | Migas de pan en resultados |
| `Product` + `Offer` + `AggregateRating` | Fichas de producto | Precio, disponibilidad, valoraciones |
| `LocalBusiness` | Negocios con local | Dirección, horario, teléfono |
| `Event` | Eventos | Fecha, lugar, entradas |

## Un ejemplo completo con @graph

La buena práctica es describir las **entidades** y **conectarlas** con `@id`, en lugar de bloques sueltos:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://pabloalcalde.dev/#persona",
      "name": "Pablo Alcalde García",
      "jobTitle": "AI Software Engineer",
      "url": "https://pabloalcalde.dev",
      "sameAs": [
        "https://www.linkedin.com/in/pabloalcaldegarcia",
        "https://github.com/paablooag"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://pabloalcalde.dev/#sitio",
      "url": "https://pabloalcalde.dev",
      "name": "Pablo Alcalde García",
      "publisher": { "@id": "https://pabloalcalde.dev/#persona" },
      "inLanguage": ["es-ES", "en-US"]
    },
    {
      "@type": "BlogPosting",
      "@id": "https://pabloalcalde.dev/blog/evals-llm-produccion#articulo",
      "headline": "Cómo evaluar un sistema con LLMs (evals)",
      "datePublished": "2026-11-30",
      "author": { "@id": "https://pabloalcalde.dev/#persona" },
      "isPartOf": { "@id": "https://pabloalcalde.dev/#sitio" }
    }
  ]
}
</script>
```

Fíjate en que el artículo **referencia** a la persona y al sitio por `@id`: se construye un pequeño grafo de entidades coherente.

## Cómo generarlo en un framework

Genera el JSON desde los **datos reales** de la página, nunca lo copies a mano en cada una.

**Astro** (como en este mismo sitio):

```astro
---
const { titulo, descripcion, fecha } = Astro.props;
const schema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: titulo,
  description: descripcion,
  datePublished: fecha.toISOString(),
  author: { "@type": "Person", name: "Pablo Alcalde García" },
};
---
<script type="application/ld+json" set:html={JSON.stringify(schema)} />
```

**Nuxt** con el módulo de Schema.org, o con `useHead` insertando el script. Más en [SEO para desarrolladores web](/blog/seo-para-desarrolladores-web).

## Validación

1. **Prueba de resultados enriquecidos de Google**: indica si la página puede optar a rich results.
2. **Schema Markup Validator** (schema.org): valida la sintaxis y el vocabulario con independencia de Google.
3. **Search Console → Mejoras**: errores y advertencias a escala de sitio.

## Errores comunes

1. **Marcar contenido que no se ve** en la página (incumple las directrices).
2. **Datos desactualizados**: precios, disponibilidad, horarios que ya no son ciertos.
3. **Propiedades obligatorias que faltan** o tipos incorrectos.
4. **Duplicar el mismo marcado** en JSON-LD y Microdata con valores distintos.
5. **Valoraciones inventadas o autopublicadas** (autovaloraciones de tu propio negocio no son elegibles).
6. **Marcado que solo existe tras ejecutar JavaScript** y no en el HTML inicial. Mejor en el servidor ([SEO técnico](/blog/seo-tecnico-guia)).

## Checklist rápido

- [ ] `Organization` o `Person` + `WebSite` en la home, con `sameAs`.
- [ ] `BlogPosting`/`Article` con autor y fechas en cada artículo.
- [ ] `BreadcrumbList` donde haya jerarquía.
- [ ] `Product`/`LocalBusiness` si aplica, con datos al día.
- [ ] Todo generado desde datos reales y validado.

## Conclusión

Los datos estructurados no son magia, pero son higiene SEO de bajo coste: describe tus entidades con claridad, conéctalas con `@graph`, mantén los datos al día y valida. Prioriza lo que Google soporta hoy y no esperes milagros de posicionamiento.

Si quieres una auditoría técnica SEO de tu web, [pídeme una llamada](/#contacto).

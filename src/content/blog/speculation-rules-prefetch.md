---
title: "Speculation Rules API: navegaciones instantáneas con prefetch y prerender"
description: "Cómo usar la Speculation Rules API para precargar o prerenderizar páginas y lograr navegaciones casi instantáneas, con ejemplos, riesgos y compatibilidad."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["Rendimiento", "Speculation Rules", "Core Web Vitals", "SEO Técnico", "JavaScript"]
draft: false
---

Una de las formas más efectivas de que una web "se sienta" instantánea no es optimizar la página actual, sino **tener ya lista la siguiente**. La **Speculation Rules API** permite indicar al navegador qué páginas es probable que visite el usuario para que las **precargue (prefetch)** o incluso las **renderice por adelantado (prerender)**. Cuando el usuario hace clic, la navegación es casi inmediata.

## Prefetch y prerender: la diferencia

| | Prefetch | Prerender |
|---|---|---|
| Qué hace | Descarga el documento (HTML) | Carga y renderiza la página completa en segundo plano |
| Beneficio | Ahorra la espera de red | Navegación prácticamente instantánea |
| Coste | Bajo | Mayor (CPU, memoria, red) |
| Riesgo | Mínimo | Efectos secundarios si la página ejecuta código al cargarse |

## Cómo se declara

Se hace con un bloque `<script type="speculationrules">` que contiene JSON:

```html
<script type="speculationrules">
{
  "prerender": [
    {
      "where": { "href_matches": "/blog/*" },
      "eagerness": "moderate"
    }
  ],
  "prefetch": [
    {
      "where": { "and": [
        { "href_matches": "/*" },
        { "not": { "selector_matches": "[rel~=nofollow]" } }
      ]},
      "eagerness": "conservative"
    }
  ]
}
</script>
```

### Qué es `eagerness`

Controla **cuándo** se especula:

- `immediate`: en cuanto se evalúa la regla (muy agresivo).
- `eager`: pronto, ante indicios leves.
- `moderate`: al pasar el cursor por el enlace unos instantes (o equivalentes).
- `conservative`: solo al empezar a pulsar (mousedown / touchstart).

Empieza por `moderate` o `conservative`: equilibran velocidad y desperdicio.

## Compatibilidad: mejora progresiva

Esta API está implementada en navegadores basados en **Chromium** y **no en todos los demás**. Los navegadores que no la entienden simplemente **ignoran** el bloque, así que es una **mejora progresiva** sin riesgo de romper nada. Comprueba el soporte actual en caniuse antes de apoyarte en ella.

## Los riesgos que debes controlar

El prerender **ejecuta la página** antes de que el usuario la vea. Eso puede causar problemas si tu página:

1. **Cuenta visitas** o dispara analítica al cargar: se registrarían páginas que nadie llegó a ver.
2. **Ejecuta acciones con efectos** (enviar algo, marcar como leído, consumir un cupón) al cargar.
3. **Depende del estado de sesión** de forma sensible.

Dos defensas:

```javascript
// Ejecuta analítica solo cuando la página se activa de verdad
if (document.prerendering) {
  document.addEventListener('prerenderingchange', iniciarAnalitica, { once: true });
} else {
  iniciarAnalitica();
}
```

Y excluye de la especulación las rutas con efectos (cierre de sesión, acciones, carrito):

```json
{ "not": { "href_matches": "/logout" } }
```

## Qué páginas conviene especular

- La **página siguiente más probable**: del listado al detalle, de la home al producto estrella.
- Enlaces del **menú principal**.
- Páginas **ligeras y sin efectos** al cargar.

Evita especular sobre todo: gastas ancho de banda del usuario y recursos de tu servidor para nada.

## En frameworks y sitios estáticos

- **Astro** incluye una opción de prefetch de enlaces integrada; puedes complementarla con reglas de especulación en el `<head>` del layout.
- **Nuxt** hace prefetch automático de rutas con `<NuxtLink>`; las reglas de especulación pueden añadirse mediante `useHead`.
- En un sitio estático, basta con añadir el `<script>` al layout común.

Así se complementa con la optimización de carga inicial que explico en [Core Web Vitals](/blog/core-web-vitals-2025) y con el rendimiento de interacción de [reducir el INP](/blog/reducir-inp-casos-practicos).

## Cómo comprobar que funciona

En Chrome DevTools → **Application → Speculative loads** puedes ver qué reglas se han detectado y qué páginas se han precargado o prerenderizado, y el motivo si no.

## ¿Mejora el SEO?

Indirectamente: navegaciones más rápidas mejoran la experiencia y las métricas de uso. No es una señal de posicionamiento por sí misma, y **no cambia lo que ven los rastreadores**. Como siempre, la base es técnica sólida ([SEO técnico](/blog/seo-tecnico-guia)).

## Conclusión

Speculation Rules es una mejora progresiva de bajo riesgo y alto impacto percibido, siempre que controles los efectos secundarios del prerender. Empieza con prefetch y `eagerness: moderate` en tus rutas principales, mide y amplía.

Si quieres que tu web se sienta instantánea y supere Core Web Vitals, [hablemos](/#contacto).

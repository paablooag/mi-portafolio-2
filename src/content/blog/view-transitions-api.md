---
title: "View Transitions API: animaciones de navegación nativas en Astro, Nuxt y CSS"
description: "Cómo usar la View Transitions API para crear transiciones fluidas entre páginas y estados, con ejemplos en CSS puro, Astro y Nuxt, y consejos de accesibilidad."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["Frontend", "View Transitions", "CSS", "Astro", "Nuxt"]
draft: false
---

Las transiciones fluidas entre pantallas hacían que las aplicaciones nativas se sintieran más pulidas que la web. Durante años, replicarlo exigía librerías de animación y mucho código frágil. La **View Transitions API** lo trae al navegador: el propio navegador captura el "antes" y el "después" y anima entre ambos con CSS.

## Dos modos de uso

1. **Transiciones en el mismo documento** (SPA): cambias el DOM con JavaScript y envuelves el cambio en `document.startViewTransition()`.
2. **Transiciones entre documentos** (sitios multipágina): activas una regla CSS y el navegador anima **la navegación normal** entre páginas, sin SPA.

El segundo es especialmente atractivo: un sitio estático tradicional consigue transiciones elegantes con **cero JavaScript**.

## Transición en el mismo documento

```javascript
function actualizarLista(nuevoHTML) {
  if (!document.startViewTransition) {
    contenedor.innerHTML = nuevoHTML; // sin soporte: cambio normal
    return;
  }
  document.startViewTransition(() => {
    contenedor.innerHTML = nuevoHTML;
  });
}
```

Por defecto hace un fundido cruzado. Siempre prevé el caso **sin soporte**: la funcionalidad debe seguir funcionando sin animación.

## Transición entre páginas con CSS puro

```css
@view-transition {
  navigation: auto;
}
```

Con esa regla en las páginas de origen y destino (del mismo origen), el navegador anima la navegación. La compatibilidad ha ido creciendo, pero **comprueba el estado actual en caniuse** y trátalo como mejora progresiva.

## Animar elementos concretos

Dale un nombre a un elemento y el navegador lo "empareja" entre las dos páginas, animando posición y tamaño:

```css
/* Miniatura en el listado */
.tarjeta-imagen {
  view-transition-name: hero-articulo;
}
/* La imagen grande en la página de detalle */
.articulo-imagen {
  view-transition-name: hero-articulo;
}
```

Regla importante: cada `view-transition-name` debe ser **único** en la página. En listas, genéralo dinámicamente (`style="view-transition-name: item-{{id}}"`).

Y puedes personalizar la animación con pseudoelementos:

```css
::view-transition-old(root) { animation: 200ms ease-out both fade-out; }
::view-transition-new(root) { animation: 300ms ease-in both fade-in; }

@keyframes fade-out { to { opacity: 0; } }
@keyframes fade-in  { from { opacity: 0; } }
```

## En Astro

Astro integra las transiciones de vista con un componente que se añade al `<head>` del layout. En la versión 4 se llama `ViewTransitions`; en versiones posteriores se ha renombrado a `ClientRouter`. Mira la documentación de tu versión:

```astro
---
import { ViewTransitions } from 'astro:transitions'; // Astro 4
---
<head>
  <ViewTransitions />
</head>
```

Con directivas como `transition:name` y `transition:persist` puedes emparejar elementos y **mantener el estado** de componentes (un reproductor de audio, un menú) entre páginas. Ten en cuenta que esto convierte la navegación en cliente: los scripts que se ejecutan al cargar la página deben escucharse con el evento `astro:page-load` para que se vuelvan a ejecutar. Si te interesa Astro, mira la [guía completa de Astro](/blog/astro-guia-completa-2025).

## En Nuxt

Nuxt ofrece soporte experimental de View Transitions mediante una opción de configuración:

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  experimental: {
    viewTransition: true,
  },
});
```

Y puedes activarlo o ajustarlo por página con `definePageMeta`. Como es experimental, consulta la documentación de tu versión de Nuxt ([novedades de Nuxt 4](/blog/nuxt4-novedades-guia)).

## Accesibilidad: no la olvides

Las animaciones pueden molestar o desorientar. **Respeta la preferencia del sistema**:

```css
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

Además, no uses la animación para transmitir información esencial, y mantén duraciones cortas (idealmente por debajo de medio segundo).

## Rendimiento y SEO

- Las transiciones no deberían **retrasar** la navegación: mantenlas ligeras.
- Evita animar elementos enormes o numerosos.
- No cambian lo que ven los rastreadores: el contenido sigue siendo HTML normal. Combínalo con [Speculation Rules](/blog/speculation-rules-prefetch) para navegaciones casi instantáneas y con [Core Web Vitals](/blog/core-web-vitals-2025) bajo control.

## Cuándo merece la pena

- Sitios con **navegación repetitiva** (catálogos, blogs, portafolios) donde pulir la experiencia aporta.
- Cuando ya tienes una base de rendimiento sólida.

Y cuándo no: si te obliga a reestructurar mucho o si tu audiencia usa mayoritariamente navegadores sin soporte, el beneficio es pequeño.

## Conclusión

La View Transitions API acerca la web a la fluidez de una app con muy poco código, y degrada con elegancia donde no hay soporte. Empieza con la regla CSS de navegación, añade nombres a uno o dos elementos clave y respeta siempre `prefers-reduced-motion`.

Si quieres una web rápida y con una experiencia cuidada, [pídeme una llamada](/#contacto).

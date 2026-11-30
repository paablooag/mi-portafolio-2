---
title: "Cómo reducir el INP: casos prácticos para webs que responden al instante"
description: "Guía práctica para mejorar el INP (Interaction to Next Paint): cómo medirlo, encontrar interacciones lentas y arreglarlas con tareas largas, JavaScript de terceros y renderizado."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["SEO", "Core Web Vitals", "INP", "Rendimiento", "JavaScript"]
draft: false
---

Entre los tres Core Web Vitals, el **INP (Interaction to Next Paint)** es el que más suele suspender, y el menos comprendido. Mide **cuánto tarda la página en responder visualmente** cuando el usuario hace clic, toca o pulsa una tecla. Si pulsas un botón y no pasa nada durante medio segundo, tu INP es malo.

Lo explico a fondo en [Core Web Vitals 2025](/blog/core-web-vitals-2025). Aquí vamos a lo práctico: **cómo encontrar y arreglar las interacciones lentas**.

## Qué mide exactamente

Para cada interacción, el INP suma tres fases:

1. **Retraso de entrada**: el navegador está ocupado y tarda en atender el evento.
2. **Tiempo de procesamiento**: lo que tardan tus manejadores de eventos.
3. **Retraso de presentación**: calcular el layout y pintar el siguiente fotograma.

El valor reportado representa, en la práctica, la peor interacción de la visita (en percentil alto). Umbrales de Google: **bueno ≤ 200 ms**, mejorable hasta 500 ms, malo por encima.

## Paso 1: mídelo con datos reales

Los datos de laboratorio no capturan bien el INP porque dependen de **interacciones reales**.

- **Search Console → Core Web Vitals**: qué URLs fallan, con datos de usuarios.
- **PageSpeed Insights**: sección de datos de campo.
- **Librería `web-vitals`**, para medir en tu propia web con atribución:

```javascript
import { onINP } from 'web-vitals/attribution';

onINP(({ value, attribution }) => {
  console.log('INP:', Math.round(value), 'ms');
  console.log('Elemento:', attribution.interactionTarget);
  console.log('Tipo de evento:', attribution.interactionType);
  // Envía esto a tu analítica para ver qué interacciones fallan
});
```

La atribución te dice **qué elemento** y **qué tipo de evento** provocan la peor latencia, que es justo lo que necesitas para saber dónde mirar.

## Paso 2: reproduce y diagnostica

En Chrome DevTools → **Performance**: graba, realiza la interacción lenta y busca en el hilo principal:

- **Long tasks** (bloques de más de 50 ms).
- Qué función ocupa más tiempo (`Bottom-Up`).
- Si el coste está en tu JavaScript, en estilos/layout o en pintar.

## Caso 1: un manejador de eventos que hace demasiado

**Síntoma**: al pulsar "Filtrar" hay un retardo; el manejador recalcula y pinta todo.

**Arreglo**: haz lo mínimo para **pintar la respuesta visual** y difiere el resto.

```javascript
button.addEventListener('click', async () => {
  button.classList.add('cargando');          // feedback visual inmediato
  await yieldToMain();                        // deja que el navegador pinte
  const resultado = calcularFiltroPesado();   // trabajo costoso después
  render(resultado);
});

function yieldToMain() {
  if (globalThis.scheduler?.yield) return scheduler.yield();
  return new Promise((r) => setTimeout(r, 0)); // alternativa
}
```

`scheduler.yield()` cede el control al navegador y permite continuar después con prioridad; no está disponible en todos los navegadores, de ahí la alternativa con `setTimeout`.

## Caso 2: una tarea larga que bloquea el hilo

**Síntoma**: procesar una lista enorme congela la página.

**Arreglo**: parte el trabajo en trozos y cede entre ellos.

```javascript
async function procesarEnLotes(items, tamLote = 200) {
  for (let i = 0; i < items.length; i += tamLote) {
    procesarLote(items.slice(i, i + tamLote));
    await yieldToMain();
  }
}
```

Para cálculo realmente pesado, mueve el trabajo a un **Web Worker**.

## Caso 3: scripts de terceros

Analítica, chats, píxeles de marketing, widgets… A menudo son los grandes culpables del hilo principal.

- Audita cuáles cargas y **elimina los que no aportan**.
- Cárgalos **tarde** (tras la interacción o cuando el navegador esté inactivo).
- Evita cargar muchos de golpe al inicio.

## Caso 4: demasiado DOM y re-renders costosos

Páginas con miles de nodos hacen cada actualización más cara.

- Reduce el tamaño del DOM; **virtualiza listas largas**.
- Usa `content-visibility: auto` en secciones fuera de pantalla para ahorrar trabajo de renderizado:

```css
.seccion-larga {
  content-visibility: auto;
  contain-intrinsic-size: auto 800px; /* reserva espacio estimado */
}
```

- En frameworks (Vue, React), evita re-renderizar componentes que no cambian y no pongas estado global innecesario.

## Caso 5: hidratación pesada

Un framework que hidrata toda la página al cargar bloquea el hilo justo cuando el usuario empieza a interactuar.

- Hidrata **solo lo interactivo** y de forma diferida (la idea de las islas de [Astro](/blog/astro-guia-completa-2025)).
- En [Nuxt](/blog/nuxt4-novedades-guia), usa componentes diferidos para lo que no es crítico.

## Caso 6: layout thrashing

Leer y escribir propiedades de layout alternativamente (`offsetHeight`, luego cambiar estilos, luego otra vez leer) fuerza recálculos repetidos. **Agrupa lecturas primero y escrituras después.**

## Checklist de INP

- [ ] Medido con datos de campo y atribución.
- [ ] Manejadores de eventos ligeros; trabajo pesado cedido o movido a un worker.
- [ ] Sin tareas largas innecesarias.
- [ ] Scripts de terceros auditados y diferidos.
- [ ] DOM contenido; `content-visibility` en secciones largas.
- [ ] Hidratación mínima.

## Conclusión

Mejorar el INP es, sobre todo, **dejar respirar al hilo principal**: hacer lo mínimo para dar respuesta visual, ceder el control con frecuencia y quitar lo que sobra. Mídelo con usuarios reales, ataca la peor interacción primero y vuelve a medir.

Si tu web falla en Core Web Vitals y quieres una auditoría de rendimiento con plan de acción, [escríbeme](/#contacto).

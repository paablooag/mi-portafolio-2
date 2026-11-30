---
title: "Accesibilidad web y European Accessibility Act: qué debe cumplir tu web"
description: "Qué es el European Accessibility Act, a quién afecta, qué exige a webs y tiendas online (WCAG 2.1 AA) y una checklist práctica para adaptar tu sitio."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["Accesibilidad", "WCAG", "Legal", "Frontend", "SEO"]
draft: false
---

La accesibilidad web ha dejado de ser "algo bueno que hacer" para convertirse, en muchos casos, en **una obligación legal**. La **European Accessibility Act (EAA)**, la Directiva (UE) 2019/882, es aplicable desde el **28 de junio de 2025** a determinados productos y servicios, y afecta directamente a muchas webs y tiendas online. Este artículo resume qué debes saber y qué hacer. Aviso: es una guía técnica general, **no asesoramiento jurídico**; consulta con un profesional cómo te afecta en tu caso y país.

## A quién afecta (a grandes rasgos)

La directiva se centra en productos y servicios de uso común. Entre los servicios incluidos están, entre otros:

- **Comercio electrónico** (tiendas online).
- **Servicios bancarios** a consumidores.
- **Servicios de comunicaciones electrónicas** y acceso a medios audiovisuales.
- **Libros electrónicos** y sus plataformas.
- **Servicios de transporte de pasajeros** (webs y apps de reserva y billetes).

Existen **excepciones**, por ejemplo para **microempresas** que prestan servicios (con requisitos concretos). Los detalles y las sanciones **dependen de la transposición nacional** (en España, a través de su normativa de desarrollo), así que verifica cómo aplica a tu actividad.

## Qué nivel técnico se espera

La referencia técnica habitual es la norma europea **EN 301 549**, que incorpora las pautas **WCAG 2.1 nivel AA**. Es decir, **WCAG 2.1 AA** es el listón práctico al que apuntar.

WCAG se organiza en cuatro principios, conocidos como **POUR**:

| Principio | Significa | Ejemplo |
|---|---|---|
| **Perceptible** | Se puede percibir | Texto alternativo, contraste suficiente |
| **Operable** | Se puede usar | Navegación por teclado, tiempo suficiente |
| **Comprensible** | Se entiende | Etiquetas claras, errores explicados |
| **Robusto** | Compatible con tecnologías de apoyo | HTML válido y semántico |

## Checklist práctica para tu web

### Estructura y semántica

- [ ] Un único `<h1>` y jerarquía de encabezados lógica (`h2`, `h3`…).
- [ ] Usa los elementos HTML correctos: `<button>` para acciones, `<a>` para navegar, `<nav>`, `<main>`, `<header>`, `<footer>`.
- [ ] Idioma declarado: `<html lang="es">` (y `lang` en los fragmentos en otro idioma).
- [ ] Un enlace para **saltar al contenido** principal.

### Imágenes y contenido no textual

- [ ] `alt` descriptivo en imágenes informativas; `alt=""` en las decorativas.
- [ ] Vídeo con **subtítulos**; audio con transcripción.

### Color y legibilidad

- [ ] Contraste de texto mínimo **4,5:1** (3:1 para texto grande).
- [ ] No transmitir información **solo con color**.
- [ ] El texto se puede ampliar al 200 % sin perder contenido ni funcionalidad.

### Teclado y foco

- [ ] Todo es operable **solo con teclado**, en orden lógico.
- [ ] **Foco visible** siempre (no quites `outline` sin sustituirlo).
- [ ] Sin trampas de teclado (modales que no se pueden cerrar).

### Formularios

- [ ] Cada campo con `<label>` asociado (`for`/`id`).
- [ ] Errores **descritos en texto** y asociados al campo (`aria-describedby`).
- [ ] Indicar claramente los campos obligatorios.

### Dinámico y ARIA

- [ ] Los cambios importantes se anuncian (`aria-live`) con criterio.
- [ ] Usa ARIA solo cuando HTML nativo no basta: **"ninguna ARIA es mejor que mala ARIA"**.
- [ ] Respeta `prefers-reduced-motion` para animaciones ([View Transitions](/blog/view-transitions-api)).

## Ejemplo: un botón accesible

```html
<!-- Mal: un div no es operable con teclado ni lo anuncia el lector de pantalla -->
<div class="boton" onclick="enviar()">Enviar</div>

<!-- Bien: semántica nativa, teclado y rol incluidos -->
<button type="button" class="boton" onclick="enviar()">Enviar</button>
```

Y un campo de formulario con error asociado:

```html
<label for="email">Correo electrónico *</label>
<input id="email" type="email" required aria-describedby="email-error" aria-invalid="true">
<p id="email-error">Introduce un correo válido, por ejemplo nombre@dominio.com.</p>
```

## Cómo auditar

1. **Herramientas automáticas**: Lighthouse, axe DevTools, WAVE. Detectan una parte de los problemas, **no todos**.
2. **Prueba manual con teclado**: navega solo con `Tab`, `Shift+Tab`, `Enter` y `Esc`.
3. **Lector de pantalla**: NVDA (Windows), VoiceOver (macOS/iOS), TalkBack (Android).
4. **Zoom y alto contraste**: amplía al 200 % y revisa.
5. **Incluye a personas usuarias reales** cuando sea posible.

## Declaración de accesibilidad

Muchas normativas esperan que publiques una **declaración de accesibilidad** (estado de cumplimiento, limitaciones conocidas y vía de contacto para reportar problemas). Revisa qué se exige en tu caso.

## Accesibilidad y SEO van de la mano

No es casualidad que mucho de lo anterior mejore también el posicionamiento: HTML semántico, textos alternativos, encabezados claros, rendimiento. Es el mismo trabajo que describo en [SEO técnico](/blog/seo-tecnico-guia) y [SEO on-page](/blog/seo-on-page-checklist). Y mejora la experiencia para **todas** las personas.

## Por dónde empezar

1. Audita las **plantillas principales** (home, ficha de producto, carrito, formularios).
2. Arregla lo que bloquea (teclado, formularios, contraste).
3. Integra accesibilidad en el **diseño y el desarrollo** (componentes accesibles desde el sistema de diseño) en lugar de parchear al final.
4. Añade comprobaciones automáticas al CI.

## Conclusión

La accesibilidad es a la vez una obligación creciente, una mejora real para muchas personas y una ventaja de calidad. Apunta a **WCAG 2.1 AA**, empieza por lo que más impacto tiene y construye con componentes accesibles desde el principio.

Si necesitas adaptar tu web o tienda online, [hablemos](/#contacto).

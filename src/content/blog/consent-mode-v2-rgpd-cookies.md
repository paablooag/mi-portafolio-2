---
title: "Google Consent Mode v2 y cookies (RGPD): qué es y cómo implementarlo bien"
description: "Qué es Consent Mode v2, por qué importa si usas Google Analytics o Ads en el EEE, cómo configurarlo con gtag y una CMP, y errores comunes que debes evitar."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["Marketing Digital", "RGPD", "Cookies", "Google Analytics", "Legal"]
draft: false
---

Si tu web usa Google Analytics, Google Ads o etiquetas de remarketing y recibes visitas del Espacio Económico Europeo, has oído hablar del **Consent Mode v2**. Es el mecanismo con el que tu web **comunica a Google qué ha consentido el usuario**, de modo que las etiquetas se comporten en consecuencia. Aviso: este artículo es una guía técnica general y **no asesoramiento jurídico**; las obligaciones concretas dependen de tu caso y de la normativa aplicable (RGPD, normativa nacional de cookies).

## Qué problema resuelve

El RGPD y las normas de cookies exigen, en general, **consentimiento previo** para cookies y almacenamiento no esenciales (analítica, publicidad). Pero las empresas también necesitan medir. Consent Mode permite:

1. **Respetar la decisión del usuario**: si rechaza, las etiquetas no usan almacenamiento ni identificadores.
2. **Seguir midiendo de forma agregada** con señales limitadas, apoyándose en modelado, en lugar de perder todos los datos.

## Los parámetros de consentimiento

Consent Mode v2 trabaja con cuatro señales:

| Parámetro | Controla |
|---|---|
| `analytics_storage` | Almacenamiento para analítica (p. ej., cookies de Google Analytics) |
| `ad_storage` | Almacenamiento para publicidad |
| `ad_user_data` | Envío de datos del usuario a Google con fines publicitarios (*nuevo en v2*) |
| `ad_personalization` | Publicidad personalizada / remarketing (*nuevo en v2*) |

Cada uno puede estar en `granted` (concedido) o `denied` (denegado). Las dos señales nuevas (`ad_user_data` y `ad_personalization`) son las que Google exige para el uso publicitario con usuarios del EEE.

## Los dos modos de implementación

- **Básico**: las etiquetas de Google **no se cargan** hasta que el usuario consiente. Más conservador; menos datos.
- **Avanzado**: las etiquetas se cargan desde el principio pero, con el consentimiento denegado, envían solo **pings sin cookies**; Google puede usarlos para modelado. Más datos, pero debes valorar con tu asesor legal si encaja con tu política de privacidad.

## Implementación con gtag.js

El orden es **crítico**: primero declaras el consentimiento por defecto, **antes** de cargar las etiquetas, y luego lo actualizas cuando el usuario decide.

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }

  // 1) Valor por defecto: todo denegado hasta que el usuario decida
  gtag('consent', 'default', {
    ad_storage: 'denied',
    analytics_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500   // espera la CMP hasta 500 ms
  });
</script>

<!-- 2) DESPUÉS, carga gtag.js / Google Tag Manager -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
```

Cuando el usuario acepta (por ejemplo, desde tu banner):

```javascript
function aceptarTodo() {
  gtag('consent', 'update', {
    ad_storage: 'granted',
    analytics_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted'
  });
  // guarda la decisión para no volver a preguntar
  localStorage.setItem('consentimiento', 'todo');
}

function aceptarSoloAnalitica() {
  gtag('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
}
```

En visitas posteriores, aplica el `update` guardado **inmediatamente**, antes de que se disparen las etiquetas.

## Necesitas un banner (CMP) correcto

Consent Mode es la parte técnica; el **banner de cookies** es lo que obtiene un consentimiento válido. Requisitos habituales de un consentimiento válido:

- **Informado** y específico por finalidad.
- **Libre**: rechazar tan fácil como aceptar (un botón "Rechazar" visible al mismo nivel).
- **Previo**: no se activan cookies no esenciales antes de consentir.
- **Revocable**: el usuario puede cambiar su decisión en cualquier momento.

Para publicidad personalizada con Google en el EEE, normalmente se exige usar una **plataforma de gestión del consentimiento (CMP) certificada**. Consulta los requisitos vigentes de Google.

## Errores comunes

1. **Cargar las etiquetas antes del `default`**: el consentimiento se evalúa tarde y se envían datos sin permiso.
2. **Marcar todo `granted` por defecto** "para no perder datos".
3. **Banners con "patrones oscuros"**: botón de rechazar escondido o más pequeño.
4. **No guardar la decisión** y volver a preguntar en cada página (mala UX).
5. **No probar**: revisa en las herramientas de desarrollador que, con consentimiento denegado, no se establecen cookies de analítica/publicidad.

## Cómo probar que funciona

1. Abre la web en **ventana de incógnito**, rechaza y comprueba en DevTools → Application → Cookies que no hay cookies de analítica/publicidad.
2. Acepta y comprueba que aparecen y que los eventos llegan a Analytics (informe en tiempo real).
3. Usa el modo de depuración de **Tag Assistant** para ver el estado de consentimiento por etiqueta.

## Impacto en rendimiento

Los scripts de analítica y publicidad son de los mayores consumidores del hilo principal. Cargarlos **solo cuando hay consentimiento** (modo básico) también ayuda a [Core Web Vitals](/blog/core-web-vitals-2025) y al [INP](/blog/reducir-inp-casos-practicos).

## Conclusión

Consent Mode v2 no sustituye al cumplimiento del RGPD: es la **pieza técnica** que hace que tus etiquetas respeten lo que el usuario ha decidido. Declara el estado por defecto antes de cargar nada, usa un banner honesto y verifica con pruebas reales.

Si necesitas implementar analítica, banner de cookies y Consent Mode correctamente en tu web, [escríbeme](/#contacto).

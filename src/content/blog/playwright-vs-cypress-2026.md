---
title: "Playwright vs Cypress en 2026: cuál elegir para testing end-to-end"
description: "Comparativa práctica entre Playwright y Cypress: navegadores, velocidad, depuración, lenguajes, integración en CI y ejemplos de código para decidir con criterio."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["Testing", "Playwright", "Cypress", "E2E", "Frontend"]
draft: false
---

Los tests end-to-end (E2E) son los que más se acercan a lo que hace una persona real: abrir la web, hacer clic, rellenar un formulario y comprobar el resultado. Para escribirlos, dos herramientas dominan el ecosistema JavaScript: **Playwright** y **Cypress**. Las dos son buenas; la elección depende de tu contexto. Esta guía te ayuda a decidir sin fanatismos.

## En una frase cada una

- **Playwright** (Microsoft): automatiza navegadores desde **fuera**, con soporte nativo para varios motores y lenguajes.
- **Cypress**: ejecuta los tests **dentro del navegador**, con una experiencia de desarrollo muy visual.

## Comparativa directa

| Aspecto | Playwright | Cypress |
|---|---|---|
| **Navegadores** | Chromium, Firefox y WebKit (motor de Safari) | Chromium, Firefox y WebKit (este último con soporte experimental) |
| **Lenguajes** | JavaScript/TypeScript, Python, Java, .NET | JavaScript/TypeScript |
| **Varias pestañas / orígenes** | Soporte natural | Más limitado por su arquitectura |
| **Paralelización** | Integrada y sencilla | Posible; la orquestación avanzada suele apoyarse en su servicio de pago |
| **Esperas** | Auto-espera inteligente integrada | Reintentos automáticos en comandos y aserciones |
| **Depuración** | Trace Viewer, vídeo, capturas, modo UI | Runner interactivo con "viaje en el tiempo" |
| **Tests de componentes** | Disponible (experimental según versión) | Muy maduro |
| **Curva de aprendizaje** | Media | Baja, muy amigable |

Compruébalo en la documentación actual de cada herramienta: ambas evolucionan rápido y algunos puntos cambian entre versiones.

## El mismo test en ambas

**Playwright**:

```typescript
import { test, expect } from '@playwright/test';

test('el formulario de llamada confirma el envío', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Nombre completo').fill('Ana Pérez');
  await page.getByLabel('Teléfono').fill('600000000');
  await page.getByLabel('Email').fill('ana@empresa.com');
  await page.getByRole('button', { name: 'Quiero que me llamen' }).click();

  await expect(page.getByRole('status')).toContainText('Recibido');
});
```

**Cypress**:

```javascript
describe('formulario de llamada', () => {
  it('confirma el envío', () => {
    cy.visit('/');
    cy.findByLabelText('Nombre completo').type('Ana Pérez');   // con @testing-library/cypress
    cy.get('#cf-phone').type('600000000');
    cy.get('#cf-email').type('ana@empresa.com');
    cy.contains('button', 'Quiero que me llamen').click();

    cy.get('[role=status]').should('contain', 'Recibido');
  });
});
```

Nota: en ambos casos prefiere **selectores semánticos** (por rol y etiqueta) a clases CSS frágiles; además favorece la accesibilidad ([accesibilidad web](/blog/accesibilidad-web-european-accessibility-act)).

## Cuándo elegir Playwright

- Necesitas probar en **WebKit/Safari** de forma fiable.
- Tu flujo implica **varias pestañas, ventanas o dominios**.
- Quieres **paralelizar** mucho en CI sin depender de un servicio de pago.
- Tu equipo usa **Python, Java o .NET** además de JavaScript.
- Valoras el **Trace Viewer** para depurar fallos en CI.

## Cuándo elegir Cypress

- Tu equipo es **solo JavaScript/TypeScript** y quiere la **mejor experiencia interactiva** al escribir tests.
- Quieres **tests de componentes** muy integrados con tu framework.
- Ya tienes una suite grande en Cypress que funciona: **migrar por moda rara vez compensa**.

## Cómo evitar tests frágiles (sirve para ambas)

1. **Selectores por rol/etiqueta/texto**, no por clase ni estructura.
2. **Nada de esperas fijas** (`sleep`): usa las esperas automáticas.
3. **Datos de prueba controlados**: cada test crea su estado, sin depender de otros.
4. **Simula (mock) servicios externos** inestables, pero deja al menos algún test real de integración.
5. **Pocos tests E2E, bien elegidos**: cubre los **flujos críticos** (registro, compra, contacto). El resto, en tests unitarios y de integración, más rápidos ([IA para generar tests](/blog/ia-para-generar-tests)).

## Integración en CI

Ejemplo mínimo con GitHub Actions y Playwright:

```yaml
name: e2e
on: [pull_request]
jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/
```

Sube siempre el informe y las trazas cuando falle: te ahorran horas de depuración.

## ¿Y los tests generados con IA?

Los asistentes pueden generar buenos esqueletos de tests E2E, pero **debes revisarlos**: que prueben el comportamiento correcto, que fallen cuando deben y que no dependan de datos frágiles. Es el mismo criterio que en [vibe coding](/blog/vibe-coding-buenas-practicas) y en [desarrollo guiado por especificaciones](/blog/spec-driven-development-ia): los criterios de aceptación se convierten directamente en tests.

## Mi recomendación

- **Proyecto nuevo, sin preferencia previa**: Playwright, por su cobertura de navegadores, paralelización y depuración.
- **Equipo con Cypress funcionando**: quédate, y mejora la calidad de tus tests antes que cambiar de herramienta.
- En ambos casos, **menos tests, mejor elegidos y estables**.

## Conclusión

No hay una herramienta "ganadora" universal: Playwright destaca en alcance y paralelización, Cypress en experiencia de desarrollo. Lo que de verdad marca la diferencia es **qué pruebas escribes y cómo de estables son**.

Si quieres montar una estrategia de testing y CI para tu proyecto, [hablemos](/#contacto).

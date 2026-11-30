---
title: "Contratar a un ingeniero de IA: freelance vs agencia vs equipo propio"
description: "Cómo decidir entre contratar un ingeniero de IA freelance, una agencia o incorporar talento in-house: criterios, preguntas clave, señales de alerta y cómo empezar con un piloto."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["IA aplicada", "Contratación", "Negocio", "Freelance", "Estrategia"]
draft: false
---

Tu empresa quiere incorporar IA y alguien tiene que construirla. La decisión de **a quién encargárselo** (un freelance, una agencia o un equipo propio) condiciona el coste, la velocidad y, sobre todo, si el proyecto llega a producción. No hay una respuesta universal, pero sí criterios claros. Aviso de transparencia: soy ingeniero de IA y trabajo tanto en empresa como en proyectos propios, así que declaro mi sesgo; intento que los criterios sean útiles también si decides **no** contratarme.

## Los tres modelos

| | Freelance | Agencia / consultora | Equipo propio (in-house) |
|---|---|---|---|
| **Velocidad de arranque** | Rápida | Media | Lenta (selección y onboarding) |
| **Coste a corto plazo** | Moderado, flexible | Más alto | Alto y fijo |
| **Coste a largo plazo** | Depende del uso | Alto si es continuo | Eficiente si el trabajo es constante |
| **Cobertura de perfiles** | Uno o pocos | Equipo completo (diseño, datos, QA…) | Los que contrates |
| **Conocimiento que se queda** | Solo si se documenta | Solo si se transfiere | **Se queda en la empresa** |
| **Riesgo de dependencia** | Medio | Medio-alto | Bajo |
| **Ideal para** | Pilotos, MVP, refuerzos | Proyectos grandes con varias disciplinas | Producto de IA central en tu negocio |

## Cuándo encaja cada uno

### Freelance

- Tienes un **problema concreto y acotado** (automatizar un proceso, un asistente sobre tu documentación, una integración).
- Quieres **validar** una idea antes de comprometer un equipo.
- Necesitas un **perfil senior puntual** para diseñar la arquitectura o desbloquear a tu equipo.

### Agencia

- El proyecto requiere **muchas disciplinas a la vez** (diseño, datos, desarrollo, cumplimiento, soporte).
- Quieres **un único responsable contractual** y capacidad de escalar rápido.

### Equipo propio

- La IA es **parte central del producto** y evolucionará durante años.
- Manejas **datos muy sensibles** y quieres el control total.
- Tienes **trabajo suficiente y continuo** para justificar el salario.

Muchas empresas combinan: **freelance para el piloto** → si funciona, **contratan o forman** a alguien interno con la ayuda de quien lo construyó.

## Antes de contratar: define el problema

La mayor causa de fracaso no es técnica, es un objetivo difuso. Antes de hablar con nadie, responde por escrito:

1. ¿Qué proceso o decisión quieres mejorar y **cómo lo mides hoy**?
2. ¿Qué mejora concreta justificaría la inversión? (tiempo ahorrado, errores evitados, ventas)
3. ¿Qué **datos** tienes y quién puede acceder a ellos?
4. ¿Qué restricciones hay (**privacidad**, normativa, sectores regulados)?
5. ¿Quién en tu equipo será el **responsable** del proyecto?

## Preguntas que debes hacer a cualquier candidato

1. **¿Qué has llevado a producción?** (no solo demos). ¿Qué falló y cómo lo resolviste?
2. **¿Cómo vas a medir que funciona?** Debe hablarte de [evaluación](/blog/evals-llm-produccion), no de "se verá bien".
3. **¿Cómo gestionas los costes?** ([caching](/blog/prompt-caching-ahorrar-costes), modelos adecuados, [cuánto cuesta implementar IA](/blog/cuanto-cuesta-ia-empresa))
4. **¿Cómo tratas la privacidad y la seguridad?** ([seguridad en LLMs](/blog/seguridad-llm-prompt-injection), modelos locales si procede)
5. **¿Qué pasa cuando termines?** Documentación, traspaso de conocimiento y propiedad del código.
6. **¿Cuándo me dirías que NO necesito IA?** Una buena respuesta es señal de honestidad.

## Señales de alerta

- Promete resultados **garantizados** o cifras de mejora sin conocer tus datos.
- Habla solo de **modelos y herramientas de moda**, no de tu problema de negocio.
- **No pregunta** por tus datos, tus usuarios o cómo medirás el éxito.
- Propone un **agente autónomo** para algo que sería un flujo sencillo ([cuándo NO usar un agente](/blog/agentes-de-ia-guia-practica)).
- No habla de **evaluación, errores ni límites** del sistema.
- Te deja **dependiente**: sin documentación, sin acceso a repositorios ni infraestructura.

## Cómo empezar con un piloto (recomendado)

Un piloto bien diseñado reduce el riesgo y genera evidencia:

1. **Alcance pequeño**: un proceso, unas semanas.
2. **Métrica definida de antemano**: qué significa "ha funcionado".
3. **Datos reales** y un conjunto de pruebas con casos tuyos.
4. **Revisión humana** de los resultados al principio.
5. **Entregables claros**: código, documentación y un informe con lo medido.
6. **Decisión posterior**: escalar, ajustar o parar. Parar a tiempo también es un buen resultado.

## Qué debería incluir un buen encargo

- Alcance y **criterios de aceptación** medibles.
- **Propiedad** del código y de los datos.
- **Confidencialidad** y tratamiento de datos personales (RGPD).
- Documentación y **traspaso**.
- Plan de **mantenimiento** y quién monitoriza el sistema después.

## Perfiles: no todos los "ingenieros de IA" son iguales

Distingue entre quien **integra modelos en producto** (ingeniero de software con IA), quien **entrena modelos** (ML engineer), quien **analiza datos** (data scientist) y quien construye **aplicaciones web** completas. Lo expliqué con detalle en [qué hace un AI Software Engineer](/blog/que-hace-un-ai-software-engineer) y en la [checklist para contratar un full-stack con IA](/blog/checklist-contratar-desarrollador-fullstack-ia). Para muchas empresas, lo que necesitan es lo primero.

## Conclusión

Elige **freelance** para validar rápido y con foco, **agencia** cuando el alcance exige muchas disciplinas, y **equipo propio** cuando la IA es el corazón de tu producto. Sea cual sea, define antes el problema, exige medición y asegúrate de que el conocimiento **se queda contigo**.

Trabajo como AI Software Engineer integrando LLMs en sistemas reales (automatización con modelos locales, backend con FastAPI, frontend con Astro y Nuxt). Si quieres comentar tu caso, sin compromiso, [pídeme una llamada](/#contacto).

---
title: "Vibe coding: cuándo funciona, cuándo no y cómo hacerlo sin deuda técnica"
description: "Qué es el vibe coding, para qué sirve de verdad, sus riesgos (seguridad, mantenimiento) y un método de trabajo con IA para llegar a producción con calidad."
pubDate: 2026-11-30
author: "Pablo Alcalde García"
tags: ["IA aplicada", "Vibe Coding", "Productividad", "Calidad", "Programación"]
draft: false
---

"Vibe coding" es describir lo que quieres en lenguaje natural, dejar que una IA escriba el código y ejecutar el resultado **sin leerlo con detalle**, corrigiendo a base de pedirle cambios. El término lo popularizó Andrej Karpathy a principios de 2025 y desde entonces se ha convertido en una forma habitual de prototipar. La pregunta útil no es si es bueno o malo, sino **dónde sirve y dónde es una trampa**.

## Dónde funciona muy bien

- **Prototipos y demos** que vas a tirar o rehacer.
- **Herramientas internas pequeñas** (un script, un panel, un conversor) con pocos usuarios y bajo riesgo.
- **Explorar una idea** para decidir si merece la pena construirla bien.
- **Aprender** una librería viendo cómo se usa en un ejemplo funcional.

En todos estos casos el coste de un error es bajo, y la velocidad compensa.

## Dónde se vuelve peligroso

- **Seguridad**: autenticación, pagos, datos personales, permisos. Un fallo sutil no se nota hasta que alguien lo explota.
- **Código que va a mantenerse años**: si nadie entiende el código, nadie puede corregirlo con seguridad.
- **Sistemas con requisitos legales** (RGPD, accesibilidad, facturación).
- **Rendimiento y escalabilidad**: lo que funciona con 10 usuarios no siempre funciona con 10.000.

## Los fallos típicos del código generado sin revisar

1. **Dependencias innecesarias o inexistentes.** El modelo puede inventar un paquete o usar uno abandonado.
2. **Secretos en el código** o en el repositorio.
3. **Validación ausente**: confía en que los datos de entrada son correctos.
4. **Manejo de errores superficial**: el camino feliz funciona, el resto no.
5. **Duplicación**: soluciona cada petición añadiendo código nuevo en lugar de reutilizar.
6. **Tests que no prueban nada** (lo vemos en [IA para generar tests](/blog/ia-para-generar-tests)).

## Un método para pasar de "vibe" a producción

### 1. Define antes de generar

Escribe en un párrafo qué debe hacer, qué no, y qué restricciones tiene (stack, convenciones, seguridad). Es la idea de [desarrollo guiado por especificaciones](/blog/spec-driven-development-ia).

### 2. Trabaja en pasos pequeños

Pide una cosa, comprueba que funciona, haz commit. Los cambios gigantes son imposibles de revisar y de revertir.

### 3. Lee el diff, no solo el resultado

Aunque no leas todo el código, **lee siempre qué ha cambiado**. Si hay ficheros que no esperabas, algo va mal.

### 4. Ejecuta los tests y añade los tuyos

Pide tests, pero revisa que **fallen cuando deben fallar**. Un test que siempre pasa es ruido.

### 5. Revisa lo crítico a mano

Autenticación, permisos, acceso a datos, pagos y cualquier cosa que toque dinero o datos personales: lectura humana obligatoria, idealmente por alguien con experiencia en seguridad. Lee también [seguridad en aplicaciones con LLMs](/blog/seguridad-llm-prompt-injection).

### 6. Automatiza las comprobaciones

Linter, tipado estricto, escaneo de dependencias y de secretos en CI. Lo que no revisa una persona debe revisarlo una máquina.

### 7. Deja contexto para la próxima vez

Un archivo de instrucciones del proyecto (convenciones, comandos, "no hacer") mejora mucho los resultados. Lo explico en [documentar proyectos con IA](/blog/documentar-proyectos-con-ia).

## Una regla práctica

> **El nivel de revisión debe ser proporcional al daño que puede causar un fallo.**

Un conversor interno de formatos: revisión mínima. Un formulario de pago: revisión exhaustiva.

## Cómo explicarlo en una entrevista o a un cliente

Si usas IA para programar (y casi todos lo hacemos), lo que genera confianza no es negarlo, sino **demostrar el proceso**: especificación, pasos pequeños, revisión, tests y despliegue controlado. Es justo lo que distingue a un ingeniero de alguien que solo pega resultados. Más en [integrar IA en tu flujo de trabajo](/blog/ia-en-flujo-de-trabajo-dev).

## Conclusión

El vibe coding es excelente para explorar y construir cosas pequeñas rápido. Para lo que importa, necesita ingeniería alrededor: especificación, revisión, pruebas y seguridad. La IA acelera la escritura; la responsabilidad sigue siendo tuya.

Si tienes un prototipo hecho con IA y quieres llevarlo a producción con garantías, [hablemos](/#contacto).

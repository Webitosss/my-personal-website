---
title: "Uno o dos segundos: persiguiendo popups repetidos en Next.js"
description: "Un login en producción se sentía lento porque el mismo modal se abría varias veces. La solución no fue una consulta más rápida, sino darle un solo dueño al estado."
date: 2026-11-20
lang: es
translationKey: popup-login
tags: ["nextjs", "debugging"]
draft: false
---

En SolemtI trabajé en dos aplicaciones Next.js que ya estaban en producción. En una de
ellas, el inicio de sesión se sentía lento. La solución que importó no fue una petición
más rápida ni un bundle más pequeño: era lógica de control de popups ejecutándose dos
veces. Al quitar la repetición, el login bajó entre uno y dos segundos.

## El instinto es culpar a la red

Cuando una pantalla se siente lenta, la primera sospecha siempre es la petición. En vez
de eso, medí el flujo paso a paso: enviar, pedir, renderizar, siguiente pantalla. La
petición regresaba en tiempo normal. La espera estaba en la interfaz. El mismo modal se
abría más de una vez y cada apertura hacía su propio trabajo de preparación antes de
dejar avanzar al usuario.

## El estado tenía demasiados dueños

Los popups se controlaban desde más de un lugar: un efecto dentro del componente y un
manejador de respuesta. Cada uno tenía su propia guarda, y ninguna sabía de la otra. Ese
es el bug en una frase: dos dueños para un mismo estado.

La corrección fue darle al flujo un solo dueño. Un valor registra si un popup ya fue
reclamado en este intento. Los componentes lo leen; los manejadores solo lo escriben.
Ningún efecto abre el diálogo "por si acaso" y ningún manejador lo vuelve a abrir porque
no vio el primero.

## El resultado

- una sola fuente de verdad en lugar de dos guardas
- sin ciclos repetidos de abrir y cerrar durante el login
- entre uno y dos segundos menos de espera, medidos sobre el mismo flujo

## Qué me llevé

Lo caro no era un render aislado. Era hacer el mismo trabajo dos veces y obligar al
usuario a esperar ambos. En React, "¿cuántos dueños tiene este estado?" suele ser una
mejor primera pregunta que "¿cómo hago esto más rápido?".

---
title: "Diseñar el esquema detrás de un traductor mayo-yoreme"
description: "Un corpus bilingüe necesita más que dos columnas. Notas sobre variantes, ortografía y cómo mantener un diccionario útil para docentes."
date: 2026-11-10
lang: es
translationKey: mayo-yoreme-schema
tags: ["php", "bases de datos"]
draft: false
---

El traductor mayo-yoreme es un proyecto de servicio social de la Universidad Autónoma de
Sinaloa: cinco estudiantes, asesores académicos y un sitio público que ha superado las
183,000 visitas. Mi parte fue el diseño de la base de datos y el backend en PHP. Esto es
lo que el esquema tuvo que aguantar.

## Dos columnas no son un corpus

El modelo ingenuo es una tabla con dos columnas: español a la izquierda, mayo-yoreme a
la derecha. Se rompe de inmediato. Una frase puede tener más de una forma válida, la
ortografía varía entre hablantes, y una entrada de diccionario no es lo mismo que una
oración usada en clase.

## Entradas y formas

Separé el concepto del texto. Una entrada representa un significado o una palabra
principal. Cada entrada tiene una o más formas, y cada forma pertenece a un idioma. Eso
permite variantes sin duplicar el concepto, y le da al equipo lingüístico un solo lugar
donde corregir ortografía sin tocar el resto del registro.

## Buscar sin romper la ortografía

La búsqueda normaliza lo que escribe el usuario (mayúsculas, acentos, variantes
comunes), pero la vista conserva el original. Si normalizas el texto guardado, pierdes la
forma que la comunidad realmente usa. Si nunca normalizas, nadie encuentra nada. Dos
representaciones, una llave de búsqueda.

## El contenido no es la aplicación

El alfabeto, el diccionario y el material didáctico leen del mismo corpus. Mantener el
contenido separado de la aplicación en PHP permitió que el sitio creciera con una
sección nueva sin migración, y que el equipo académico revisara texto sin un despliegue.

## Qué haría después

Una cola de revisión con diferencias y una API pública pequeña para que otros proyectos
reutilicen el corpus. La lengua pertenece a quienes la hablan; el software debería hacer
más fácil compartirla, no más difícil.

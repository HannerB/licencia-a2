# Encargo: simulador, fase 2 (28/11/2026)

Lo que pidió Hanner después de probarlo en línea: **"En móvil sí es perfecto. Esto no es tan enfocado a web."** Y quiere **ejercicios de ordenar** para aprenderse las prelaciones.

## 1. Diseño de escritorio de verdad

El celular **no se toca**: todo lo que está por debajo de unos 900 px queda igual. Desde unos **1024 px** la página deja de ser "el celular más ancho" y pasa a ser una app de escritorio.

Antes de diseñar, carga una skill de diseño de interfaces (`impeccable:impeccable` o `frontend-design:frontend-design`) y úsala con criterio.

| Pantalla | Escritorio |
| --- | --- |
| Estructura | Barra lateral izquierda fija (unos 240 px) con la marca y la navegación: Inicio, Simulacro, Práctica, Conocimiento, Progreso. Usuario y "Cerrar sesión" abajo. El contenido va a la derecha. |
| Inicio | Panel con tarjetas: un botón grande para empezar el simulacro, avance por núcleo (barras), "Para repasar" (falladas), resultado del último simulacro y accesos rápidos a las fichas destacadas. |
| Práctica | Elegir tema en una **cuadrícula de tarjetas** (núcleos y fichas), no en una lista desplegable. Al practicar: pregunta y opciones a la izquierda (unos 680 px como máximo); después de responder, el **fundamento en un panel a la derecha** que no se mueve al desplazar, con "Estudiar este tema". |
| Simulacro | Pregunta al centro. **Columna derecha** con el cronómetro, una **cuadrícula 1–40** para saltar a cualquier pregunta (respondida, sin responder, marcada), "Marcar para revisar", anterior/siguiente y "Entregar". Resultado: tabla por núcleo y repaso con filtros (todas, falladas, marcadas). |
| Conocimiento | Índice por núcleo a la izquierda; lectura en una columna de unos 70–75 caracteres por línea; tablas e imágenes al ancho de la columna; "Practicar este tema" siempre a la vista. |
| Progreso | Tabla o mapa por núcleo y por ficha con el porcentaje de aciertos; filtros. |
| Detalles | Estados al pasar el mouse, foco visible, letra un poco más grande (16–17 px de base), atajos (A/B/C o 1/2/3; 1–4 en actitudes; Enter para seguir; ← → en el simulacro), y una ayuda de atajos (tecla "?"). |

Pruébalo en 1280×800 y en 1920×1080. Para ver tu servidor local (`http://localhost:…`) en un navegador de tamaño escritorio puedes usar la extensión de Chrome (carga primero la skill `anthropic-skills:chrome-browser`). Comprueba también que el celular sigue idéntico.

## 2. Ejercicios de ordenar (`tipo: "orden"`)

El formato está en `coordinacion/formato.md`, sección "Ejercicios de ordenar". `licencia-cd` los escribe en `banco/orden.json` y `licencia-c7` los aprueba en `revision/banco-orden.json`.

- **Armado (`build.mjs`):** que incluya `banco/orden.json` con la misma regla de aprobación (veredicto `aprobada` para su versión).
- **Dónde aparecen:** en Práctica, junto con las preguntas del tema y como grupo propio "Ejercicios de ordenar", y desde las fichas. **Nunca en el simulacro.**
- **Cómo se ordena:**
  - En celular: tocar los elementos en orden, y se van llenando los puestos 1, 2, 3…; tocar un puesto lo devuelve. También puedes usar botones ▲▼.
  - En escritorio: además arrastrar y soltar, y teclado (seleccionar y flechas).
  - Los extremos muestran las etiquetas del `criterio` ("Se obedece primero" / "Se obedece de último").
  - Los elementos salen mezclados, nunca ya ordenados.
- **Comprobar:** cada puesto se marca como correcto o incorrecto, se muestra el orden correcto y el fundamento, que explica por qué va cada uno en su puesto. Cuenta en el progreso como acertado solo si el orden es exacto. Debe poder repetirse.

## Cómo entregar

- Solo tocas `app/`.
- Pruébalo en local con el servidor (`node app/build.mjs` y luego `PORT=… DATA_DIR=./data-local INVITE_CODE=prueba node app/server/server.mjs`).
- **No hagas commit ni push:** cuando esté, avisa a coordinación (`licencia-a0`), que hace el commit y publica con `deploy/publicar.sh`. Así solo una sesión toca git.
- Mientras no existan ejercicios de ordenar aprobados, prueba con un `orden.json` de ejemplo dentro de `app/ejemplo/`.

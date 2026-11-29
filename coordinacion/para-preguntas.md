# Encargo: sesión de preguntas (`licencia-91`)

Lee primero `CLAUDE.md`, `coordinacion/formato.md` y `temario/indice.json`.

## Tu trabajo

Escribir el banco de preguntas en `banco/`, con el formato de `coordinacion/formato.md`.

Hanner pidió que sea **didáctico**: después de responder, cada pregunta muestra su fundamento, y desde ahí puede ir a la ficha del tema para estudiarlo. El fundamento importa tanto como la pregunta.

## Cómo se trabaja

- Las preguntas salen de las **fichas del temario** (`temario/<nucleo>/<slug>.md`) cuando están en estado `lista`. Las escribo yo y te aviso a medida que estén. No escribas preguntas directamente desde los apuntes, salvo el piloto.
- Comprueba cada dato en la fuente original (`fuentes/`), no solo en la ficha.
- **No uses todavía** los datos que están en las secciones 2 y 3 de `coordinacion/para-revisora-2026-11-28.md` (los está revisando `licencia-89`), ni la definición de "plataforma".

## Paso 1: piloto (ahora)

Son 15 preguntas para probar el formato y el estilo antes de producir en serie. Usa solo datos que están en el texto de la ley (`fuentes/ley-769-2002-compilada-senado.txt`):

| Ficha (`tema`) | Cuántas | Ideas |
| --- | --- | --- |
| `normas.alcohol-y-sustancias` | 4 | Tabla del art. 152, negarse a la prueba (parágrafo 3), grado 0, inmovilización en todos los casos (art. 131 F) |
| `normas.infracciones-y-multas` | 2 | Clasificación A–E y sus SMDLV; reincidencia (art. 124) o gradualidad (art. 130) |
| `senalizacion.prelacion-de-senales` | 1 | Art. 111 |
| `senalizacion.semaforos` | 2 | Giro a la derecha en rojo, amarillo, intermitentes (art. 118) |
| `senalizacion.agentes-y-senales-manuales` | 2 | Art. 116 o art. 67, **con imagen** (pídela en `banco/imagenes-pedidas.json`) |
| Actitudes | 4 | 2 de conducta riesgosa y 2 de conducta segura |

- Archivos: `banco/normas.json`, `banco/senalizacion.json` y `banco/actitudes.json`.
- Cuando termines, avisa a `licencia-89` (revisora) y a `licencia-52` (coordinación). **Espera el veredicto del piloto antes de seguir**: lo que salga de ahí ajusta el estilo para todo lo demás.

## Paso 2: producción por ficha

Cuando marque una ficha como `lista` en `temario/indice.json` y te avise, escribe sus preguntas. Si encuentras un error o un hueco en una ficha, avísame; no lo corrijas tú.

## Cuántas

**No hay límite** (pedido expreso de Hanner): el banco tiene todas las preguntas necesarias para dominar lo que exige la licencia. Las 40 son solo las del simulacro, que las saca al azar del banco completo.

- Cada regla, dato, plazo, cifra, código o señal de la ficha debe tener **al menos 2 preguntas** distintas (otra situación u otro ángulo). Si una ficha tiene 30 datos, son 60 preguntas o más.
- Más todavía para lo que el profe marcó como pregunta de examen (⭐), para lo de moto y para lo que se confunde fácil.
- No hay número fijo por ficha. El criterio para dar una ficha por terminada es que **no quede ningún dato de la ficha sin pregunta**.
- Actitudes: sin tope. Por lo menos 3 o 4 por cada tema de conducta (velocidad, alcohol, celular, casco, peatones, ceder el paso, cansancio…). Al menos un tercio deben ser de conducta **segura**, para que no se aprenda el truco de "siempre en desacuerdo".

## Estilo

- **Como en el examen:** una situación breve, la pregunta y 3 opciones (A, B, C). Mira el ejemplo oficial en `fuentes/manual-ansv-2026.txt`, págs. 111–112.
- **Situaciones** realistas en Colombia, con personajes de nombres variados. Usa la moto cuando quede natural (Hanner saca la A2), pero el contenido es general.
- **Una sola respuesta correcta**, sin discusión posible.
- **Distractores** plausibles: errores comunes, valores cercanos, confusiones típicas (Ministerio vs. ANSV, 30 vs. 60 m, suspensión vs. cancelación).
- Opciones de largo parecido. Nada de "todas las anteriores" ni "ninguna de las anteriores", nada de dobles negaciones, y que la correcta no se delate con "siempre" o "nunca".
- **Números exactos**, con la fuente.
- Mezcla de dificultades 1, 2 y 3.
- Varía cuál letra es la correcta.

## Estándar mínimo del fundamento (obligatorio desde el 28/11/2026)

Una revisión del banco encontró 326 de 470 preguntas de conocimiento con explicaciones vacías, del tipo "A y C: no son correctas. B: correcta.". Eso **no cumple** lo que pidió Hanner: el fundamento es para aprender después de responder.

**Mal** (no enseña nada):

> A y C: no son correctas. B: correcta.

**Bien** (cada opción dice qué es y por qué sí o por qué no):

> A: la D.9 es otra conducta: no dejar pasar a un vehículo de emergencia. B: correcta; no respetar al peatón que cruza por la cebra es la C.32 (15 SMDLV). C: la C.31 es desobedecer al agente de tránsito, y aquí no había agente.

Reglas:

1. **La explicación de cada opción incorrecta dice por qué es incorrecta o qué es en realidad.** Prohibido "no es correcta" o "son otras conductas" sin más.
2. **La correcta dice por qué es correcta**, con el dato y su fuente, aunque repita la regla.
3. **Los distractores deben ser plausibles**: un error que alguien podría cometer, un valor cercano, una norma parecida. Nada de opciones absurdas como "la moto se enciende sola" o "ninguno, es más económico". Si un distractor no engaña a nadie, cámbialo.
4. Las claves del objeto `opciones` van en orden A, B, C.
5. **La correcta no puede delatarse por el largo.** Hoy en el 66–75 % de las preguntas la correcta es la opción más larga (el azar da 33 %); quien escoja "la más larga" acierta casi siempre. Las tres opciones deben tener **largo y nivel de detalle parecidos**, como en el ejemplo oficial del manual (pág. 112). Para lograrlo, acorta la correcta (el detalle va en el fundamento) o dale a los distractores el mismo nivel de detalle. Meta: la correcta es la más larga en el 40 % o menos de las preguntas, y nunca 1,4 veces más larga que el promedio de las otras dos.

**Control automático:** antes de entregar un lote corre `python coordinacion/verificar-banco.py <nucleo>`; con `--detalle` lista todos los ids que fallan. Mide los campos, el tema, la explicación genérica o corta (menos de 90 caracteres), el largo de las opciones, el orden de las claves, los enunciados repetidos y las imágenes. Un lote se entrega cuando el script no muestra fallas (✗) en ese núcleo.

## El fundamento (lo didáctico)

- **`regla`:** la frase que Hanner debe recordar. Clara, sin jerga sin explicar.
- **`explicacion`:** por qué la correcta sí, y una frase por cada opción incorrecta diciendo por qué no. Si hay una trampa típica, nómbrala.
- **`fuentes`:** artículo, numeral o página exactos.
- **Tono:** cercano y claro, como un buen profesor. Nivel de bachillerato.

## Imágenes

- Úsalas cuando ayuden a entender o cuando el examen podría mostrar la imagen: señales, marcas en el piso, posiciones del agente, señales con el brazo, situaciones en un cruce.
- Pídelas en `banco/imagenes-pedidas.json` con `{ "id", "descripcion", "referencia", "usada_en": [...] }`. Si es una señal, la referencia es el código y la página del Manual de Señalización 2024.
- Pon el `id` en la pregunta aunque la imagen todavía no exista. La hace `licencia-f5`.

## Ejercicios de ordenar (pedido de Hanner, 28/11/2026)

Hanner quiere aprenderse las **prelaciones** y demás órdenes ordenando los elementos él mismo. El formato está en `coordinacion/formato.md` ("Ejercicios de ordenar"): van en `banco/orden.json` con ids `ORD-`, no entran al simulacro, y cada uno verifica su orden en la fuente.

Qué cubrir (cada orden, varias veces: completo, por partes de 3 a 5 elementos, y al revés, de último a primero):

| Tema (`tema`) | Orden | Fuente |
| --- | --- | --- |
| `senalizacion.prelacion-de-senales` | Prelación de las señales (5) | art. 111 |
| `normas.autoridades` | Autoridades de tránsito "en su orden" (8; también por partes) | art. 3 |
| `senalizacion.la-via` | Clasificación de vías para la prelación: urbanas (13) y rurales (7), en partes de 4 a 6 | art. 105 |
| `normas.leyes-y-codigo` | Orden de actores que dio el profe (peatones → … → pasajeros), **marcado de clase** en el fundamento | apuntes Normas 2 |
| `senalizacion.semaforos` | Luces del semáforo vertical, de arriba abajo | manual ANSV, glosario |
| `movilidad.protocolo-pas` | Proteger → Avisar → Socorrer, y lo que va en cada paso | manual ANSV págs. 22–23 |
| `normas.infracciones-y-multas` | Letras por valor de la multa (A 4, G 6, B 8, C 15, D 30, E 45) | art. 131 |
| `normas.alcohol-y-sustancias` | Grados por mg (0 → 3); sanciones de un mismo grado según la vez; multas que escalan | art. 152 |
| `movilidad.conduccion-preventiva` | Distancia de seguridad según la velocidad | art. 108 |
| `normas.comparendo-y-procedimiento` | Pasos y plazos del procedimiento del comparendo | arts. 135–136 |
| `normas.velocidad` | Límites de menor a mayor (30 escolar, 50 urbana, 80 carga, 90 carretera, 120 doble calzada) | arts. 106–107 |
| `vehiculo.puesta-en-marcha` y `vehiculo.moto-frenos-abs-cbs` | Secuencias del manual que tengan un orden real (no inventes órdenes) | manual ANSV |
| Otros | Cualquier orden real que encuentres en las fichas (títulos del Código, prelación en intersecciones, etc.) | la ficha |

- `explicacion`: una frase por posición que explique por qué va ahí o un truco para recordarla. Es lo que hace que se aprenda.
- Antes de entregar, `python coordinacion/verificar-banco.py orden` debe dar 0 fallas.

## Lo que no haces

- No escribes fuera de `banco/`.
- Cuando la revisora pida corregir algo, cambias la pregunta y le subes la `version`.

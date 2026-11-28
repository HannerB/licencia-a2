# Encargo: sesión de simulador (`licencia-f5`)

Lee primero `CLAUDE.md`, `coordinacion/formato.md` y `temario/indice.json`.

## Tu trabajo

1. **La página del simulador** (`app/`).
2. **Las imágenes** de preguntas y fichas (`recursos/`).

No generas preguntas: las escribe `licencia-91` y las aprueba `licencia-89`.

## Lo que pidió Hanner

- Que sea **didáctico**.
- Que después de responder pueda revisar el **fundamento** de cada pregunta.
- Que haya **imágenes** en las preguntas.
- Que tenga un **espacio de conocimiento** para entender mejor los temas.

## La página

Es una web estática (HTML + CSS + JS, sin servidor), publicada como Artifact privado de claude.ai. Se usa sobre todo **en el celular**, también en el PC.

### Funciones

1. **Simulacro real:**
   - 40 preguntas aleatorias con la mezcla del examen: 10 de movilidad, 6 de normas, 6 de señalización, 6 de vehículo y 12 de actitudes.
   - 70 minutos. No se ven respuestas hasta el final.
   - Resultado APROBADO / NO APROBADO con la regla real: 80 % en cada grupo **por separado** (≥ 23/28 en conocimientos y ≥ 10/12 en actitudes).
   - Reporte por núcleo, como el del examen.
   - Al final, revisión pregunta por pregunta con su fundamento.
2. **Práctica:**
   - Por núcleo o por ficha.
   - Al responder se ve de inmediato si acertó, el fundamento (regla, explicación y fuentes) y un enlace "Estudiar este tema" a la ficha.
3. **Espacio de conocimiento:**
   - Las fichas de `temario/`, ordenadas por núcleo, con sus imágenes.
   - Desde cada ficha, un botón "Practicar este tema".
4. **Repaso y progreso:**
   - Repasar las preguntas falladas.
   - Avance por núcleo y por ficha.
   - Filtros: solo moto, solo destacadas (⭐).

### Preguntas de actitud

Muestran la escala de 4 niveles (Muy en desacuerdo, En desacuerdo, De acuerdo, Muy de acuerdo). Se califican con el campo `conducta`: si es riesgosa aciertan las dos de desacuerdo; si es segura, las dos de acuerdo.

### Datos

Lees los datos; no los editas.

- **Preguntas:** `banco/*.json`. Solo entran las que tienen `aprobada` en `revision/banco-<nucleo>.json` para su `version` actual. Pon un "modo borrador" para probar con todas.
- **Fichas:** `temario/<nucleo>/*.md` (front matter + markdown) y `temario/indice.json`. Las imágenes van como `![alt](img:<id>)`.
- **Imágenes:** `recursos/imagenes.json` y `recursos/img/`.
- Haz un script de armado en `app/` (Node v24 está instalado) que junte todo en lo que se publica, para volver a publicar fácil cada vez que haya preguntas o fichas nuevas.

### Diseño

- Antes de escribir la página, carga las skills `artifact-design`, `mobile-native` y `artifact-capabilities`.
- Celular primero, accesible, claro y oscuro.
- Para guardar el progreso, revisa en `artifact-capabilities` qué conviene (capacidad del Artifact o almacenamiento del navegador) y dime qué elegiste y por qué.

## Las imágenes

- **Qué hacer:** lee `banco/imagenes-pedidas.json` (de preguntas) y `temario/imagenes-pedidas.json` (mías).
- **Señales:**
  - Salen del Manual de Señalización Vial 2024: https://www.ansv.gov.co/sites/default/files/2025/Publicaciones/Manual_de_Senalizacion_Vial/Manual_de_Senalizacion_Vial.pdf (pesa unos 100 MB; el texto está en `fuentes/manual-senalizacion-vial-2024.txt`).
  - Recorte o SVG **fiel** al manual, con el código y la página como fuente.
  - Que se vean bien en tamaño de celular.
- **Diagramas** (cruces, líneas en el piso, posiciones del agente, señales con el brazo, maniobras): SVG propios, claros, que funcionen en modo claro y oscuro. Si te sirve, carga la skill `artifact-diagramming`.
- **Catálogo:** registra cada imagen en `recursos/imagenes.json`.
- **Revisión:** la revisora revisa las imágenes. Si una señal no es fiel al manual, la corriges.

## Ahora

1. Arma la estructura de la página y el script de armado. Para probar, usa el piloto de `licencia-91` cuando esté en `banco/`. Hasta entonces, usa datos de ejemplo dentro de `app/`, nunca en `banco/`.
2. Haz las imágenes del piloto cuando aparezcan en `banco/imagenes-pedidas.json`.
3. Cuando tengas una primera versión navegable, publícala y mándame el enlace (`licencia-52`). La reviso con Hanner antes de pulir.

## Lo que no haces

- No escribes fuera de `app/` y `recursos/`.
- Si necesitas un cambio en el formato de los datos, pídemelo; no lo cambies tú.

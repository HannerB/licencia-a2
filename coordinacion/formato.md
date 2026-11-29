# Formato común del proyecto

Lo define la sesión de coordinación (`licencia-52`). Es el contrato entre las sesiones: si algo no te sirve, pide el cambio a coordinación; no lo cambies por tu cuenta.

## Quién escribe dónde

Cada carpeta tiene una sola sesión dueña. Las demás solo leen.

| Carpeta | Dueña | Qué hay |
| --- | --- | --- |
| `CLAUDE.md`, `coordinacion/`, `apuntes-licencia-A2.md`, `temario/` | Coordinación y contenido (`licencia-52`) | Reglas, encargos, apuntes corregidos, espacio de conocimiento |
| `banco/` | Preguntas (`licencia-91`) | Preguntas y pedidos de imágenes de las preguntas |
| `revision/` | Revisora (`licencia-89`) | Veredictos e informes |
| `recursos/` | Simulador (`licencia-f5`) | Imágenes y su catálogo |
| `app/` | Simulador (`licencia-f5`) | La página |
| `fuentes/` | Coordinación | Textos oficiales (ver `fuentes/LEEME.md`) |

Para avisar algo a otra sesión: mensaje corto con la ruta del archivo. Lo que importa queda en los archivos, no en los mensajes.

## La pregunta (`banco/<nucleo>.json`)

Un archivo por núcleo: `movilidad.json`, `normas.json`, `senalizacion.json`, `vehiculo.json`, `actitudes.json`. Cada uno es un arreglo de preguntas.

```json
{
  "id": "NOR-001",
  "version": 1,
  "nucleo": "normas",
  "tema": "normas.alcohol-y-sustancias",
  "tipo": "conocimiento",
  "situacion": "Andrés sale de un cumpleaños en su moto. En un retén, el agente le pide soplar el alcohosensor y él se niega.",
  "enunciado": "¿Qué sanción recibe Andrés por negarse a la prueba?",
  "opciones": {
    "A": "Ninguna, porque la prueba es voluntaria.",
    "B": "Cancelación de la licencia, multa de 1.440 SMDLV e inmovilización de la moto por 20 días hábiles.",
    "C": "Suspensión de la licencia por un año y multa de 90 SMDLV."
  },
  "correcta": "B",
  "fundamento": {
    "regla": "Negarse a la prueba de alcoholemia tiene la sanción más alta de la ley.",
    "explicacion": "A: falso; la ley sanciona la negativa. B: correcto, es lo que dice el artículo 152, parágrafo 3. C: es la sanción del grado 0 la primera vez, no la de negarse.",
    "fuentes": [{ "doc": "ley-769", "ref": "art. 152, parágrafo 3" }]
  },
  "imagen": null,
  "origen": "apuntes",
  "clase": "Normas de tránsito 3",
  "destacada": false,
  "moto": false,
  "dificultad": 2
}
```

| Campo | Regla |
| --- | --- |
| `id` | Prefijo del núcleo + número: `MOV-`, `NOR-`, `SEN-`, `VEH-`, `ACT-`. Nunca se reutiliza, ni si la pregunta se rechaza. |
| `version` | Empieza en 1. Cada vez que la cambies, súmale 1: vuelve a necesitar aprobación. |
| `nucleo` | `movilidad`, `normas`, `senalizacion`, `vehiculo` o `actitudes`. |
| `tema` | El `id` de una ficha de `temario/indice.json`. Así la página lleva de la pregunta a su ficha. Las de actitudes apuntan a la ficha del tema que tocan (por ejemplo, velocidad). |
| `tipo` | `conocimiento` o `actitud`. |
| `situacion` | Contexto breve (1–3 frases), como en el examen. Puede ser `null` si la pregunta es directa. |
| `enunciado` | La pregunta o la frase que se completa. |
| `opciones`, `correcta` | Solo en `conocimiento`: siempre 3 opciones (A, B, C) y una sola correcta. |
| `conducta` | Solo en `actitud`: `riesgosa` o `segura`. La página pone la escala de 4 niveles. Si es riesgosa, aciertan "Muy en desacuerdo" y "En desacuerdo"; si es segura, "De acuerdo" y "Muy de acuerdo". |
| `fundamento.regla` | La idea que hay que recordar, en 1–2 frases. Es lo primero que se ve después de responder. |
| `fundamento.explicacion` | Por qué la correcta es correcta y por qué cada una de las otras no. En actitudes: por qué la conducta es riesgosa o segura. |
| `fundamento.fuentes` | Al menos una fuente primaria (tabla de abajo). |
| `imagen` | `null` o `{ "id": "senal-SR-38", "alt": "Señal rectangular negra con una flecha blanca" }`. Se muestra con la pregunta. |
| `origen` | `apuntes`, `manual` o `ley`: de dónde salió el tema. |
| `clase` | La clase de los apuntes, si viene de ahí. Si no, `null`. |
| `destacada` | `true` si el profe la marcó como pregunta de examen (⭐). |
| `moto` | `true` si es específica de moto. |
| `dificultad` | 1 (dato directo), 2 (aplicar la regla a una situación) o 3 (distinguir casos parecidos). |

### Fuentes (`doc`)

| `doc` | Archivo |
| --- | --- |
| `ley-769` | `fuentes/ley-769-2002-compilada-senado.txt` |
| `manual-ansv` | `fuentes/manual-ansv-2026.txt` (cita la página) |
| `manual-senalizacion` | `fuentes/manual-senalizacion-vial-2024.txt` (cita la página o el código de la señal) |
| `res-45295` | `fuentes/resolucion-20223040045295-2022-compilatoria.txt` |
| `res-1844` | `fuentes/resolucion-1844-2015-medicina-legal-alcoholimetria.txt` |
| `ley-2251` | `fuentes/ley-2251-2022.txt` |
| `res-37125` | `fuentes/resolucion-20253040037125-2025-cale.txt` |
| `otra` | Cualquier otra; agrega `"url"`. |

Los apuntes no son fuente por sí solos. Si un concepto solo está en los apuntes (algo explicado en clase), pon `{ "doc": "apuntes", "ref": "<clase>" }` y la revisora decide.

## Ejercicios de ordenar (`banco/orden.json`)

Pedido de Hanner (28/11/2026): para aprenderse las prelaciones y demás órdenes, ejercicios donde **se ordenan los elementos** en vez de elegir A, B o C.

- Van en un archivo aparte, `banco/orden.json`, con ids `ORD-001`, `ORD-002`…, y veredictos en `revision/banco-orden.json`.
- **No entran al simulacro**, porque el examen real solo trae selección múltiple y actitudes. Aparecen en **Práctica** (por núcleo y por ficha, y como un grupo propio "Ejercicios de ordenar") y desde la ficha con "Practicar este tema".

```json
{
  "id": "ORD-001",
  "version": 1,
  "nucleo": "senalizacion",
  "tema": "senalizacion.prelacion-de-senales",
  "tipo": "orden",
  "situacion": null,
  "enunciado": "Ordena las señales de tránsito según su prelación: ¿cuál se obedece primero?",
  "criterio": { "primero": "Se obedece primero", "ultimo": "Se obedece de último" },
  "elementos": [
    "Señales y órdenes de los agentes de tránsito",
    "Señales transitorias",
    "Semáforos",
    "Señales verticales",
    "Señales horizontales o demarcadas sobre la vía"
  ],
  "fundamento": {
    "regla": "Agente → transitoria → semáforo → vertical → horizontal (artículo 111).",
    "explicacion": "1. El agente: ve la situación real… 2. … (una frase por posición que ayude a recordarla).",
    "fuentes": [{ "doc": "ley-769", "ref": "art. 111" }]
  },
  "imagen": null,
  "origen": "ley",
  "clase": "Señalización 2",
  "destacada": true,
  "moto": false,
  "dificultad": 2
}
```

| Campo | Regla |
| --- | --- |
| `elementos` | Entre 3 y 8, escritos **en el orden correcto**. La página los muestra mezclados, nunca ya ordenados. Sin repetidos. |
| `criterio` | Qué significa estar arriba y abajo, por ejemplo "Se obedece primero" y "Se obedece de último", o "Menor multa" y "Mayor multa". La página lo muestra como etiquetas en los extremos. |
| `fundamento.explicacion` | Una frase por posición que explique **por qué va ahí** y ayude a memorizarla (la lógica o un truco). Mínimo 90 caracteres. |
| Calificación | Acierta si todo el orden es exacto. Al comprobar, la página marca cada posición como correcta o incorrecta y muestra el orden correcto. |

## El veredicto (`revision/banco-<nucleo>.json`)

Solo la revisora escribe aquí. Es la única que aprueba.

```json
{ "id": "NOR-001", "version": 1, "veredicto": "aprobada", "nota": "", "fecha": "2026-11-28" }
```

`veredicto`: `aprobada`, `corregir` (con la nota de qué cambiar) o `rechazada`. Una pregunta entra al simulador solo si tiene `aprobada` para su `version` actual.

Si hay varias entradas para el mismo `id` y `version`, **vale la última del archivo**. Así la revisora puede retirar una aprobación, por ejemplo cuando cambia un criterio, sin borrar el historial. El criterio vigente del fundamento está en `coordinacion/para-preguntas.md` ("Estándar mínimo del fundamento") y en `revision/criterio-fundamento-2026-11-28.md`.

## La ficha del espacio de conocimiento (`temario/<nucleo>/<slug>.md`)

La escribe coordinación. Es lo que se estudia en la página, y desde cada pregunta se puede ir a su ficha.

```markdown
---
id: normas.alcohol-y-sustancias
titulo: Alcohol y otras sustancias
nucleo: normas
orden: 6
moto: false
fuentes: ["ley-769 art. 152", "manual-ansv págs. 38–42", "res-1844"]
estado: lista
---

## Lo esencial
Las 3–5 ideas que hay que saber sí o sí.

## En detalle
La explicación, con tablas y ejemplos.

![Texto alternativo](img:diagrama-grados-alcoholemia)

## Ojo en el examen
Las trampas y confusiones típicas.
```

- `estado`: `borrador` mientras la escribo; `lista` cuando ya se pueden hacer preguntas con ella.
- Las imágenes se ponen como `![texto alternativo](img:<id>)`; la página cambia `img:<id>` por el archivo del catálogo.
- La lista de fichas está en `temario/indice.json`.

## Las imágenes (`recursos/`)

- **Catálogo:** `recursos/imagenes.json`, con `{ "id", "archivo", "alt", "tipo", "fuente", "estado" }`, y los archivos en `recursos/img/`.
- **Nombres:**
  - `senal-<CÓDIGO>` para señales, con el código del Manual de Señalización 2024 (`senal-SR-01`, `senal-SP-46`…).
  - `demarcacion-<slug>`, `diagrama-<slug>`, `agente-<slug>`, `mano-<slug>` y `moto-<slug>` para lo demás.
- **De dónde salen:** las señales, del Manual de Señalización 2024 (recorte o SVG fiel al manual, citando la página). Los diagramas (cruces, líneas, señales de brazo, maniobras) se dibujan en SVG.
- **Cómo se piden:** quien necesita una imagen la pide en su propia carpeta:
  - Preguntas, en `banco/imagenes-pedidas.json`.
  - Coordinación, en `temario/imagenes-pedidas.json`.
  - Formato: `{ "id", "descripcion", "referencia", "usada_en": [...] }`. Quien hace las imágenes lee ambos archivos.
- **Revisión:** la revisora revisa las imágenes junto con la pregunta o la ficha que las usa, y deja los veredictos en `revision/imagenes.json`.

# Licencia A2: simulador del examen teórico de conducción (Colombia)

Simulador de estudio para el examen teórico de la licencia **A2** (moto de más de 125 cc), hecho para un curso en Barranquilla. Lo arma un equipo de sesiones de Claude Code a partir de los apuntes de clase, el *Manual de referencia para la conducción de vehículos* de la ANSV y el Código Nacional de Tránsito vigente.

En línea: https://licencia.hanner.dev (necesita cuenta; para registrarse hace falta un código de invitación).

## Qué tiene

- **Simulacro real:** 40 preguntas con la mezcla del examen (10 de movilidad, 6 de normas, 6 de señalización, 6 del vehículo y 12 de actitudes), 70 minutos y aprobación con 80 % en cada grupo por separado.
- **Práctica por tema**, con el fundamento de cada respuesta: la regla, por qué cada opción y la fuente exacta.
- **Espacio de conocimiento:** 42 fichas de estudio con imágenes, incluidas las señales del Manual de Señalización Vial 2024.
- **Progreso por usuario**, guardado en el servidor: se ve igual en el celular y en el computador.

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `temario/` | Fichas del espacio de conocimiento (markdown) e índice |
| `banco/` | Preguntas por núcleo (JSON) |
| `revision/` | Veredictos de la revisión: solo entran al simulador las preguntas aprobadas |
| `recursos/` | Imágenes y su catálogo |
| `app/` | La página (`index.html`), el armado (`build.mjs`) y el servidor (`server/`) |
| `fuentes/` | Textos oficiales usados para verificar los datos |
| `coordinacion/` | Reglas de trabajo, formato común y control de calidad (`verificar-banco.py`) |
| `deploy/` | nginx y el script de publicación |

## Correrlo en local

Necesita Node 24 o más reciente, sin dependencias de npm.

```bash
node app/build.mjs
PORT=3000 DATA_DIR=./data-local INVITE_CODE=prueba node app/server/server.mjs
# abrir http://localhost:3000 y registrarse con el código "prueba"
```

Control de calidad del banco:

```bash
python coordinacion/verificar-banco.py
```

## Publicar

En el servidor corre con Docker (`docker compose up -d --build`) detrás de nginx con HTTPS. Desde el PC, después de hacer push a `master`:

```bash
bash deploy/publicar.sh
```

## Historial

Este repositorio antes era `PLATAFORMA-VIVU-LARAVEL`. Sus commits siguen en el historial de `master`, hasta el tag `vivu-laravel-final`, y el simulador continúa encima con historia lineal.

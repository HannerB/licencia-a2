# LICENCIA

Raíz del proyecto: `C:\xampp\htdocs\PROYECTOS\LICENCIA`. Repositorio público: `HannerB/licencia-a2` (antes PLATAFORMA-VIVU-LARAVEL). Una sola rama, `master`, con historia lineal: los commits de VIVU siguen en el historial, hasta `ecc3240` (tag `vivu-laravel-final`), y el simulador va encima. No crear ramas extra ni reescribir la historia.

Datos locales que no se publican (clave de API, acceso al VPS): @CLAUDE.local.md

Responde en español, de forma directa, y di en qué estás mientras trabajas.

## Qué es el proyecto

Simulador de estudio para el examen teórico de conducción de Hanner: licencia **A2** (moto de más de 125 cc) en Barranquilla, Colombia. Definido el 27/11/2026.

- **Curso:** CEA Conducción del Litoral (Barranquilla). Teoría A2 = 30 horas = 15 clases de 2 horas: Movilidad Segura y Sostenible I, II, IV y V; Norma de Tránsito I a V; Señalización Vial e Infraestructura Vial I, II, IV y V; Talleres 2 y 3 (los módulos III de Movilidad y Señalización son solo para C3). Más 15 horas de práctica.
- **Apuntes:** `apuntes-licencia-A2.md`. Al 28/11/2026 cubren 11 de las 15 clases; faltan Movilidad I y V, Norma V y Señalización IV. Hanner hizo el Taller 4 en lugar del 3; según la escuela los talleres son generales y cuenta igual. Hanner los irá completando. Los datos se verificaron contra la ley el 28/11/2026; las correcciones están anotadas al final del archivo. Al añadir apuntes nuevos, verificarlos igual antes de convertirlos en preguntas.
- **Banco de preguntas:** lo genera Claude en una sesión a partir de los apuntes de clase de Hanner y del manual oficial de la ANSV. No se limita a 40: tantas como hagan falta para cubrir todo el temario. Si los apuntes contradicen el manual o la norma, señalarlo en vez de elegir uno en silencio.
- **Alcance:** a Hanner le dijeron que las preguntas son generales, no por categoría. Se cubren los 4 núcleos generales más lo específico de moto; no se priorizan automóvil ni transporte de pasajeros/carga.
- **Didáctico** (pedido de Hanner, 28/11/2026): cada pregunta tiene un fundamento que se ve después de responder (la regla, por qué cada opción, la fuente); hay imágenes en preguntas y fichas; y hay un **espacio de conocimiento** con fichas por tema para estudiar, enlazado desde cada pregunta.
- **Tecnología:** nada de XAMPP, aunque la carpeta esté en `htdocs`. App web propia en el VPS de Hanner: https://licencia.hanner.dev. La página es HTML + JS, el banco va en JSON, y un servidor Node sin dependencias (`app/server/`) maneja el login y guarda el progreso en SQLite. Corre en Docker detrás de nginx. Funciona en celular y en computador. Antes era un Artifact de claude.ai, que no guardaba el progreso. El plan está en `coordinacion/despliegue.md`.
- **Ley de referencia:** el Código Nacional de Tránsito (Ley 769 de 2002) compilado y actualizado por la Secretaría del Senado: http://www.secretariasenado.gov.co/senado/basedoc/ley_0769_2002.html (está en varias páginas: `ley_0769_2002_pr001.html` … `_pr004.html`). Tiene cambios recientes: Ley 2251 de 2022 (velocidades, motos), Ley 2435 de 2024, Ley 2486 de 2025 (patinetas eléctricas, infracciones G) y Ley 2635 de 2026 (adelantar ciclistas a 1,5 m).
- **Fuentes:** `fuentes\manual-ansv-2026.pdf` es el *Manual de referencia para la conducción de vehículos* de la ANSV (129 págs., abril 2026, actualizado julio 2026; [original](https://www.ansv.gov.co/sites/default/files/2026/Escuela_Virtual/Manual_de_referencia_conduccion_de_vehiculos.pdf)). Núcleos en 2.1.1–2.1.4 (págs. 10–91); moto en 2.1.4.1 y 2.2 (págs. 61 y 92–104); formato de preguntas en el cap. 4 (págs. 111–112).

### Formato del examen (Resolución 20253040037125 de 2025, anexo 60)

| | |
|---|---|
| Preguntas | 40, aleatorias: 12 de actitudes + 28 de conocimientos |
| Conocimientos | Movilidad segura y sostenible 10, Normas de tránsito 6, Señalización e infraestructura 6, El vehículo 6 |
| Aprobación | 80 % en cada grupo por separado: ≥ 23/28 y ≥ 10/12 |
| Tiempo | 70 minutos máximo |
| Si no aprueba | Reporte por núcleo temático y puntaje final |

- Conocimientos: una situación + enunciado + 3 opciones (A, B, C).
- Actitudes: una afirmación + escala Muy en desacuerdo / En desacuerdo / De acuerdo / Muy de acuerdo. Ante una conducta riesgosa, las dos opciones de desacuerdo cuentan como acierto.

Estado al 27/11/2026: el examen en los CALE (centros de la UNAD; en Barranquilla, Calle 58 #54-125) está suspendido por la Circular 20261010000317 hasta el 14/12/2026 y solo se reactiva con una nueva notificación del Ministerio más un mes. Mientras tanto el teórico lo aplica la escuela de conducción (CEA).

## Estado (28/11/2026)

- **Completo para las 11 clases vistas:** 42 fichas del espacio de conocimiento (`temario/`), 794 preguntas (`banco/`), 66 ejercicios de ordenar (`banco/orden.json`, solo en Práctica y fichas, nunca en el simulacro) y 150 imágenes (`recursos/`). Todo revisado y aprobado.
- **Diseño:** celular (por debajo de 900 px) es el original, que Hanner aprobó. Escritorio (desde 1024 px) tiene barra lateral, inicio con tarjetas, fundamento en un panel lateral, simulacro con cuadrícula 1–40 y atajos de teclado (fase 2, 28/11/2026, `coordinacion/para-simulador-fase2.md`).
- **Trabajo pesado con la API:** desde el 28/11/2026 la fase 2 se hizo con `claude -p` y los créditos de la API (ver `CLAUDE.local.md`). Costó unos 31 USD: ordenar 9,6; revisión 4,6; escritorio 16,6.
- **Simulador:** https://licencia.hanner.dev, en línea desde el 28/11/2026, con HTTPS de certbot. Lo arma `app/build.mjs` y lo sirve `app/server/server.mjs`. Para crear una cuenta hace falta el código de invitación (ver `CLAUDE.local.md`). Para publicar una versión: commit, push y `bash deploy/publicar.sh`.
- **Calidad del banco:** `python coordinacion/verificar-banco.py` debe dar exit 0. El estándar del fundamento y del largo de las opciones está en `coordinacion/para-preguntas.md`.
- **Pendiente:** los apuntes de las 4 clases que faltan (Movilidad I y V, Norma V, Señalización IV). Cuando lleguen: coordinación los verifica contra la ley y actualiza o crea fichas; preguntas escribe sobre lo nuevo; la revisora aprueba; el simulador vuelve a publicar.

## Sesiones del proyecto (desde el 28/11/2026)

| Sesión | Papel | Escribe solo en | Su encargo |
| --- | --- | --- | --- |
| `licencia-a0` (antes `licencia-52`) | Coordinación y contenido: plan, reglas, verificación de apuntes, fichas del espacio de conocimiento | `CLAUDE.md`, `coordinacion/`, `apuntes-licencia-A2.md`, `temario/`, `fuentes/` | — |
| `licencia-cd` (antes `licencia-91`) | Preguntas | `banco/` | `coordinacion/para-preguntas.md` |
| `licencia-c7` (antes `licencia-89`) | Revisora: revisa apuntes, fichas, preguntas e imágenes; es la única que aprueba | `revision/` | `coordinacion/para-revisora-*.md` |
| `licencia-ac` (antes `licencia-f5`) | Simulador: la página y las imágenes | `app/`, `recursos/` | `coordinacion/para-simulador.md` |

Nombres al 28/11/2026, 10:15, después de un reinicio. Cada sesión sigue firmando con su nombre anterior en los mensajes.

- El formato común (pregunta, veredicto, ficha, imágenes) está en `coordinacion/formato.md`. Nadie lo cambia sin pasar por coordinación.
- Ninguna sesión escribe en la carpeta de otra. Los avisos entre sesiones son mensajes cortos con la ruta del archivo; lo que importa queda en los archivos.
- El flujo: apuntes → verificación → ficha → preguntas → revisión → simulador. Con cada clase nueva que Hanner apunte se repite.
- **Regla de fuentes:** manda la ley vigente (Ley 769 compilada del Senado, en `fuentes/`). La Resolución 20223040045295 y el manual de la ANSV tienen textos desactualizados (por ejemplo, la velocidad en C.29, los plazos de la revisión técnico-mecánica en C.35 y el casco con placa). Las fichas y preguntas siguen la ley y advierten la contradicción.
- **Límite de uso:** las sesiones con la cuenta de claude.ai comparten un límite. Una sesión, por ejemplo la revisora, puede trabajar con créditos de la API (ver `CLAUDE.local.md`). No lanzar subagentes cuando la cuenta esté cerca del límite.
- Los nombres de las sesiones cambian si se cierran y se vuelven a abrir. Si eso pasa, actualizar esta tabla.

## Cómo se trabaja: sesiones de Claude Code

- Se desarrolla abriendo sesiones de Claude Code en esta carpeta (`claude` en la terminal, o la app de escritorio o VS Code apuntando aquí). Cada sesión carga este archivo al empezar. Se pueden tener varias abiertas a la vez.
- **Git y publicación:** solo coordinación hace commit, push y `deploy/publicar.sh`. Las demás sesiones trabajan en su carpeta y avisan cuando terminan. Así nunca hay dos sesiones tocando git.
- **El repositorio es público.** Nunca subir claves, contraseñas, `.env`, la base de datos ni `CLAUDE.local.md` (ver `.gitignore`). El código de invitación del simulador solo vive en el `.env` del servidor.

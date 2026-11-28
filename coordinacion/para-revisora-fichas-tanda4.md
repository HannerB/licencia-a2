# Para la revisora: fichas, tanda 4 — Señalización (28/11/2026)

Son 7 borradores escritos por un asistente de coordinación con `coordinacion/guia-fichas.md`. El asistente bajó el PDF del Manual de Señalización 2024 a su carpeta temporal y comparó cada señal con su figura. Informe en `revision/temario-tanda4-2026-11-28.md`.

**Además**, vuelve a mirar `temario/vehiculo/moto-frenos-abs-cbs.md`: apliqué tu corrección del orden de frenado con la frase literal de la pág. 98 y agregué una línea en "Ojo en el examen".

## Las fichas

En `temario/senalizacion/`:

- senales-tipos-y-colores
- reglamentarias (30 señales)
- preventivas (29 señales)
- informativas-y-transitorias
- demarcacion
- la-via
- infraestructura

## Cómo se ubican las páginas del Manual de Señalización

El `.txt` (`fuentes/manual-senalizacion-vial-2024.txt`) **no** tiene marcas `=====PAGINA`. Cada página va separada por un salto de página (el carácter `\f`), y la página impresa es la posición + 1. En las páginas con figuras el texto sale revuelto. Si necesitas ver una figura, el PDF está en https://www.ansv.gov.co/sites/default/files/2025/Publicaciones/Manual_de_Senalizacion_Vial/Manual_de_Senalizacion_Vial.pdf (100 MB; guárdalo fuera del proyecto). Los códigos y nombres salen del Anexo 2 (Banco de señales) y de los títulos del capítulo.

## Puntos que marcó el asistente (revisar primero)

| Ficha | Punto |
| --- | --- |
| infraestructura | ⚠️ El manual ANSV (pág. 59) dice que el ciclista no está obligado a usar la ciclorruta. El art. 94 de la ley dice que bicicletas y motos "deben conducir… donde existan, en aquellas especialmente diseñadas". El art. 94 tiene "Notas del editor" que el `.txt` no muestra (en Cancillería o Función Pública sí se ven). ¿Qué dice la ley vigente? La ficha da la respuesta de la ANSV y deja la advertencia. No se puso el sentido de giro en la glorieta: ninguna fuente lo dice. |
| senales-tipos-y-colores | El art. 110 dice 4 categorías de señales verticales (con las transitorias). El manual 2024 dice 3 y trata lo transitorio como una condición. Los "5 tipos de señal" (agente, verticales, horizontales, luminosas, sonoras) son de clase. |
| informativas-y-transitorias | El art. 110 dice que las transitorias son naranjas. Según el manual, las **reglamentarias** de obra (SRO-01, 02, 03) son blancas y rojas; solo las preventivas e informativas de obra son naranjas; las de eventos especiales son rosado fluorescente (pág. 790). La ficha deja la ley para el examen. SI-05 y SRO-04 no tienen página en el anexo. |
| reglamentarias | "Solo motos" es la **SRM-01** (cap. 6, pág. 586), no una SR. El manual tiene nombres distintos para la misma señal: SR-23 "PROHIBIDA" (pág. 75) o "PROHIBIDO" (pág. 945); SR-26 "NO ADELANTAR", que en la pág. 489 aparece como "PROHIBIDO ADELANTAR". |
| preventivas | En la pág. 103, algunos nombres no coinciden con los títulos (SP-23, SP-29, SP-54). Se usaron los títulos. |
| demarcacion | Se quitó lo de los apuntes sobre la rampa ("no detenerse sobre ella ni al final"), porque no está en el manual. Resaltos: "puntas de flecha blancas" (pág. 489) o "triángulos blancos" (pág. 491). Incluye la zona de espera adelantada para motos y la motovía. |
| la-via | "Plataforma" no está en la ley ni en los manuales; queda marcada de clase. El término del manual es "corona" (calzada + bermas, glosario pág. 871). Se ajustó la frase de la berma. |

## Para las imágenes

Las 99 imágenes de esta tanda (sobre todo señales) quedan pedidas en `coordinacion/borradores/imagenes-senalizacion.json` y **no** se mandan a dibujar hasta que apruebes las fichas. En tu informe, confirma que cada código y nombre de señal coincide con el manual: el simulador dibujará exactamente esos.

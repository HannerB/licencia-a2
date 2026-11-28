# Guía para escribir fichas del espacio de conocimiento

La usa quien escriba fichas en `temario/` (coordinación o sus asistentes). Las fichas son lo que Hanner estudia en la página. Cada pregunta del banco enlaza a su ficha.

## Antes de escribir

1. Lee `CLAUDE.md` (el proyecto y el formato del examen) y la sección de fichas de `coordinacion/formato.md`.
2. Lee **las 5 fichas aprobadas**. Son el modelo de tono, largo y estructura:
   - `temario/normas/alcohol-y-sustancias.md`
   - `temario/normas/infracciones-y-multas.md`
   - `temario/senalizacion/semaforos.md`
   - `temario/senalizacion/agentes-y-senales-manuales.md`
   - `temario/senalizacion/prelacion-de-senales.md`
3. Busca tu ficha en `temario/indice.json`: el `alcance` dice qué cubrir y `base` dice dónde mirar.
4. Lee en `apuntes-licencia-A2.md` lo que el profe enseñó de ese tema.
5. Mira `coordinacion/pendientes-temario.md`: hay datos ya verificados que deben entrar en ciertas fichas.

## Reglas

- **Cada dato se verifica en la fuente original** de `fuentes/`, no de memoria:
  - `ley-769-2002-compilada-senado.txt`: el Código, actualizado al 15/11/2026, con todas sus modificaciones.
  - `manual-ansv-2026.txt`: la base del examen. Las páginas están marcadas con `=====PAGINA N=====` y coinciden con la numeración impresa.
  - `manual-senalizacion-vial-2024.txt`: las señales y sus códigos.
  - `resolucion-20223040045295-2022-compilatoria.txt`, `resolucion-1844-2015-medicina-legal-alcoholimetria.txt` y `ley-2251-2022.txt`.
  - Ojo: los `.txt` se leen en UTF-8. En la consola de Windows usa `encoding='utf-8'` al abrir, y al imprimir evita caracteres que cp1252 no soporta.
- Si no puedes verificar un dato, **no lo pongas**. Si es importante, ponlo marcado con "⚠️ por verificar" y anótalo en tu informe.
- **Cita la fuente** en el texto ("(artículo 96)", "(manual de la ANSV, pág. 65)") y en `fuentes` del front matter.
- **Lo que enseñó el profe y no está en la ley ni en el manual** se incluye, marcado "⚠️ de clase". No es un error, pero hay que saberlo.
- **Si la ley y el manual se contradicen, manda la ley vigente.** Explícalo en "Ojo en el examen". Ejemplo: el manual dice que el casco lleva la placa, y la Ley 2251 dice que no se puede exigir.
- **Moto primero:** Hanner saca la A2. Cuando el tema tenga una versión de moto, ponla y dale peso. El contenido sigue siendo general.
- **Tono:** claro y cercano, de bachillerato. Se tutea, como en las fichas modelo. Sin jerga sin explicar. Tablas cuando ayuden a comparar.
- **Estructura:** front matter, luego `## Lo esencial` (3 a 6 ideas que hay que saber sí o sí), `## En detalle` y `## Ojo en el examen` (las trampas y confusiones típicas).
- **Largo:** el que pida el tema, como las fichas modelo. Sin relleno.
- **Estado:** `estado: borrador` en el front matter. Coordinación lo revisa y lo pasa a `lista`.

## Imágenes

- Úsalas donde ayuden a entender: señales, marcas en el piso, maniobras, partes de la moto, posiciones. Se ponen como `![texto alternativo](img:<id>)`.
- **Nombres:** `senal-<CÓDIGO>` con el código exacto del Manual de Señalización 2024 (por ejemplo `senal-SR-01`). Para lo demás: `diagrama-<slug>`, `demarcacion-<slug>`, `moto-<slug>`.
- **No escribas** en `temario/imagenes-pedidas.json`. Pon tus pedidos en `coordinacion/borradores/imagenes-<tu grupo>.json` con `{ "id", "descripcion", "referencia", "usada_en": ["<id de la ficha>"] }`. Para señales, la referencia es el código y la página del manual. Coordinación junta los pedidos.
- Si una imagen ya está pedida en `temario/imagenes-pedidas.json` o `banco/imagenes-pedidas.json`, reutiliza su id.

## Qué no tocar

Solo escribes tus fichas en `temario/<nucleo>/<slug>.md` y tu archivo de imágenes en `coordinacion/borradores/`. No toques `temario/indice.json`, las demás fichas, los apuntes, `banco/`, `revision/`, `app/` ni `recursos/`.

## Informe al terminar

Para cada ficha escrita:

- La ruta.
- Los datos que no pudiste verificar o que dejaste fuera.
- Las contradicciones que encontraste: apuntes contra ley, ley contra manual, manual contra manual.
- Los ids de imágenes que pediste.

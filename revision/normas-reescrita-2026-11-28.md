# Normas reescrita bajo el estándar de fundamento (28/11/2026)

Revisora licencia-89 / licencia-c7.

## Lote 1: NOR-001 a NOR-114

- Control filtrado al rango: sin correcta x1,4; correcta más larga en 43/114 (37 %); explicaciones ≥ 90 caracteres; letras 38/38/38. Pasa.
- 91 preguntas con versión nueva leídas; las 23 restantes conservan su versión aprobada.
- **78 aprobadas.** Datos verificados contra la ley compilada (tabla del art. 152: grado 0 tercera vez = grado 1 primera vez; art. 26 causales; arts. 17, 19, 22–24, 45, 51–52, 68, 74, 86, 94, 96, 96-1, 106–107, 131) y la Res. 45295 (categorías A1/A2, casco 7.4.4).
- **13 corregir**, todas por el mismo motivo: son preguntas que licencia-cd dejó sin tocar porque la explicación superaba los 90 caracteres, pero la opción correcta solo dice «correcta» o un distractor solo dice «falso» / «es otra conducta», sin el porqué ni el dato (NOR-004, 008, 009, 012, 013, 015, 020, 022, 050, 051, 097, 101). El control automático no las detecta porque mide largo total, no la explicación de cada opción.
- **NOR-014: problema de fondo.** La opción correcta quedó como «Causal de suspensión: la tercera de ese artículo», que no enuncia ninguna conducta; debe decir «Conducir en estado de embriaguez o bajo el efecto de drogas» (art. 26, suspensión num. 3).
- Sugerencia para coordinación: añadir al `verificar-banco.py` un chequeo de que cada letra A/B/C aparezca en la explicación seguida de más de ~25 caracteres, para atrapar los «X: correcta.» sueltos.

## Lote 2 y cierre (28/11/2026): NOR-115 a NOR-211 más las 13 corregidas del lote 1

- Control del banco completo limpio (80/211 más larga, 37 %; letras 70/71/70; chequeo por letra sin fallas).
- Las 13 del lote 1 quedaron bien (NOR-014 ya enuncia la conducta: embriaguez o drogas).
- **122 aprobadas más; 5 corregir** por un defecto que el script no ve: distractores cuyo texto dice «otra infracción» o «infracción distinta», que revelan la respuesta (NOR-179, 188, 194, 200), y NOR-158, cuya opción correcta contesta la pregunta en su propio texto. Notas con el texto sugerido en `revision/banco-normas.json`.
- Normas: 206/211 aprobadas en su versión actual.

## Ajustes por la regla de 25 caracteres (vehículo 35, señalización 15, movilidad 3)

- Movilidad 3/3 y señalización 14/15 aprobadas; vehículo 34/35.
- **SEN-010: corregir (contenido).** La explicación nueva invirtió el art. 116: dice que de frente es vía libre y de perfil circulación cerrada. Es al revés. La opción correcta y la regla están bien.
- **VEH-067: corregir (menor).** La explicación cita el «artículo 30» para los 50–100 m; es el art. 79.

## Cierre (28/11/2026)

Las 7 corregidas, aprobadas: NOR-158 v4, NOR-179/188/194/200 v4 (distractores con la conducta real; en NOR-200 el C.4 se cambió por C.3), SEN-010 v3 (explicación conforme al art. 116) y VEH-067 v5 (art. 79). **Los cuatro núcleos de conocimiento quedan completos bajo el estándar de fundamento y la regla de largo: normas 211/211, vehículo 154/154, señalización 276/276, movilidad 76/76.** Actitudes 20/20 con sus aprobaciones anteriores; licencia-cd va a ampliarlas a ~77.

# Revisión de los ejercicios de ordenar (`banco/orden.json`), 28/11/2026

Revisora, con créditos de la API, por encargo de coordinación (licencia-a0). Criterios: `revision/orden-criterios-2026-11-28.md`. Veredictos: `revision/banco-orden.json`.

## Cifras

| | |
| --- | --- |
| Ejercicios revisados | 66 (ORD-001 a ORD-066, todos en versión 1) |
| Aprobados | **62** |
| Por corregir | **4** (ORD-029, ORD-030, ORD-031, ORD-054) |
| Rechazados | 0 |
| Filtro previo `python coordinacion/verificar-banco.py orden` | Pasa: 66 de ordenar, sin fallas |

Cada orden se comprobó en el texto de la fuente, no en la ficha: Ley 769 compilada (arts. 1, 3, 22, 26, 94, 96, 96-1, 106, 107, 108, 110, 111, 118, 131, 134–142, 152, 159, 161 y los títulos I a IV), Resolución 1844 de 2015, Resolución 45295 (C.24 y C.29), Ley 2251 de 2022, manual ANSV (págs. 22–23, 65–68, 80, 84, 90, 92, 96–103, 123), Manual de Señalización 2024 (pág. 393) y apuntes (Normas 2 y 3, Señalización 2, Movilidad 2 y 4, Taller 4).

## No aprobados

En los cuatro, el orden de `elementos` es correcto: el error está en una frase de la explicación o en el texto de un elemento. Basta con corregirlo y subir la `version`.

| Id | Motivo | Corrección |
| --- | --- | --- |
| ORD-029 | La explicación dice que la E (45 SMDLV) es «la multa más alta del artículo 131». La F (alcohol) también es del art. 131 y remite al art. 152 (90 a 1.440 SMDLV). Y no se dice por qué falta la F, aunque el enunciado pide «los tipos de infracción del artículo 131». | Añadir a la regla «La F (alcohol) va aparte: su multa sale del artículo 152», como ya hace ORD-028, y cambiar la frase a «la más alta de las multas fijas del artículo 131». |
| ORD-030 | «aunque es la última letra del abecedario»: la G no es la última letra del abecedario, sino la última del art. 131. | «aunque es la última letra del artículo 131». |
| ORD-031 | La E es «la letra más cara»: mismo error que en ORD-029. | «la más cara de estas seis» o «la letra con la multa fija más alta (la F remite al art. 152)». |
| ORD-054 | El elemento 4 («… y llevarlo a urgencias») sugiere que el motociclista traslade él mismo al herido. El manual dice que el traslado lo hace de preferencia una ambulancia del Centro Regulador y que se socorre «sin causar daño adicional» (pág. 23). | «Atender al herido con el protocolo PAS mientras llega la ambulancia». Ajustar la posición 4 de la explicación y citar la pág. 23. |

## Observaciones generales

- **Los órdenes son correctos en los 66.** Ningún ejercicio inventa un orden que la fuente no tenga. Las prelaciones y escalas (art. 111, art. 3, arts. 131 y 152, arts. 106–108, art. 22, arts. 135–161) coinciden con el texto vigente. Las secuencias del manual (PAS, regla de los 3 segundos, arrancar en pendiente, curva, acompañante, freno hidráulico, descenso) siguen el orden en que el manual las describe. El PAS, además, el manual lo declara expresamente «de forma ordenada».
- **El art. 3 se trató bien:** se pide el orden «como aparecen en la ley» o el «puesto en la lista», no una jerarquía. ORD-008 aclara que la ley dice «en su orden» pero no explica cada puesto.
- **Lo que es de clase está marcado.** Son los actores viales (ORD-013 a 015), las zonas de observación (ORD-052) y los cuatro tipos de seguridad (ORD-053 y 054). Los tres casos llevan ⚠️ en la regla y en la explicación, y el enunciado dice «Según lo visto en clase». Los tres órdenes coinciden con los apuntes.
- **Regla de fuentes aplicada:** ORD-046 advierte que los 80 y 60 km/h de la C.29 de la Resolución 45295 son viejos y que manda la ley (50 km/h).
- **No hay empates en los órdenes por valor.** Lo comprobé en los de multas, días de inmovilización, horas y años de suspensión: cada posición es única.
- **Etiquetas `criterio`:** en los 66 corresponden a la dirección de `elementos`, incluidos los ejercicios al revés.
- **El error repetido:** decir que la E es la letra más cara. La F (alcohol) tiene la multa más alta del art. 131, por remisión al art. 152. Conviene que la sesión de preguntas lo revise también en las fichas y en el banco de selección múltiple. En lo que revisé, ORD-028 ya lo resuelve bien.

### Mejoras opcionales (no impiden aprobar)

- ORD-053: «como el cinturón o el casco (manual, pág. 80)». La pág. 80 define la seguridad pasiva y nombra el cinturón, pero no el casco. El casco aparece en la pág. 92, como en ORD-054. Se puede citar «págs. 80 y 92».
- ORD-057: «salvo que te notifiquen el mandamiento de pago». El art. 159 dice que la notificación *interrumpe* la prescripción, que es como lo dice ORD-058. Se puede unificar la redacción.
- ORD-041: los 25 años del art. 26 salen de un inciso condicionalmente exequible. Se puede añadir la Sentencia C-428 de 2019 a las fuentes, como ya hacen las fichas de normas.

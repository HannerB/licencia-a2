# Ejercicios de ordenar (`banco/orden.json`): criterios de revisión

Encargo de coordinación (licencia-a0, 28/11/2026). Veredictos en `revision/banco-orden.json` (creado vacío), misma estructura de siempre.

Cada ejercicio se aprueba solo si:

1. **El orden es exactamente el de la fuente**, verificado en el texto compilado: art. 111 (prelación de señales), art. 3 (lista de autoridades), art. 105 (clasificación de vías), art. 131 (letras y multas), art. 152 (grados y veces), art. 136 (plazos de descuento), art. 108 (distancias por velocidad), PAS, etc.
2. **No se inventa un orden donde la fuente no lo tiene.** Casos a vigilar: el art. 1 no ordena a los actores viales (es de clase); la lista del art. 105 no se declara en orden de prelación (solo algunas relaciones salen del art. 2); el art. 3 es una lista, no una jerarquía salvo el primer y último puesto. Si el orden es solo de clase, debe venir marcado (⚠️ de clase) y el enunciado debe decir «según lo visto en clase».
3. **La explicación tiene una frase por posición** que diga por qué va ahí y ayude a memorizar; mínimo 90 caracteres; coherente con `elementos`.
4. `elementos` entre 3 y 8, sin repetidos, en el orden correcto; `criterio` con etiquetas claras en los extremos.
5. Filtro previo: `python coordinacion/verificar-banco.py orden` debe pasar; con ✗ el lote se devuelve.

Regla nueva de coordinación: solo coordinación hace commit y publica; la revisora sigue escribiendo solo en `revision/`.

**PAUSA (28/11/2026, coordinación licencia-a0):** la revisión de `banco/orden.json` NO la hace esta sesión; la lanza coordinación con créditos de la API para no gastar la cuenta de claude.ai. Esta sesión queda en espera sin hacer nada más. `revision/banco-orden.json` queda vacío para quien revise.

# VI. Vivienda y coste de vida (publicado el 9 de octubre de 2026; completado el 20 de octubre de 2026)

P2 de la auditoría del 19 de octubre: faltaban ficha de política y párrafo de límites. El texto de G2 repetía el hallazgo de N01 (precios nominales +62 % entre 2015 y 2025, casi el doble que la inflación).

## Guion (sin cambios en los gráficos)

1. ¿Cuánto se ha encarecido la vivienda en cada bloque? → G1 y G2
2. ¿Quién es propietario y quién inquilino? → E1
3. ¿A quién ahoga más el coste de la vivienda? → E2
4. ¿Qué protege la ley europea al que pide una hipoteca? → ficha de la Directiva 2014/17/UE
5. ¿En qué países pesa más la vivienda, y dónde falta espacio? → D1 y D2

## Cambios

- G2: sin el 62 % de N01; se enlaza la nota.
- Ficha en elige: Directiva 2014/17/UE.
- Párrafo de límites en dentro, con la definición de gasto en vivienda del glosario de Eurostat. `updated` y `sources`.
- `revisar.py`: «40 %» es el umbral de sobrecarga (no un hallazgo) y «5 %» son dos datos distintos (propietarios con hipoteca en la UE y hacinamiento en España en 2010).

## Verificación de la ficha y los límites

| Afirmación | Fuente |
|---|---|
| Directiva 2014/17/UE de 4/02/2014 | Título, EUR-Lex |
| Evaluación en profundidad de la solvencia antes del contrato; no basada predominantemente en el valor del inmueble ni en su revalorización | Art. 18.1 y 18.3 |
| FEIN para comparar ofertas | Art. 14.1 y 14.2 |
| Reembolso anticipado total o parcial; compensación justa, sin penalización | Art. 25.1 y 25.3 |
| «Razonablemente tolerantes» antes de la ejecución | Art. 28.1 |
| Gasto en vivienda de los propietarios: intereses de la hipoteca netos de deducciones, más suministros, mantenimiento, seguros, servicios e impuestos | Glosario de Eurostat, «Housing cost overburden rate» |

## Autoevaluación (paso 7b)

- [x] Ficha de política con enlace a EUR-Lex.
- [x] Párrafo de «Lo que no dicen estos datos».
- [x] Sin repetir N01; se enlaza.
- [x] Cifras repetidas entre miradas revisadas: umbral y datos distintos.

## Cambios del 4 de diciembre de 2026 (predicción del lector)

- Lente «Dentro de la UE»: antes de ver VI-D1, el lector elige su país (o la UE) y estima qué parte de la población vive en un hogar que dedica más del 40 % de sus ingresos a la vivienda. Al pulsar «Ver el dato», el gráfico aparece en 2025 con su estimación marcada en la fila elegida («Tú: N») y un texto la compara con el dato del JSON (diferencia en puntos; ±1,5 puntos cuenta como «casi exacto»). Se puede ver sin estimar. Sin JavaScript, el gráfico y la tabla se ven como antes. Se mantienen `slug` y `published`; `updated` pasa a 2026-12-04. Datos sin cambios.
- Mientras el lector no ha respondido se ocultan el título, el subtítulo, el control de año y las notas de D1 (dan la respuesta: Grecia, Chipre, Dinamarca); el párrafo de cifras («En 2025, el 7,7 %…») pasa detrás del gráfico, sin cambios. La entradilla de la lente no da cifras.
- Arreglo menor: el paso activo de las historias guiadas usaba `--brand`, que no existe en este sitio; pasa a `--eu`.

| Cifra del veredicto | Valor en el JSON (2025) | Gráfico |
|---|---|---|
| Dato del país elegido | fila `geo` del país, `time` 2025 (p. ej. Grecia 26,4; España 7,2; Alemania 11,2) | VI-D1 |
| Referencia de la UE | EU27 2025: 7,7 | VI-D1 |

Versión inglesa revisada: mismas cifras, sin texto en español.

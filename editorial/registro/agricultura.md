# A12. Agricultura y alimentación (18 de diciembre de 2026)

Artículo del viernes 18 de diciembre, preparado por la tarea semanal en la nube. Orden del calendario: a10 (dinero), a01, a02, a03, a04, a05, a06, a07, a08 y a09 ya tienen su tema en `main`. Se descarta a11 («La agenda Draghi, sector a sector») porque su ángulo (índice de EPIC por sector y por dirección general) ya está publicado en el análisis AN02. Primera entrada pendiente: a12. No hay pull request de una rama `editorial/a12` ni página `/es/agricultura/` publicada.

## Guion

1. ¿Cuánto pesa el campo en el empleo y en la economía de la UE frente a EE. UU. y China, y qué ha cambiado desde 2000? → G1
2. ¿Produce la tierra europea tanto como la de EE. UU. y China? → G2
3. ¿Por qué se encareció la comida: subieron antes los precios que cobran los agricultores, sus costes o los precios en la tienda? → E1 (explicativo: relación entre precios agrarios, costes y precios de consumo)
4. ¿Qué parte de lo que gana el campo son ayudas públicas, y en qué países pesan más? → E2 (explicativo: composición de la renta agraria)
5. ¿Qué ha decidido la UE? → ficha del Reglamento (UE) 2021/2115 de los planes estratégicos de la PAC
6. ¿Cuánta tierra se cultiva en ecológico en cada país, frente al 25 % que la Comisión quiere para 2030? → D1
7. ¿Ha mejorado la renta de quien trabaja en el campo en cada país? → D2

## Inventario de fuentes consideradas

| Fuente | Pregunta | Uso |
|---|---|---|
| Banco Mundial SL.AGR.EMPL.ZS (empleo en agricultura, % del total, estimaciones de la OIT) | 1 | G1 |
| Banco Mundial NV.AGR.TOTL.ZS (valor añadido de agricultura, silvicultura y pesca, % del PIB) | 1 | Nota de G1 (EE. UU. llega ahora a 2024, no a 2021 como decía el calendario) |
| Banco Mundial AG.YLD.CREL.KG (rendimiento de los cereales, kg por hectárea, FAO) | 2 | G2 |
| Eurostat aact_eaa05 (índices de precios de la producción y de los insumos agrarios) | 3 | E1 |
| Eurostat prc_hicp_aind (IPCA, coicop CP00 y CP011) | 3 | E1 |
| Eurostat aact_eaa01 (cuentas económicas de la agricultura a precios corrientes: subvenciones y renta de los factores) | 4 | E2 |
| Eurostat aact_eaa06 (renta real de los factores por unidad de trabajo anual) | 7 | D2 |
| Eurostat sdg_02_40 (superficie de agricultura ecológica, % de la SAU) | 6 | D1 |
| Eurostat org_cropar (superficie ecológica por cultivo) | 6 | Descartada: no tiene datos más recientes para Austria, Grecia ni la UE que sdg_02_40 |
| Eurostat prc_hicp_aind por país (inflación de los alimentos país a país) | 3 | Descartada: E1 explica el mecanismo con la UE; el ranking por país repetiría niveles sin explicar |
| Eurostat aact_eaa06, índice B (renta empresarial por UTA no asalariada) | 7 | Descartada: el indicador A cubre a todos los que trabajan, asalariados o no, y es el que usa la Comisión |
| Eurostat env_air_gge (emisiones de la agricultura) | — | Descartada: Transporte ya cuenta que la agricultura emite menos que en 1990 y el artículo se centra en producción, precios y renta |
| OCDE Agricultural Policy Monitoring (estimación de ayuda al productor, PSE) | 4 | Descartada: no hay lector configurado para ese flujo y E2 responde con las cuentas de Eurostat |
| EUR-Lex: Reglamento (UE) 2021/2115 y modificaciones 2024/1468 y 2025/2649 | 5 | Ficha |
| Comisión Europea, COM(2020) 381, estrategia «De la granja a la mesa» | 6 | Ficha y D1 (objetivo del 25 %) |

## Solapes con lo publicado

`revisar.py solapes` con aact_eaa06, sdg_02_40, prc_hicp_aind, SL.AGR.EMPL.ZS, NV.AGR.TOTL.ZS, AG.YLD.CREL.KG, aact_eaa01 y las palabras «agric», «agrar», «aliment», «ecol», «cereal», «PAC», «renta»: ningún gráfico publicado usa estos datasets. Las coincidencias de «renta» (Finanzas, Productividad, Vivienda) y de «PAC» (subcadenas en Dinero, Finanzas y Sanidad) son de otros temas. En los textos, Transporte cita que la agricultura emite menos que en 1990: no se repite. Vivienda y la nota N01 cuentan la inflación general frente a la vivienda: E1 compara la de los alimentos con los precios agrarios, y se enlaza Vivienda (N01) solo como contexto de inflación, no con su cifra.

## Verificación

| Cifra del texto | Valor en el JSON o la fuente | Gráfico o fuente |
|---|---|---|
| Empleo agrario 2025: UE 3,2 %, EE. UU. 1,5 %, China 21,7 % (titular, entradillas y texto) | 3,2; 1,5; 21,7 | AG-G1 |
| «Más de uno de cada cinco» en China; UE «más del doble» que EE. UU. | 21,7 > 20; 3,2 / 1,5 = 2,13 | AG-G1 |
| UE 7,8 % en 2000, «menos de la mitad» ahora; China 50 % en 2000 | 7,8 (3,2 < 3,9); 50,0 | AG-G1 |
| Valor añadido agrario: UE 1,6 % del PIB (2025), EE. UU. 0,9 % (2024), China 6,7 % (2025) | gdp_share | AG-G1 (nota) |
| Cereal: UE 5,33 t/ha (2023), 4,4 (2000), máximo 5,66 (2021), 5,26 (2022); EE. UU. 8,41 y China 6,5 (2024) | 5,33; 4,4; 5,66 máximo de la serie; 5,26; 8,41; 6,5 | AG-G2 |
| China por encima de la UE en todos los años con dato salvo 2004 | 23 de 24 años; la UE solo supera a China en 2004 | AG-G2 |
| Precios agrarios +32,8 % de 2020 a 2022; alimentos en la tienda +13,9 % (titular) | FARM 2022 132,8; FOOD 2022 113,9 | AG-E1 |
| Insumos +37,3 % (2022), fertilizantes +129,7 %, energía +83,4 %; insumos +25 % en 2025 | INPUT 137,3 (máximo de la serie); aact_eaa05 AM203000 229,69 y AM202000 183,41 (nota); INPUT 2025 125,0 | AG-E1 |
| Alimentos +28,3 % (2023) y +34,6 % (2025); agricultores +33,9 %; IPCA total +25,6 % (2025) | FOOD 128,3 y 134,6; FARM 133,9; ALL 125,6 | AG-E1 |
| Subvenciones 26,6 % de la renta de los factores de la UE (2025), 58,3 mil millones de euros; 24 puntos de «otras subvenciones a la producción» y 2,6 de subvenciones a los productos | 26,6; (52.698 + 5.600,6) / 1000 = 58,3; parts 24,0 y 2,6 | AG-E2 |
| Finlandia 84,7 % (máximo); más de la mitad en seis países (Finlandia, Eslovaquia, Luxemburgo, Estonia, Letonia, Hungría) | 84,7; 59,1; 58,4; 57,5; 55; 53,2 | AG-E2 |
| Menos peso: Países Bajos 12,3, Chipre 14,7, Bélgica 15,9, Italia 16,4, España 17,6 | cinco valores más bajos | AG-E2 |
| Ecológico 2024: Estonia 22,6 %, Portugal 21,2 %, Italia 19,5 %; ninguno de 25 países llega al 25 % (titular) | valores ordenados; máximo 22,6 (assert) | AG-D1 |
| Austria 25,7 % en 2020 (el más alto de la UE ese año), sin dato desde entonces; Grecia sin dato desde 2021; UE 9,1 % en 2020 (estimado) | sdg_02_40: AT 25,69 (2020), EL 12,22 (2021), EU27_2020 9,1 «e» (2020) | AG-D1 (nota) |
| Polonia 4,9, Bulgaria 4, Malta 0,8: por debajo del 5 %; España y Eslovenia 11,9 | below5 = POL, BGR, MLT | AG-D1 |
| Renta real por UTA de la UE: 16.518 € (2015) y 23.739 € (2025), +43,7 % (titular) | 16518; 23739; change_pct 43,7 | AG-D2 |
| Ha subido en 26 de 27 países; Malta −40,4 % | down = [MLT]; change_pct −40,4 | AG-D2 |
| Dinamarca +185 %, 87.533 € (máximo); Rumanía 5.012 € (mínimo), +4 %; España 38.328 €, +18,6 % | change_pct y filas 2025 | AG-D2 |
| Primera estimación 2026: −14,8 % en la UE, bajadas en 22 países | estimate | AG-D2 (nota) |
| PAC: Reglamento 2021/2115 de 2 de diciembre de 2021, período 1/1/2023-31/12/2027; mínimos del 25 % de los pagos directos para ecorregímenes (art. 97), 10 % para la ayuda redistributiva (art. 98, con la excepción del art. 29.1) y 35 % del Feader para objetivos medioambientales y climáticos (art. 93) | Texto en español del DO L 435 de 6/12/2021 (Cellar) | Ficha |
| Modificaciones: Reglamento 2024/1468 (14/05/2024) y 2025/2649 (19/12/2025), sobre condicionalidad y controles, entre otras cosas | Títulos en el DO; ninguno contiene cambios a los artículos 93, 97 o 98 (búsqueda en el texto) | Ficha |
| Objetivo de al menos el 25 % de las tierras agrícolas de la UE en ecológico en 2030 | COM(2020) 381, apartado 2.1 (texto en español) | Ficha y AG-D1 |

## Filtros

| Gráfico | Consulta (filtros) | Lo que dice el subtítulo | ¿Coinciden? |
|---|---|---|---|
| AG-G1 | Banco Mundial SL.AGR.EMPL.ZS, EUU/USA/CHN, 2000-2025 | Empleo en agricultura, silvicultura y pesca, % del empleo total, 2000-2025 | Sí |
| AG-G2 | Banco Mundial AG.YLD.CREL.KG, EUU/USA/CHN, 2000-2024, pasado a toneladas | Rendimiento de los cereales, t por hectárea cosechada, 2000-2024 (UE hasta 2023) | Sí |
| AG-E1 | aact_eaa05 EU27_2020, p_adj NP, unit I20, AM160000 PRD_PP (producción, precio al productor) y AM200000 PRD_BP (consumos intermedios); prc_hicp_aind EU27_2020 INX_A_AVG CP011 y CP00, rebasados a 2020 | Índices de precios nominales en la UE, 2020 = 100, 2015-2025 | Sí |
| AG-E2 | aact_eaa01 MIO_EUR: PRD_BP AM310000 + SUB AM180000, dividido por PRD_BP AM320000, 2025 | Subvenciones a la producción y a los productos, % de la renta de los factores, 2025 | Sí |
| AG-D1 | sdg_02_40 PC_UAA (UAAXK0000, TOTAL: certificada y en conversión), 2024 | Superficie ecológica certificada o en conversión, % de la SAU, 2024 | Sí |
| AG-D2 | aact_eaa06 RFI_AWU_CLV, CLV20_EUR_AWU, 2015 y 2025 (2026 solo en la nota) | Renta real de los factores por UTA, euros a precios de 2020, 2015 y 2025 | Sí |

Cifras repetidas entre miradas: «25 %» aparece en Elige (ficha: 25 % de los pagos directos a ecorregímenes, y objetivo ecológico) y en Dentro (objetivo ecológico). Es un dato de contexto (objetivo), no un hallazgo. «26,6 %» está en el titular de E2 y se repite en la ficha de la misma mirada como comparación. El total europeo de superficie ecológica (9,1 % en 2020) solo está en la ficha y en una nota de D1.

## Autoevaluación (paso 7b, artículos)

- [x] Cada pregunta del guion tiene su gráfico o su párrafo con fuente: 1 G1 (y nota de PIB), 2 G2, 3 E1, 4 E2, 5 ficha, 6 D1, 7 D2.
- [x] Ningún hallazgo se repite en dos miradas ni en otra pieza publicada, y ninguna cifra de titular está en dos gráficos. Ningún gráfico publicado usa estos datasets; la emisión del campo que cita Transporte no se repite.
- [x] Ningún titular pasa de 110 caracteres (en los dos idiomas): el más largo tiene 109. La primera nota de cada gráfico dice qué se mide.
- [x] Dos gráficos explicativos o más: E1 (relación entre los precios que cobran los agricultores, sus costes y los precios de los alimentos en la tienda) y E2 (composición de la renta agraria: parte que son subvenciones, separando las ligadas y no ligadas a la producción).
- [x] Ficha de política con enlace oficial: Reglamento (UE) 2021/2115 y sus modificaciones de 2024 y 2025 (EUR-Lex), y la estrategia «De la granja a la mesa».
- [x] Párrafo de "Lo que no dicen estos datos".
- [x] Enlace a otra pieza publicada en el texto: Energía (Elige).
- [x] Los filtros de cada consulta coinciden con los subtítulos y las notas.
- [x] Las notas de los gráficos no repiten el texto: definen los índices, la renta de los factores y la UTA, y dan huecos y avisos de Eurostat.
- [x] Tres cosas que aprende un lector que sigue la prensa: 1) en 2022 lo que cobraban los agricultores europeos subió un 32,8 % sobre 2020, más del doble que los alimentos en la tienda (13,9 %), pero en 2025 la subida acumulada de la tienda (34,6 %) ya era algo mayor; 2) las subvenciones son el 26,6 % de la renta agraria de la UE, y en Finlandia, el 84,7 %; 3) la renta real por trabajador del campo ha subido un 43,7 % desde 2015 en la UE, pero la primera estimación de 2026 apunta a una caída del 14,8 %.

Comparada con `empleo.ts` de España en datos, esta pieza tiene ficha con enlace oficial y párrafo de límites, pero no cita evaluaciones independientes de la PAC (Tribunal de Cuentas Europeo, OCDE): no se han podido leer en esta ejecución y no se usan. No es obligatorio porque hay ficha.

## Límites

- EUR-Lex no responde desde el entorno de esta ejecución (comprobación antibots, código 202): los textos del Reglamento 2021/2115, de sus modificaciones y de COM(2020) 381 se leyeron en el Cellar de la Oficina de Publicaciones. Los enlaces de `sources` apuntan a EUR-Lex por su número CELEX.
- La superficie ecológica no tiene dato de Austria desde 2020, de Grecia desde 2021 ni total de la UE desde 2020. El salto de Portugal (del 7,4 % en 2019 al 22,5 % en 2023) es una estimación de Eurostat y se avisa en la nota.
- El calendario decía que el valor añadido agrario de EE. UU. llegaba a 2021: ahora el Banco Mundial lo da hasta 2024, que es el año que se usa.
- La renta agraria de 2026 es una primera estimación de Eurostat (marcada «e»): solo se cita en la nota y en el texto, no en el gráfico.
- El calendario proponía también la renta agraria «por país» en Elige; se ha llevado a Dentro (D2) para no contar la renta dos veces, y Elige mide en su lugar el peso de las subvenciones.

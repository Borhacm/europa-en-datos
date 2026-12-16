# B6: titulares acortados (4 de diciembre de 2026)

Regla nueva del MANUAL: el titular tiene como mucho 110 caracteres. Se reescriben los que pasaban de 150 en español o en inglés. No cambia ningún dato ni se añade ninguna cifra: lo que sale del titular pasa al subtítulo (en `ede3`, la definición del nivel). Comprobado con un script que todas las cifras del titular y del subtítulo nuevos estaban ya en el titular o el subtítulo anteriores, y el texto del pipeline se ha cambiado igual que el JSON.

| Gráfico | Titular anterior (es) | Titular nuevo (es) | Lo que pasa al subtítulo |
|---|---|---|---|
| `dme2-permisos-motivo` | Uno de cada tres primeros permisos de residencia de la UE se da por trabajo (33,6 %) y el 28,1 %, por motivos familiares; en 10 países, el trabajo supera la mitad (162) | Uno de cada tres primeros permisos de residencia de la UE se da por trabajo (33,6 %) y el 28,1 %, por familia (109) | En 10 países, el trabajo supera la mitad |
| `edd2-ctim-paises` | El 27,1 % de los universitarios de la UE estudia una carrera CTIM, frente al 32 % fijado para 2030; las mujeres son el 32,2 % y ningún país llega a dos de cada cinco (165) | El 27,1 % de los universitarios de la UE estudia una carrera CTIM, frente al 32 % fijado para 2030 (98) | Las mujeres son el 32,2 % de los estudiantes CTIM; ningún país llega a dos de cada cinco |
| `ede2-empleo-nivel` | En la UE trabaja el 88,4 % de los jóvenes con estudios superiores y el 56,5 % de los que no pasaron de la secundaria obligatoria; en Eslovaquia, la distancia es de 58 puntos (173) | Con título superior trabaja el 88,4 % de los jóvenes de la UE; con solo la secundaria obligatoria, el 56,5 % (108) | En Eslovaquia, la distancia es de 58 puntos |
| `eme2-motivos-temporales` | La mitad de los temporales de la UE lo son porque no encontraron un empleo fijo o porque el puesto solo se ofrecía así; en Alemania, el 40 % se está formando (157) | La mitad de los temporales de la UE no encontró un empleo fijo o solo se le ofrecía el puesto así (97) | En Alemania, el 40 % se está formando |
| `fpe1-impuestos` | La UE recauda en impuestos 13 puntos de PIB más que EE. UU.; la diferencia está en las cotizaciones sociales y los impuestos sobre el consumo, no en los de la renta (164) | La UE recauda en impuestos 13 puntos de PIB más que EE. UU.; la diferencia no está en los de la renta (101) | La diferencia está en las cotizaciones sociales y los impuestos sobre el consumo |

Los titulares de 111 a 150 caracteres quedan para revisarlos tema a tema: `npm run check` los lista.

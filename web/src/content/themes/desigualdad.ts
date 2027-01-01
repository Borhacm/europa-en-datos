import { p, type Theme } from "../../lib/content-types";

// Cifras comprobadas contra data/charts/ds*.json (Eurostat y Banco Mundial, descargados el 1 de enero de 2027). Ver editorial/registro/a14.md.
// Ficha: objetivo de pobreza del Plan de Acción del Pilar Europeo de Derechos Sociales (COM(2021) 102) y Recomendación (UE) 2021/1004 del Consejo
// (Garantía Infantil Europea), leídos en EUR-Lex; COM(2026) 538 y 539, en el registro del Consejo. Evidencia y citas en editorial/investigacion/a14.md.
const theme: Theme = {
  id: "desigualdad",
  code: "DS",
  slug: { es: "desigualdad", en: "inequality" },
  title: { es: "Desigualdad y pobreza", en: "Inequality and poverty" },
  status: "published",
  order: 17,
  published: "2027-01-01",
  dek: {
    es: "La renta se reparte de forma más igualitaria en la UE que en EE. UU. o China. Pero la UE va lenta en su objetivo de pobreza para 2030: con los datos de 2025 ha recorrido menos de una quinta parte del camino, y hay más niños en riesgo de pobreza o exclusión que en 2019. Dentro, el riesgo ha bajado desde 2019 en 18 de los 27 países.",
    en: "Income is shared out more equally in the EU than in the US or China. But the EU is moving slowly on its 2030 poverty target: on 2025 data it has covered less than a fifth of the way, and there are more children at risk of poverty or exclusion than in 2019. Within the EU, the risk has fallen since 2019 in 18 of the 27 countries.",
  },
  lenses: {
    gigantes: {
      lede: {
        es: "Con el índice de Gini, la UE es bastante menos desigual que EE. UU. y también menos que China. La diferencia está sobre todo abajo: el 40 % con menos renta se lleva en la UE una parte del pastel mucho mayor que en EE. UU.",
        en: "On the Gini index, the EU is considerably less unequal than the US and also less than China. The difference lies mostly at the bottom: the poorest 40% get a much bigger slice of the pie in the EU than in the US.",
      },
      body: [
        p(
          "El índice de Gini resume en una cifra cómo se reparte la renta: 0 si todos tuvieran la misma y 100 si una sola persona lo tuviera todo. En 2025, en la UE, era de 29,2, y apenas se ha movido desde 2010 (30,2). Según el Banco Mundial, en EE. UU. era de 41,8 en 2024, y no ha bajado de 39,7 en ningún año desde 2010. China ha pasado de 43,7 en 2010 a 36 en 2022, su último dato. Las fuentes no miden exactamente lo mismo: para Alemania en 2022, el Banco Mundial da un Gini de 33,7 y Eurostat, de 29. La distancia entre la UE y EE. UU. es algo menor de lo que sugiere el gráfico, pero no desaparece.",
          "The Gini index sums up in a single figure how income is shared: 0 if everyone had the same and 100 if a single person had everything. In 2025, in the EU, it stood at 29.2, barely changed since 2010 (30.2). According to the World Bank, the US figure was 41.8 in 2024, and it has not fallen below 39.7 in any year since 2010. China has gone from 43.7 in 2010 to 36 in 2022, its latest figure. The sources do not measure exactly the same thing: for Germany in 2022, the World Bank gives a Gini of 33.7 and Eurostat 29. The gap between the EU and the US is somewhat smaller than the chart suggests, but it does not disappear.",
        ),
        { fig: "dsg1-gini-bloques", code: "G1" },
        p(
          "Otra forma de verlo es qué parte de toda la renta recibe cada grupo. En la UE, el 40 % de la población con menos renta recibe el 21,9 %, casi tanto como el 10 % con más renta (23,2 %). En EE. UU., el 40 % con menos renta recibe el 15,1 %, y el 10 % con más, el 30,7 %: el doble. China queda en medio (18,7 % y 28,4 %). ¿Por qué? Un estudio de Blanchet, Chancel y Gethin publicado en 2022, con datos de 1980 a 2017, concluye que la menor desigualdad de Europa no se explica por impuestos y prestaciones más redistributivos, sino por cómo se reparte la renta antes de ellos: contando los impuestos indirectos y los servicios públicos en especie, EE. UU. redistribuye hacia las rentas bajas una parte mayor de su renta nacional que cualquier país europeo. La respuesta depende de qué se cuente: los estudios con encuestas de hogares, como uno de la OCDE de 2017, miden solo los impuestos directos, las cotizaciones y las prestaciones en efectivo, y no ven los servicios gratuitos.",
          "Another way to look at it is what share of all income each group receives. In the EU, the 40% of the population with the lowest income receive 21.9%, almost as much as the top 10% (23.2%). In the US, the bottom 40% receive 15.1% and the top 10% get 30.7%: twice as much. China sits in between (18.7% and 28.4%). Why? A study by Blanchet, Chancel and Gethin published in 2022, with data from 1980 to 2017, concludes that Europe's lower inequality is not explained by more redistributive taxes and benefits, but by how income is shared before them: counting indirect taxes and in-kind public services, the US redistributes a larger share of its national income to low-income groups than any European country. The answer depends on what is counted: studies based on household surveys, such as an OECD paper from 2017, measure only direct taxes, social contributions and cash benefits, and do not capture free services.",
        ),
        { fig: "dsg2-reparto-renta", code: "G2" },
      ],
    },
    elige: {
      lede: {
        es: "La UE se ha comprometido a reducir para 2030 en 15 millones las personas en riesgo de pobreza o exclusión social respecto a 2019, 5 millones de ellas menores. Con los datos de 2025, ha recorrido menos de una quinta parte del camino, y entre los niños no ha avanzado.",
        en: "The EU has committed to cutting the number of people at risk of poverty or social exclusion by 15 million from 2019 to 2030, 5 million of them children. On 2025 data, it has covered less than a fifth of the way, and for children it has made no progress.",
      },
      body: [
        p(
          "En 2025 había en la UE 92,7 millones de personas en riesgo de pobreza o exclusión social: 2,8 millones menos que en 2019 (95,5 millones). Para cumplir el objetivo, la cifra tendría que bajar a unos 80,5 millones en 2030. Entre los menores de 18 años no ha bajado: eran 19,1 millones en 2019 y 19,3 en 2025, cuando el objetivo es llegar a 14,1 millones. La propia Comisión lo reconoció en mayo de 2026: los avances hacia el objetivo infantil «se han estancado».",
          "In 2025 there were 92.7 million people at risk of poverty or social exclusion in the EU: 2.8 million fewer than in 2019 (95.5 million). To meet the target, the figure would have to fall to about 80.5 million by 2030. Among under-18s it has not fallen: there were 19.1 million in 2019 and 19.3 million in 2025, while the goal is to reach 14.1 million. The Commission itself acknowledged this in May 2026: progress towards the child target «has stalled».",
        ),
        { fig: "dse1-objetivo-2030", code: "E1" },
        { h: { es: "La ficha: el objetivo de 2030 y la Garantía Infantil Europea", en: "The policy card: the 2030 target and the European Child Guarantee" }, id: "ficha-garantia-infantil" },
        { steps: [
          { title: { es: "Qué es.", en: "What it is." },
            text: { es: "El objetivo de reducir en al menos 15 millones las personas en riesgo de pobreza o exclusión social, 5 millones de ellas menores, lo propuso la Comisión en el Plan de Acción del Pilar Europeo de Derechos Sociales. Para los niños, la UE aprobó la Garantía Infantil Europea: recomienda a los países asegurar a los niños necesitados acceso efectivo y gratuito a la educación infantil, la escuela, una comida sana como mínimo cada día de escuela y la sanidad, y acceso efectivo a una alimentación sana y a una vivienda adecuada.",
                    en: "The target of cutting the number of people at risk of poverty or social exclusion by at least 15 million, 5 million of them children, was proposed by the Commission in the European Pillar of Social Rights Action Plan. For children, the EU adopted the European Child Guarantee: it recommends that countries guarantee children in need effective and free access to early childhood education, school, at least one healthy meal each school day and healthcare, and effective access to healthy food and adequate housing." } },
          { title: { es: "Quién y cuándo.", en: "Who and when." },
            text: { es: "La Comisión presentó el Plan de Acción el 4 de marzo de 2021, y el Consejo aprobó la Garantía Infantil el 14 de junio de 2021. Es una recomendación, no una ley: no obliga a los países. Cada uno debía presentar en nueve meses un plan de acción hasta 2030 e informar cada dos años. En mayo de 2026, la Comisión presentó la primera Estrategia de la UE de Lucha contra la Pobreza, con el objetivo de contribuir a erradicarla en 2050, y propuso reforzar la Garantía Infantil.",
                    en: "The Commission presented the Action Plan on 4 March 2021, and the Council adopted the Child Guarantee on 14 June 2021. It is a recommendation, not a law: it does not bind countries. Each had nine months to submit an action plan up to 2030 and must report every two years. In May 2026, the Commission presented the first EU Anti-Poverty Strategy, aiming to help eradicate poverty by 2050, and proposed strengthening the Child Guarantee." } },
          { title: { es: "Qué debería pasar.", en: "What should happen." },
            text: { es: "Que en 2030 haya 15 millones de personas menos en riesgo que en 2019, 5 millones de ellas menores. Según la Comisión, todos los países tienen ya su plan y su coordinador nacional, y la participación en la educación infantil de los niños en situación de pobreza ha subido 2 puntos. La Comisión no separa cuánto de eso se debe a la Garantía y cuánto a otras políticas.",
                    en: "That by 2030 there will be 15 million fewer people at risk than in 2019, 5 million of them children. According to the Commission, every country now has its plan and its national coordinator, and the participation of children in poverty in early childhood education has risen by 2 points. The Commission does not separate how much of that is due to the Guarantee and how much to other policies." } },
          { title: { es: "Con qué lo comparamos.", en: "What we compare it with." },
            text: { es: "Con el gráfico E1: el número de menores en riesgo es hoy algo mayor que en 2019. El Tribunal de Cuentas Europeo ya advirtió en 2020, antes de la Garantía, que la falta de información hacía «difícil, si no imposible» evaluar lo que aportaba la UE contra la pobreza infantil. El Plan de Acción partía de unos 91 millones de personas en riesgo en 2019; la serie actual de Eurostat, que es la del gráfico, da 95,5 millones para ese año.",
                    en: "With chart E1: the number of children at risk is now slightly higher than in 2019. The European Court of Auditors warned in 2020, before the Guarantee, that the lack of information made it «difficult, if not impossible» to assess what the EU contributed against child poverty. The Action Plan started from about 91 million people at risk in 2019; Eurostat's current series, the one in the chart, gives 95.5 million for that year." } },
        ] },
        p(
          "El indicador junta tres situaciones distintas: tener una renta por debajo del 60 % de la mediana del país, sufrir carencia material y social severa (no poder pagar al menos 7 de 13 gastos básicos) o vivir en un hogar en el que apenas se trabaja. En 2025, el 50,6 % de las personas en riesgo en la UE solo tenía una renta baja; el 12,4 %, solo carencia material, y el 7,8 %, solo un hogar con muy poco trabajo. El 29,1 % sufría dos o tres a la vez. En España, el 51,3 % solo tenía una renta baja. Cuánta pobreza evitan las prestaciones sociales se cuenta en el tema de libertades y bienestar, y cuántos trabajadores son pobres, en el de salarios.",
          "The indicator combines three different situations: income below 60% of the national median, severe material and social deprivation (being unable to afford at least 7 of 13 basic items) or living in a household where almost no one works. In 2025, 50.6% of people at risk in the EU had only low income; 12.4% only material deprivation, and 7.8% only a household with very little work. 29.1% faced two or three at once. In Spain, 51.3% had only low income. How much poverty social benefits prevent is covered in the freedoms and well-being topic, and how many workers are poor, in the wages topic.",
        ),
        { fig: "dse2-combinaciones", code: "E2" },
        { see: { es: "Salarios y salario mínimo: quién está en riesgo de pobreza aunque trabaje", en: "Wages and minimum wages: who is at risk of poverty despite working" }, href: { es: "/es/salarios/", en: "/en/wages/" } },
      ],
    },
    dentro: {
      lede: {
        es: "Desde 2019, el riesgo de pobreza o exclusión ha bajado en 18 países y ha subido en 8. Bulgaria sigue a la cabeza y Chequia, a la cola. La distancia entre las rentas altas y las bajas va de 6,94 veces en Bulgaria a 3,25 en Bélgica.",
        en: "Since 2019, the risk of poverty or exclusion has fallen in 18 countries and risen in 8. Bulgaria is still at the top and Czechia at the bottom. The gap between high and low incomes ranges from 6.94 times in Bulgaria to 3.25 in Belgium.",
      },
      body: [
        p(
          "En 2025, el 29 % de la población de Bulgaria estaba en riesgo de pobreza o exclusión social, el porcentaje más alto de la UE; en Chequia, el 11,5 %, el más bajo. Desde 2019, la tasa ha bajado en 18 países. Rumanía es donde más: del 36,1 % al 27,4 %. También ha bajado en Italia (del 24,6 % al 22,6 %), Polonia (del 17,9 % al 15 %) y España, aunque poco (del 26,2 % al 25,7 %). Ha subido en 8, sobre todo en Finlandia (del 14,5 % al 17,2 %), y no ha cambiado en Alemania. En varios países hay cambios en la encuesta que pueden explicar parte del movimiento. Cuántas personas en riesgo de pobreza no pueden calentar su casa se cuenta en la nota N11.",
          "In 2025, 29% of Bulgaria's population was at risk of poverty or social exclusion, the highest share in the EU; in Czechia, 11.5%, the lowest. Since 2019, the rate has fallen in 18 countries. Romania saw the biggest drop: from 36.1% to 27.4%. It has also fallen in Italy (from 24.6% to 22.6%), Poland (from 17.9% to 15%) and Spain, though only slightly (from 26.2% to 25.7%). It has risen in 8, especially Finland (from 14.5% to 17.2%), and is unchanged in Germany. In several countries, changes to the survey may explain part of the movement. How many people at risk of poverty cannot keep their home warm is covered in note N11.",
        ),
        { fig: "dsd1-arope-paises", code: "D1" },
        { see: { es: "Nota N11: no poder calentar la casa es más frecuente que en 2021 en 19 de los 27 países", en: "Note N11: being unable to keep the home warm is more common than in 2021 in 19 of the 27 countries" }, href: { es: "/es/notas/no-poder-calentar-la-casa/", en: "/en/notes/unable-to-keep-home-warm/" } },
        p(
          "La ratio S80/S20 compara la renta del 20 % de la población con más renta con la del 20 % con menos. En 2025, en Bulgaria, la de los primeros era 6,94 veces la de los segundos; le siguen Letonia (6,68) y Lituania (6,54). En el otro extremo, Bélgica (3,25), Eslovaquia (3,27) y Chequia (3,34). En la UE, 4,62, frente a 4,74 en 2022. Desde entonces ha bajado en 12 países y ha subido en 14. El mayor cambio es el de Rumanía, de 6 a 4,37: ha pasado de estar entre los más desiguales a quedar por debajo de la media. España, con 5,24, está entre los más desiguales, aunque ha bajado desde 5,63.",
          "The S80/S20 ratio compares the income of the 20% of the population with the highest income with that of the 20% with the lowest. In 2025, in Bulgaria, the former had 6.94 times the income of the latter; next come Latvia (6.68) and Lithuania (6.54). At the other end are Belgium (3.25), Slovakia (3.27) and Czechia (3.34). In the EU, 4.62, against 4.74 in 2022. Since then it has fallen in 12 countries and risen in 14. The biggest change is Romania's, from 6 to 4.37: it has gone from being among the most unequal to below the average. Spain, at 5.24, is among the most unequal, although it has fallen from 5.63.",
        ),
        { fig: "dsd2-s80s20", code: "D2" },
        p(
          "Lo que no dicen estos datos. El riesgo de pobreza se mide frente a la renta mediana de cada país: una persona en riesgo en Luxemburgo puede tener más renta que una que no lo está en Bulgaria, y si suben todas las rentas, la tasa puede no moverse. Las encuestas recogen mal las rentas más altas y no cuentan los servicios públicos gratuitos, así que subestiman la desigualdad y no miden toda la redistribución. Las cifras de EE. UU. y China salen del Banco Mundial, con otra forma de medir la renta, y no se pueden restar con decimales de las de la UE. Los datos de renta se refieren al año anterior a la encuesta, y algunos países han cambiado su encuesta en estos años. Nada de esto permite atribuir a un gobierno, a la Garantía Infantil o a una prestación concreta que la pobreza suba o baje.",
          "What these data do not say. The risk of poverty is measured against each country's median income: a person at risk in Luxembourg may have more income than someone who is not at risk in Bulgaria, and if all incomes rise, the rate may not move. Surveys capture top incomes poorly and do not count free public services, so they underestimate inequality and do not measure all redistribution. The figures for the US and China come from the World Bank, with a different way of measuring income, and cannot be subtracted to the decimal from the EU's. Income data refer to the year before the survey, and some countries have changed their survey in these years. None of this allows a rise or fall in poverty to be attributed to a government, to the Child Guarantee or to a specific benefit.",
        ),
      ],
    },
  },
  sources: [
    { name: "Comisión Europea, COM(2021) 102 final, Plan de Acción del Pilar Europeo de Derechos Sociales (4 de marzo de 2021)", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:52021DC0102" },
    { name: "Recomendación (UE) 2021/1004 del Consejo, de 14 de junio de 2021, por la que se establece una Garantía Infantil Europea", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32021H1004" },
    { name: "Comisión Europea, COM(2026) 538, Estrategia de la UE de Lucha contra la Pobreza (6 de mayo de 2026)", url: "https://data.consilium.europa.eu/doc/document/ST-9061-2026-INIT/es/pdf" },
    { name: "Comisión Europea, COM(2026) 539, Romper el ciclo de la pobreza infantil: reforzar la Garantía Infantil Europea (6 de mayo de 2026)", url: "https://data.consilium.europa.eu/doc/document/ST-9079-2026-INIT/es/pdf" },
    { name: "Tribunal de Cuentas Europeo, Informe Especial 20/2020, «Combatir la pobreza infantil: se requiere orientar mejor el apoyo de la Comisión»", url: "https://op.europa.eu/webpub/eca/special-reports/child-poverty-20-2020/es/index.html" },
    { name: "Blanchet, Chancel y Gethin (2022), «Why Is Europe More Equal than the United States?», American Economic Journal: Applied Economics, 14(4)", url: "https://www.aeaweb.org/articles?id=10.1257/app.20200703" },
    { name: "Causa y Hermansen (2017), «Income redistribution through taxes and transfers across OECD countries», OECD Economics Department Working Papers n.º 1453", url: "https://econpapers.repec.org/RePEc:oec:ecoaaa:1453-en" },
  ],
};

export default theme;

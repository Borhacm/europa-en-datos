import { p, type Theme } from "../../lib/content-types";

// Cifras comprobadas contra data/charts/sl*.json (OCDE y Eurostat, descargados el 25 de diciembre de 2026). Ver editorial/registro/a13.md.
// Ficha: Directiva (UE) 2022/2041 (DO L 275 de 25/10/2022) y sentencia del Tribunal de Justicia de 11/11/2025, asunto C-19/23 (DO C/2026/132),
// leídas en el Cellar de la Oficina de Publicaciones. Evidencia y citas en editorial/investigacion/a13.md (uv run editorial/investigar.py a13).
const theme: Theme = {
  id: "salarios",
  code: "SL",
  slug: { es: "salarios", en: "wages" },
  title: { es: "Salarios y salario mínimo", en: "Wages and minimum wages" },
  status: "published",
  order: 16,
  published: "2026-12-25",
  dek: {
    es: "Solo en Luxemburgo se cobra de media más que en EE. UU. Desde 2000, los salarios reales han crecido menos que la productividad en EE. UU. y en 13 de los 22 países de la UE con datos; en los bálticos, mucho más. La UE pide desde 2022 salarios mínimos «adecuados», pero el Tribunal de Justicia anuló en 2025 los criterios obligatorios para fijarlos.",
    en: "Only in Luxembourg is average pay higher than in the US. Since 2000, real wages have grown less than productivity in the US and in 13 of the 22 EU countries with data; in the Baltic states, much more. Since 2022 the EU has asked for «adequate» minimum wages, but in 2025 the Court of Justice struck down the mandatory criteria for setting them.",
  },
  lenses: {
    gigantes: {
      lede: {
        es: "Medido en poder adquisitivo, el salario medio de EE. UU. solo lo supera Luxemburgo. Y allí, como en la mayoría de los países del oeste y del sur de la UE, los sueldos reales han crecido desde 2000 menos que lo que se produce por hora.",
        en: "Measured in purchasing power, only Luxembourg beats the US average wage. And there, as in most countries in the west and south of the EU, real pay has grown less since 2000 than output per hour.",
      },
      body: [
        p(
          "En 2025, un asalariado a tiempo completo cobró de media en EE. UU. 86.977 dólares al año, medidos en paridad de poder adquisitivo. De los 22 países de la UE con datos de la OCDE, solo Luxemburgo está por encima (98.530). Les siguen los Países Bajos (80.136), Bélgica (80.009) y Alemania (76.285, un 12 % menos que en EE. UU.). Francia está en 60.483, España en 57.779 e Italia en 53.864. Grecia cierra la lista con 32.412, el 37 % del salario medio estadounidense. China no está: no es miembro de la OCDE y no hay una serie comparable.",
          "In 2025, a full-time employee in the US earned on average 86,977 dollars a year, measured at purchasing power parity. Of the 22 EU countries with OECD data, only Luxembourg is higher (98,530). Next come the Netherlands (80,136), Belgium (80,009) and Germany (76,285, 12% less than in the US). France stands at 60,483, Spain at 57,779 and Italy at 53,864. Greece is last with 32,412, 37% of the US average wage. China is not included: it is not an OECD member and there is no comparable series.",
        ),
        { fig: "slg1-salario-medio", code: "G1" },
        p(
          "Desde 2000, el salario medio real ha subido un 30 % en EE. UU., pero el PIB por hora trabajada, un 51 %. En la UE pasa lo mismo en 13 de los 22 países con datos, aunque en Dinamarca y Finlandia la distancia es de menos de dos puntos. En España, el salario real ha subido un 8 % y la productividad, un 19 %; en Alemania, un 19 % y un 22 %. En Italia, los dos índices están por debajo de 2000. En los países bálticos pasa lo contrario: en Lituania, el salario real se ha multiplicado por 3,1 y la productividad por 2,4. También han subido más los salarios en Hungría, Chequia, Eslovenia, Francia, Luxemburgo y Suecia. En Polonia y Eslovaquia, en cambio, se ha duplicado la productividad, pero no los salarios. Cómo ha evolucionado la productividad de cada país se cuenta en el tema de productividad.",
          "Since 2000, the real average wage has risen 30% in the US, but GDP per hour worked has risen 51%. In the EU the same is true in 13 of the 22 countries with data, although in Denmark and Finland the gap is under two points. In Spain, real wages have risen 8% and productivity 19%; in Germany, 19% and 22%. In Italy, both indices are below their 2000 level. In the Baltic states it is the other way round: in Lithuania, real wages have grown 3.1-fold and productivity 2.4-fold. Wages have also risen more in Hungary, Czechia, Slovenia, France, Luxembourg and Sweden. In Poland and Slovakia, by contrast, productivity has doubled, but wages have not. How each country's productivity has changed is covered in the productivity topic.",
        ),
        { fig: "slg2-salario-productividad", code: "G2" },
        { see: { es: "Productividad: cuánto se produce por hora en cada país y frente a EE. UU.", en: "Productivity: how much is produced per hour in each country and against the US" }, href: { es: "/es/productividad/", en: "/en/productivity/" } },
      ],
    },
    elige: {
      lede: {
        es: "La UE no fija un salario mínimo, pero desde 2022 pide que los que existen sean «adecuados». En 18 de los 20 países con datos, el mínimo está por debajo del 60 % del salario mediano que la directiva cita como referencia orientativa. Y trabajar no protege igual a todos de la pobreza.",
        en: "The EU does not set a minimum wage, but since 2022 it has asked for existing ones to be «adequate». In 18 of the 20 countries with data, the minimum is below the 60% of the median wage that the directive cites as an indicative reference. And work does not protect everyone from poverty equally.",
      },
      body: [
        p(
          "En 2025, el salario mínimo legal de Francia equivalía al 62,5 % del salario mediano de los trabajadores a tiempo completo, y el de Rumanía, al 60,5 %. Son los dos únicos países, de los 20 con datos de la OCDE, que llegan al 60 %. Les siguen Polonia (59,2 %), Portugal (58,9 %) y Eslovenia (58,5 %). España está en el 55,3 %, frente al 37,1 % de 2015. Alemania, en el 49,6 %, y Estonia, la última, en el 42,7 %. El salario mínimo federal de EE. UU. es el 24,1 % de su mediana, aunque muchos estados tienen uno más alto. Austria, Dinamarca, Finlandia, Italia y Suecia no tienen salario mínimo legal: los sueldos más bajos los fijan los convenios colectivos.",
          "In 2025, France's statutory minimum wage was 62.5% of the median wage of full-time workers, and Romania's 60.5%. They are the only two of the 20 countries with OECD data that reach 60%. Next come Poland (59.2%), Portugal (58.9%) and Slovenia (58.5%). Spain stands at 55.3%, up from 37.1% in 2015. Germany is at 49.6%, and Estonia, the lowest, at 42.7%. The US federal minimum wage is 24.1% of its median, although many states have a higher one. Austria, Denmark, Finland, Italy and Sweden have no statutory minimum wage: the lowest pay is set by collective agreements.",
        ),
        { fig: "sle1-minimo-mediana", code: "E1" },
        { h: { es: "La ficha: la directiva de salarios mínimos adecuados", en: "The policy card: the adequate minimum wages directive" }, id: "ficha-salarios-minimos" },
        { steps: [
          { title: { es: "Qué es.", en: "What it is." },
            text: { es: "La Directiva (UE) 2022/2041 sobre unos salarios mínimos adecuados no fija ninguna cifra. Pide a los países con salario mínimo legal que establezcan procedimientos para fijarlo y actualizarlo, de forma que sea adecuado, y a todos, que fomenten la negociación colectiva. Para medir si es adecuado, dice que los países «podrán utilizar» referencias orientativas como el 60 % del salario mediano bruto o el 50 % del salario medio bruto.",
                    en: "Directive (EU) 2022/2041 on adequate minimum wages does not set any figure. It asks countries with a statutory minimum wage to set up procedures for setting and updating it so that it is adequate, and all countries to promote collective bargaining. To assess adequacy, it says countries «may use» indicative reference values such as 60% of the gross median wage or 50% of the gross average wage." } },
          { title: { es: "Quién y cuándo.", en: "Who and when." },
            text: { es: "La aprobaron el Parlamento Europeo y el Consejo el 19 de octubre de 2022, y los países tenían de plazo hasta el 15 de noviembre de 2024 para aplicarla. Dinamarca, apoyada por Suecia, la recurrió. El 11 de noviembre de 2025, el Tribunal de Justicia anuló el apartado 2 del artículo 5, con los criterios que los países debían tener en cuenta para fijar el salario mínimo, y la regla que impedía que su indexación automática lo bajara. Mantuvo todo lo demás.",
                    en: "The European Parliament and the Council adopted it on 19 October 2022, and countries had until 15 November 2024 to apply it. Denmark, backed by Sweden, challenged it. On 11 November 2025, the Court of Justice annulled paragraph 2 of Article 5, with the criteria countries had to take into account when setting the minimum wage, and the rule preventing automatic indexation from lowering it. It upheld everything else." } },
          { title: { es: "Qué debería pasar.", en: "What should happen." },
            text: { es: "Los países donde los convenios colectivos cubren a menos del 80 % de los trabajadores deben elaborar un plan de acción para ampliar esa cobertura; no están obligados a alcanzar el 80 %. Según el primer informe de la Comisión, de julio de 2026, hay 18 países por debajo de ese umbral, y a 15 de junio de 2026 había recibido los planes de 12.",
                    en: "Countries where collective agreements cover less than 80% of workers must draw up an action plan to widen that coverage; they are not required to reach 80%. According to the Commission's first report, from July 2026, 18 countries are below that threshold, and by 15 June 2026 it had received plans from 12." } },
          { title: { es: "Con qué lo comparamos.", en: "What we compare it with." },
            text: { es: "Con el gráfico E1: con datos de la OCDE, dos países llegan en 2025 al 60 % del salario mediano. El informe de la Comisión cuenta seis en 2023, con los datos que envía cada país. Las cifras no se pueden mezclar: la OCDE compara con el salario de quienes trabajan a tiempo completo, que es más alto. Y como el 60 % es orientativo, no llegar a él no es incumplir la directiva.",
                    en: "With chart E1: on OECD data, two countries reach 60% of the median wage in 2025. The Commission's report counts six in 2023, using data sent by each country. The figures cannot be mixed: the OECD compares with the pay of full-time workers, which is higher. And since 60% is indicative, falling short of it does not breach the directive." } },
        ] },
        p(
          "Qué hace un salario mínimo más alto con el empleo es una de las preguntas más estudiadas de la economía, y los estudios de esta pieza se refieren a un solo país: Alemania, que lo introdujo en 2015. Un estudio publicado en 2022 en el Quarterly Journal of Economics concluye que subió los salarios sin reducir el empleo. Otros dos, que son documentos de trabajo, coinciden en que el empleo normal apenas cambió, pero encuentran una caída en los minijobs, los empleos marginales: uno la cifra en un 2,4 %, y el otro atribuye esa caída tanto a trabajadores que pasaron a un empleo normal como a otros que dejaron de trabajar. Lo que valió para Alemania no tiene por qué valer para cualquier nivel de salario mínimo.",
          "What a higher minimum wage does to employment is one of the most studied questions in economics, and the studies cited here concern a single country: Germany, which introduced one in 2015. A study published in 2022 in the Quarterly Journal of Economics concludes that it raised wages without reducing employment. Two others, both working papers, agree that regular employment barely changed, but find a fall in minijobs, marginal jobs: one puts it at 2.4%, and the other attributes the fall both to workers moving into regular jobs and to others leaving work. What held for Germany need not hold for any level of minimum wage.",
        ),
        p(
          "Tener trabajo no basta para no ser pobre, y el riesgo no es igual para todos. Se mide por la renta del hogar: está en riesgo quien vive con menos del 60 % de la renta mediana de su país. En 2025, en la UE, lo estaba el 19,7 % de los autónomos, el triple que entre los asalariados (6,5 %). Entre quienes trabajan a tiempo parcial, el 13,5 %, el doble que a tiempo completo (6,8 %). Y entre los asalariados con contrato temporal, el 12,9 %, frente al 5,2 % de los indefinidos. En España todos los grupos están por encima de la media: el 21,3 % de los autónomos y el 18,6 % de quienes trabajan a tiempo parcial. Por qué hay tantos temporales se cuenta en el tema de empleo.",
          "Having a job is not enough to avoid poverty, and the risk is not the same for everyone. It is measured by household income: people are at risk if they live on less than 60% of their country's median income. In 2025, in the EU, that was the case for 19.7% of the self-employed, three times the rate for employees (6.5%). Among part-time workers, 13.5%, twice the full-time rate (6.8%). And among employees on temporary contracts, 12.9%, against 5.2% for those on permanent ones. In Spain every group is above the average: 21.3% of the self-employed and 18.6% of part-time workers. Why there are so many temporary workers is covered in the jobs topic.",
        ),
        { fig: "sle2-pobreza-grupos", code: "E2" },
        { see: { es: "Empleo y jóvenes: tasa de empleo, contratos temporales y paro juvenil", en: "Jobs and young people: employment rate, temporary contracts and youth unemployment" }, href: { es: "/es/empleo/", en: "/en/jobs/" } },
      ],
    },
    dentro: {
      lede: {
        es: "En euros, el salario mínimo de Luxemburgo es más de cuatro veces el de Bulgaria. Descontados los precios de cada país, la distancia se reduce a la mitad. Y la parte de los trabajadores en riesgo de pobreza va del 3,1 % de Finlandia al 11,5 % de Bulgaria.",
        en: "In euros, Luxembourg's minimum wage is more than four times Bulgaria's. Once each country's prices are taken into account, the gap is halved. And the share of workers at risk of poverty ranges from 3.1% in Finland to 11.5% in Bulgaria.",
      },
      body: [
        p(
          "En el segundo semestre de 2026, el salario mínimo mensual bruto va de los 2.771 euros de Luxemburgo a los 620 de Bulgaria: 4,5 veces más. Con el estándar de poder adquisitivo, que descuenta el nivel de precios de cada país, el más alto es el de Alemania (2.164) y el más bajo, el de Estonia (935): 2,3 veces más. En 15 de los 22 países con salario mínimo legal, este vale más en poder adquisitivo que en euros, porque los precios están por debajo de la media de la UE. En España, 1.425 euros al mes (repartidas las catorce pagas en doce) y 1.556 en poder adquisitivo. El mínimo federal de EE. UU., 1.103 euros, compra menos que el de cualquier país de la UE: 834 en poder adquisitivo.",
          "In the second half of 2026, the gross monthly minimum wage ranges from 2,771 euros in Luxembourg to 620 in Bulgaria: 4.5 times as much. In purchasing power standards, which take out each country's price level, the highest is Germany's (2,164) and the lowest Estonia's (935): 2.3 times as much. In 15 of the 22 countries with a statutory minimum wage, it is worth more in purchasing power than in euros, because prices are below the EU average. In Spain, 1,425 euros a month (with the fourteen payments spread over twelve) and 1,556 in purchasing power. The US federal minimum, 1,103 euros, buys less than that of any EU country: 834 in purchasing power.",
        ),
        { fig: "sld1-minimo-euros-epa", code: "D1" },
        p(
          "En 2025, el 8,3 % de los ocupados de la UE estaba en riesgo de pobreza, frente al 9,1 % de 2019. Ha bajado en 14 países y ha subido en 12. Donde más se ha reducido es en Rumanía, del 15,7 % al 10,8 %. Bulgaria (11,5 %) y España (11,2 %) son hoy los países con más trabajadores en riesgo de pobreza; en España, en 2019, era el 12,7 %. En el otro extremo están Finlandia (3,1 %), Chequia (4 %) y Bélgica (4,1 %). Que la tasa baje no significa necesariamente que suban los sueldos más bajos: el umbral se mueve con la renta de cada país, y depende también de cuántas personas viven de cada salario.",
          "In 2025, 8.3% of people in work in the EU were at risk of poverty, against 9.1% in 2019. The rate has fallen in 14 countries and risen in 12. It fell most in Romania, from 15.7% to 10.8%. Bulgaria (11.5%) and Spain (11.2%) now have the highest shares of workers at risk of poverty; in Spain, the figure was 12.7% in 2019. At the other end are Finland (3.1%), Czechia (4%) and Belgium (4.1%). A falling rate does not necessarily mean that the lowest wages are rising: the threshold moves with each country's income, and it also depends on how many people live on each wage.",
        ),
        { fig: "sld2-pobreza-trabajadores", code: "D2" },
        { see: { es: "Libertades, bienestar y clima: cuánta pobreza evitan las prestaciones sociales", en: "Freedoms, well-being and climate: how much poverty social benefits prevent" }, href: { es: "/es/libertades/", en: "/en/freedoms/" } },
        p(
          "Lo que no dicen estos datos. No dicen cuánto cobra cada trabajador: el salario medio lo suben los sueldos más altos, y la OCDE no tiene datos de cinco países de la UE ni del conjunto de la Unión. La comparación entre salario y productividad no es una resta exacta: se miden con precios distintos y sobre poblaciones distintas, y no dice por sí sola cómo se reparte la renta entre trabajo y capital. El riesgo de pobreza mide la renta del hogar y no el sueldo, así que no permite atribuir a un salario mínimo que suba o baje. Las cifras del salario mínimo frente a la mediana cambian según la fuente: las de la OCDE no coinciden con las que los países envían a la Comisión. Y la evidencia sobre el efecto en el empleo citada aquí viene de un solo país, Alemania.",
          "What these data do not say. They do not say how much each worker earns: the average wage is pulled up by the highest pay, and the OECD has no data for five EU countries or for the Union as a whole. The comparison between wages and productivity is not an exact subtraction: they are measured with different prices and over different populations, and on its own it does not say how income is shared between labour and capital. The at-risk-of-poverty rate measures household income, not pay, so a rise or fall cannot be attributed to a minimum wage. Figures for the minimum wage relative to the median vary with the source: the OECD's do not match those countries send to the Commission. And the evidence on the employment effect cited here comes from a single country, Germany.",
        ),
      ],
    },
  },
  sources: [
    { name: "Directiva (UE) 2022/2041 del Parlamento Europeo y del Consejo, de 19 de octubre de 2022, sobre unos salarios mínimos adecuados en la Unión Europea", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32022L2041" },
    { name: "Tribunal de Justicia (Gran Sala), sentencia de 11 de noviembre de 2025, asunto C-19/23, Dinamarca contra Parlamento y Consejo (DO C/2026/132)", url: "https://eur-lex.europa.eu/eli/C/2026/132/oj" },
    { name: "Comisión Europea, COM(2026) 388, primer informe sobre la aplicación de la Directiva (UE) 2022/2041", url: "https://data.consilium.europa.eu/doc/document/ST-12198-2026-INIT/es/pdf" },
    { name: "Dustmann, Lindner, Schönberg, Umkehrer y vom Berge (2022), «Reallocation Effects of the Minimum Wage», Quarterly Journal of Economics, 137(1)", url: "https://ideas.repec.org/a/oup/qjecon/v137y2022i1p267-328..html" },
    { name: "Caliendo, Pestel y Olthaus (2023), «Long-Term Employment Effects of the Minimum Wage in Germany: New Data and Estimators»", url: "https://ar5iv.labs.arxiv.org/html/2310.15964" },
    { name: "Bossler, Liang y Schank (2024), «The Devil is in the Details: Heterogeneous Effects of the German Minimum Wage on Working Hours and Minijobs»", url: "https://arxiv.org/abs/2403.17206" },
  ],
};

export default theme;

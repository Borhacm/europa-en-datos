import { p, type Note } from "../../lib/content-types";

// Cifras comprobadas contra data/charts/n16-*.json (Eurostat edat_lfse_20, 15 a 29 años, 2025). Ver editorial/registro/n16.md.
// El tema Empleo ya da en su texto la tasa total de 2015 y 2025: esta nota cuenta el objetivo, mujeres y hombres, y parados frente a inactivos.
const note: Note = {
  id: "n16",
  code: "N16",
  slug: { es: "jovenes-ni-estudian-ni-trabajan", en: "young-people-neither-working-nor-studying" },
  title: {
    es: "Ocho países ya bajan del 9 % de jóvenes que ni estudian ni trabajan, el objetivo de la UE para 2030",
    en: "Eight countries are already below 9% of young people neither working nor studying, the EU's 2030 target",
  },
  dek: {
    es: "En 2025, el 11 % de los jóvenes de 15 a 29 años de la UE ni trabajaba ni estudiaba. Seis de cada diez no cuentan como parados: no buscan empleo o no pueden empezar a trabajar. Entre las mujeres, casi siete de cada diez.",
    en: "In 2025, 11% of young people aged 15 to 29 in the EU were neither working nor studying. Six in ten do not count as unemployed: they are not looking for work or cannot start. Among women, almost seven in ten.",
  },
  published: "2026-12-29",
  updated: "2026-12-29",
  lens: "dentro",
  theme: "empleo",
  body: [
    p("En 2025, el 11 % de los jóvenes de 15 a 29 años de la UE ni trabajaba ni recibía educación o formación. El Plan de Acción del Pilar Europeo de Derechos Sociales, de la Comisión Europea (2021), quiere bajarlo al 9 % en 2030 en la UE en conjunto. Ocho países ya están por debajo: los Países Bajos (5,3 %), Suecia (5,9 %), Eslovenia, Chequia, Portugal, Irlanda, Malta y Dinamarca (8,9 %). Luxemburgo está justo en el 9 %. España, con el 11,5 %, queda algo por encima de la media.",
      "In 2025, 11% of young people aged 15 to 29 in the EU were neither in employment nor in education or training. The European Commission's European Pillar of Social Rights Action Plan (2021) aims to bring that down to 9% by 2030 for the EU as a whole. Eight countries are already below it: the Netherlands (5.3%), Sweden (5.9%), Slovenia, Czechia, Portugal, Ireland, Malta and Denmark (8.9%). Luxembourg is exactly at 9%. Spain, at 11.5%, is slightly above the average."),
    p("Hay más mujeres que hombres en esta situación: el 12,1 % frente al 10 % en la UE, y la tasa de las mujeres es más alta en 22 de los 27 países. La mayor diferencia está en Rumanía (25 % frente a 13,8 %) y Chequia (11,9 % frente a 4,5 %). En Estonia, Finlandia, Bélgica, Portugal y Lituania es al revés.",
      "More women than men are in this situation: 12.1% against 10% in the EU, and the rate for women is higher in 22 of the 27 countries. The biggest gaps are in Romania (25% against 13.8%) and Czechia (11.9% against 4.5%). In Estonia, Finland, Belgium, Portugal and Lithuania it is the other way round."),
    { fig: "n16-ninis-paises", code: "1" },
    p("No estudiar ni trabajar no es lo mismo que estar en paro. En la UE, el 4,2 % de los jóvenes está parado y el 6,8 % es inactivo: no busca empleo o no puede empezar a trabajar. Así, el 61,8 % no cuenta como parado: el 69,4 % de las mujeres y el 53 % de los hombres. La diferencia entre unas y otros está en la inactividad: hay más hombres parados (4,7 % frente a 3,7 %), pero más mujeres inactivas (8,4 % frente a 5,3 %). En Bulgaria, el 81,9 % es inactivo. En España, el 48,7 %: con Portugal, Croacia y Suecia, es uno de los cuatro países donde son más los parados.",
      "Neither working nor studying is not the same as being unemployed. In the EU, 4.2% of young people are unemployed and 6.8% are inactive: not looking for work or unable to start. So 61.8% do not count as unemployed: 69.4% of women and 53% of men. The gap between them lies in inactivity: more men are unemployed (4.7% against 3.7%), but more women are inactive (8.4% against 5.3%). In Bulgaria, 81.9% are inactive. In Spain, 48.7%: along with Portugal, Croatia and Sweden, it is one of the four countries where the unemployed are the majority."),
    { fig: "n16-ninis-inactivos", code: "2" },
    p("Lo que no dicen estos datos. No dicen por qué un joven no busca trabajo: cuidar de hijos o familiares, una enfermedad, el desánimo o esperar a empezar unos estudios. Y basta un curso en las cuatro semanas anteriores para no contar. El objetivo es para la UE, no para cada país, y España y Francia usan una definición algo distinta de la común. La nota sobre el paro juvenil cuenta a los parados sobre todos los jóvenes, y el tema de empleo, cómo ha bajado esta tasa desde 2015.",
      "What these data do not say. They do not say why a young person is not looking for work: caring for children or relatives, illness, discouragement or waiting to start a course. And a single course in the previous four weeks is enough not to be counted. The target is for the EU, not for each country, and Spain and France use a definition slightly different from the common one. The note on youth unemployment counts the unemployed over all young people, and the jobs topic shows how this rate has fallen since 2015."),
    { see: { es: "Nota: el paro juvenil contado sobre todos los jóvenes", en: "Note: youth unemployment counted over all young people" }, href: { es: "/es/notas/paro-juvenil-todos-los-jovenes/", en: "/en/notes/youth-unemployment-all-young-people/" } },
    { see: { es: "Empleo y jóvenes: paro, temporalidad y emancipación", en: "Jobs and young people: unemployment, temporary work and leaving home" }, href: { es: "/es/empleo/", en: "/en/jobs/" } },
  ],
  sources: [
    { name: "Eurostat: jóvenes que ni trabajan ni reciben educación o formación, por sexo, edad y situación laboral (edat_lfse_20)", url: "https://ec.europa.eu/eurostat/databrowser/view/edat_lfse_20/default/table" },
    { name: "Comisión Europea: Plan de Acción del Pilar Europeo de Derechos Sociales (2021)", url: "https://ec.europa.eu/social/BlobServlet?docId=23696&langId=en" },
  ],
};

export default note;

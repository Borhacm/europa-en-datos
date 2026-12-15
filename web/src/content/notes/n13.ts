import { p, type Note } from "../../lib/content-types";

// Cifras comprobadas contra data/charts/n13-*.json (Eurostat lfsa_ehomp, 2022 y 2025). Ver editorial/registro/n13.md.
// El tema Empleo no publica el trabajo desde casa: esta nota lo enlaza sin repetir su paro juvenil ni su tasa de empleo.
const note: Note = {
  id: "n13",
  code: "N13",
  slug: { es: "trabajar-desde-casa", en: "working-from-home" },
  title: {
    es: "En los Países Bajos, el 56,1 % de los ocupados trabaja desde casa al menos a veces; en Rumanía, el 3,6 %",
    en: "In the Netherlands, 56.1% of employed people work from home at least sometimes; in Romania, 3.6%",
  },
  dek: {
    es: "En la UE, el 8,9 % de los ocupados de 20 a 64 años trabaja desde casa habitualmente y el 14,4 %, a veces. Desde 2022, lo primero ha bajado y lo segundo ha subido.",
    en: "In the EU, 8.9% of employed people aged 20 to 64 usually work from home and 14.4% do so sometimes. Since 2022, the first share has fallen and the second has risen.",
  },
  published: "2026-12-15",
  updated: "2026-12-15",
  lens: "dentro",
  theme: "empleo",
  body: [
    p("En 2025, el 23,3 % de los ocupados de 20 a 64 años de la UE trabajó desde casa al menos algunos días: el 8,9 % habitualmente, es decir, la mitad de los días o más, y el 14,4 % a veces. Las diferencias entre países son enormes. En los Países Bajos lo hace el 56,1 %, y en Suecia, Luxemburgo, Dinamarca y Finlandia, más del 42 %. En Rumanía es el 3,6 % y en Bulgaria, el 4 %. Grecia, Italia y Hungría también se quedan por debajo del 10 %.",
      "In 2025, 23.3% of employed people aged 20 to 64 in the EU worked from home on at least some days: 8.9% usually, meaning half of their working days or more, and 14.4% sometimes. The differences between countries are huge. In the Netherlands the share is 56.1%, and in Sweden, Luxembourg, Denmark and Finland it is above 42%. In Romania it is 3.6% and in Bulgaria 4%. Greece, Italy and Hungary are also below 10%."),
    p("Trabajar desde casa la mayor parte del tiempo es menos común. Finlandia (20,9 %) e Irlanda (19,8 %) destacan: en los demás países no pasa del 13,5 %. En España, el 15,8 % trabaja desde casa al menos a veces: el 8 % habitualmente y el 7,8 % a veces.",
      "Working from home most of the time is less common. Finland (20.9%) and Ireland (19.8%) stand out: in the other countries it is no higher than 13.5%. In Spain, 15.8% work from home at least sometimes: 8% usually and 7.8% sometimes."),
    { fig: "n13-teletrabajo-paises", code: "1" },
    p("Tras los confinamientos, el trabajo desde casa se ha vuelto más ocasional. En la UE, quienes lo hacen habitualmente han pasado del 10,2 % en 2022 al 8,9 % en 2025, y quienes lo hacen a veces, del 12,6 % al 14,4 %. Lo primero ha bajado en 20 de los 27 países, con las mayores caídas en Luxemburgo e Irlanda; lo segundo ha subido en 20. España es uno de los siete países donde trabajar habitualmente desde casa es algo más frecuente que en 2022: del 7,6 % al 8 %.",
      "Since the lockdowns, working from home has become more occasional. In the EU, the share who usually do so went from 10.2% in 2022 to 8.9% in 2025, while the share who sometimes do so rose from 12.6% to 14.4%. The first fell in 20 of the 27 countries, with the biggest drops in Luxembourg and Ireland; the second rose in 20. Spain is one of the seven countries where usually working from home is slightly more common than in 2022: from 7.6% to 8%."),
    { fig: "n13-teletrabajo-cambio", code: "2" },
    p("Lo que no dicen estos datos. Las diferencias no se pueden atribuir a una ley o a un gobierno: depende mucho de cuánta gente trabaja en oficinas y servicios y cuánta en fábricas, tiendas, campos u hostelería, y la encuesta no separa a quien trabaja desde casa por elección de quien lo hace por obligación. Tampoco mide cuántas horas se trabajan en casa. El tema Empleo cuenta cuánta gente trabaja y cómo están los jóvenes.",
      "What these data do not say. The differences cannot be attributed to a law or a government: much depends on how many people work in offices and services and how many in factories, shops, farms or hospitality, and the survey does not separate those who work from home by choice from those who have to. Nor does it measure how many hours are worked at home. The Jobs theme shows how many people work and how young people are faring."),
    { see: { es: "Empleo y jóvenes: tasa de empleo, contratos y paro juvenil", en: "Jobs and young people: employment rate, contracts and youth unemployment" }, href: { es: "/es/empleo/", en: "/en/jobs/" } },
  ],
  sources: [
    { name: "Eurostat: ocupados que trabajan desde casa (lfsa_ehomp)", url: "https://ec.europa.eu/eurostat/databrowser/view/lfsa_ehomp/default/table" },
  ],
};

export default note;

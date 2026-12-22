import { p, type Note } from "../../lib/content-types";

// Cifras comprobadas contra data/charts/n14-*.json (Eurostat ilc_caindformal, 2017-2021 y 2025). Ver editorial/registro/n14.md.
// El tema Educación no publica la educación infantil de menores de 3 años: esta nota lo enlaza.
const note: Note = {
  id: "n14",
  code: "N14",
  slug: { es: "educacion-infantil-menores-3", en: "early-childhood-education-under-3" },
  title: {
    es: "En 11 países, más del 45 % de los menores de 3 años va a educación infantil, el objetivo de la UE para 2030",
    en: "In 11 countries, more than 45% of children under 3 attend early childhood education, the EU's 2030 target",
  },
  dek: {
    es: "En la UE, en 2025, el 40,5 % de los menores de 3 años iba a una escuela infantil o a otro cuidado formal. Va de 67,2 % en Dinamarca a 1,8 % en Eslovaquia. España, con el 56,8 %, ya supera el objetivo.",
    en: "In the EU in 2025, 40.5% of children under 3 attended a nursery or other formal care. The share ranges from 67.2% in Denmark to 1.8% in Slovakia. Spain, at 56.8%, is already above the target.",
  },
  published: "2026-12-22",
  updated: "2026-12-22",
  lens: "dentro",
  theme: "educacion",
  body: [
    p("En 2025, el 40,5 % de los niños menores de 3 años de la UE iba a una escuela infantil, una guardería u otro cuidado profesional organizado: el 14,4 % menos de 30 horas a la semana y el 26,1 %, 30 horas o más. El objetivo que fijó el Consejo de la UE en 2022 para 2030 es el 45 %, y 11 países ya lo superan. Dinamarca (67,2 %) y los Países Bajos (66,5 %) encabezan la lista. En el otro extremo están Eslovaquia (1,8 %), Chequia (7,9 %) y Rumanía (11,1 %). España, con el 56,8 %, es la séptima.",
      "In 2025, 40.5% of children under 3 in the EU attended a nursery, a day-care centre or other organised professional care: 14.4% for less than 30 hours a week and 26.1% for 30 hours or more. The target set by the EU Council in 2022 for 2030 is 45%, and 11 countries are already above it. Denmark (67.2%) and the Netherlands (66.5%) top the list. At the other end are Slovakia (1.8%), Czechia (7.9%) and Romania (11.1%). Spain, at 56.8%, ranks seventh."),
    p("Las horas cambian mucho el retrato. En los Países Bajos, el 55,9 % de los menores de 3 años va menos de 30 horas semanales y solo el 10,6 %, 30 o más. En España, Austria y Chequia también son más los que van menos de 30 horas. En Dinamarca, Eslovenia y Portugal, en cambio, más de la mitad va 30 horas o más.",
      "Hours change the picture a lot. In the Netherlands, 55.9% of children under 3 attend for less than 30 hours a week and only 10.6% for 30 or more. In Spain, Austria and Czechia, too, more children attend for under 30 hours. In Denmark, Slovenia and Portugal, by contrast, more than half attend for 30 hours or more."),
    { fig: "n14-infantil-paises", code: "1" },
    p("La Recomendación toma como referencia la media de 2017 a 2021. Desde entonces, la asistencia ha subido en 20 de los 27 países, y en la UE, del 34,9 % al 40,5 %. Las mayores subidas son las de Malta (del 32,1 % al 55,9 %), Lituania y Letonia. Ha bajado en siete, sobre todo en Grecia (del 29,5 % al 23,7 %), Bélgica y Luxemburgo; en Alemania, del 27,8 % al 26,2 %. El objetivo no es igual para todos: a los 17 países que partían de menos del 33 %, la Recomendación les pide crecer un porcentaje de su tasa, al menos un 90 % si estaban por debajo del 20 %. De esos 17, solo Letonia y Malta pasan ya del 45 %.",
      "The Recommendation uses the 2017-2021 average as its baseline. Since then, attendance has risen in 20 of the 27 countries, and in the EU from 34.9% to 40.5%. The biggest increases were in Malta (from 32.1% to 55.9%), Lithuania and Latvia. It fell in seven, above all in Greece (from 29.5% to 23.7%), Belgium and Luxembourg; in Germany it went from 27.8% to 26.2%. The target is not the same for everyone: the 17 countries that started below 33% are asked to grow by a percentage of their rate, at least 90% for those below 20%. Of those 17, only Latvia and Malta are already above 45%."),
    { fig: "n14-infantil-cambio", code: "2" },
    p("Lo que no dicen estos datos. La encuesta mide asistencia, no la calidad de los centros, su precio ni cuántas plazas hay, y no cuenta el cuidado de abuelos o canguros. Pesa mucho cuánto dura el permiso parental pagado en cada país: donde es largo, los niños empiezan más tarde. La Recomendación también pide que puedan ir al menos 25 horas semanales, un umbral que estos datos, cortados en 30 horas, no permiten medir. Y en varios países hay rupturas de serie, como en Alemania en 2020 o en Luxemburgo en 2025. El tema Educación cuenta el gasto, el abandono escolar y los estudios superiores.",
      "What these data do not say. The survey measures attendance, not the quality of the centres, their price or how many places there are, and it does not count care by grandparents or babysitters. How long parental leave is paid in each country matters a lot: where it is long, children start later. The Recommendation also asks that children can attend at least 25 hours a week, a threshold these data, split at 30 hours, cannot measure. And several countries have breaks in series, such as Germany in 2020 or Luxembourg in 2025. The Education theme covers spending, early school leaving and tertiary education."),
    { see: { es: "Educación y talento: gasto, abandono escolar y estudios superiores", en: "Education and talent: spending, early school leaving and tertiary education" }, href: { es: "/es/educacion/", en: "/en/education/" } },
  ],
  sources: [
    { name: "Eurostat: niños en educación y cuidados formales de la primera infancia (ilc_caindformal)", url: "https://ec.europa.eu/eurostat/databrowser/view/ilc_caindformal/default/table" },
    { name: "Recomendación del Consejo, de 8 de diciembre de 2022, relativa a la educación y los cuidados de la primera infancia: los objetivos de Barcelona para 2030 (2022/C 484/01)", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32022H1220(01)" },
  ],
};

export default note;

import { p, type Note } from "../../lib/content-types";

// Cifras comprobadas contra data/charts/n15-*.json (tabla de la Comisión del 27/10/2026) y Eurostat sdg_11_40. Ver editorial/registro/n15.md.
// El tema Transporte no publica las muertes en carretera: esta nota lo enlaza.
const note: Note = {
  id: "n15",
  code: "N15",
  slug: { es: "muertes-carretera", en: "road-deaths" },
  title: {
    es: "Las muertes en carretera bajan un 15 % en la UE desde 2019; el objetivo es reducirlas a la mitad en 2030",
    en: "Road deaths in the EU are down 15% since 2019; the target is to halve them by 2030",
  },
  dek: {
    es: "En 2025 murieron 19.350 personas en las carreteras de la UE, 43 por millón de habitantes. La tasa va de 19 en Suecia a 71 en Bulgaria. En España es de 36, y el número de muertos apenas ha cambiado desde 2019.",
    en: "In 2025, 19,350 people died on the EU's roads, 43 per million inhabitants. The rate ranges from 19 in Sweden to 71 in Bulgaria. In Spain it is 36, and the number of deaths has barely changed since 2019.",
  },
  published: "2026-12-25",
  updated: "2026-12-25",
  lens: "dentro",
  theme: "transporte",
  body: [
    p("En 2025 murieron 19.350 personas en accidentes de tráfico en la UE, 43 por cada millón de habitantes. Las tasas más altas son las de Bulgaria (71), Rumanía (68), Croacia (67) y Letonia (64). Las más bajas, las de Suecia (19) y Dinamarca (24). España, con 36, está por debajo de la media: solo ocho países tienen una tasa menor. Más de la mitad de las muertes, el 53 %, ocurre en carreteras rurales, según los datos de Eurostat de 2024; el 38 %, en vías urbanas, y el 8 %, en autopistas.",
      "In 2025, 19,350 people died in road crashes in the EU, 43 per million inhabitants. The highest rates are in Bulgaria (71), Romania (68), Croatia (67) and Latvia (64). The lowest are in Sweden (19) and Denmark (24). Spain, at 36, is below the average: only eight countries have a lower rate. More than half of deaths, 53%, happen on rural roads, according to Eurostat data for 2024; 38% on urban roads and 8% on motorways."),
    { fig: "n15-carretera-paises", code: "1" },
    p("La UE quiere reducir a la mitad las muertes en carretera para 2030, con 2019 como año de referencia. Hasta 2025 han bajado un 15 %. La Comisión calcula que haría falta una caída del 4,6 % al año, y entre 2024 y 2025 fue del 3 %. Solo ve en camino de lograrlo a cinco países: Polonia (−43 %), Rumanía (−30 %), Bélgica y Dinamarca (−28 %) y Bulgaria (−27 %). Rumanía y Bulgaria mejoran más que la media, pero siguen teniendo las tasas más altas.",
      "The EU wants to halve road deaths by 2030, with 2019 as the baseline year. By 2025 they had fallen by 15%. The Commission estimates that a 4.6% fall each year is needed, and between 2024 and 2025 it was 3%. It sees only five countries on course: Poland (−43%), Romania (−30%), Belgium and Denmark (−28%) and Bulgaria (−27%). Romania and Bulgaria are improving faster than the average, but still have the highest rates."),
    p("En seis países murieron más personas en 2025 que en 2019. En España y Francia la subida es del 1 %, y en los Países Bajos, del 4 %. En Irlanda es del 30 %: de 140 a 182 muertos.",
      "In six countries, more people died in 2025 than in 2019. In Spain and France the increase is 1%, and in the Netherlands, 4%. In Ireland it is 30%: from 140 to 182 deaths."),
    { fig: "n15-carretera-cambio", code: "2" },
    p("Lo que no dicen estos datos. La tasa compara muertos con habitantes, no con kilómetros recorridos, así que no mide el riesgo de cada viaje. En los países pequeños, unas pocas muertes cambian mucho el porcentaje: Luxemburgo sube un 32 % porque pasó de 22 a 29. Los Países Bajos cuentan de menos: la policía registró 612 muertos en 2025 y el recuento nacional, 759. Algunas cifras de 2025 aún pueden revisarse. Y estos gráficos no explican por qué unos países mejoran más que otros.",
      "What these data do not say. The rate compares deaths with inhabitants, not with kilometres travelled, so it does not measure the risk of each trip. In small countries, a few deaths change the percentage a lot: Luxembourg is up 32% because it went from 22 to 29. The Netherlands undercounts: police recorded 612 deaths in 2025 and the national count was 759. Some 2025 figures may still be revised. And these charts do not explain why some countries improve more than others."),
    { see: { es: "Transporte: emisiones, coche eléctrico y cómo nos movemos", en: "Transport: emissions, electric cars and how we travel" }, href: { es: "/es/transporte/", en: "/en/transport/" } },
  ],
  sources: [
    { name: "Comisión Europea: estadísticas de seguridad vial de 2025, cifras definitivas (27/10/2026)", url: "https://transport.ec.europa.eu/news-events/news/road-safety-statistics-2025-confirm-drop-eu-road-deaths-2026-10-27_en" },
    { name: "Comisión Europea: informe sobre la aplicación del Marco de la política de seguridad vial de la UE a mitad de periodo, COM(2026) 77 (13/2/2026)", url: "https://data.consilium.europa.eu/doc/document/ST-6516-2026-INIT/en/pdf" },
    { name: "Eurostat: muertes en accidentes de tráfico por tipo de vía (sdg_11_40)", url: "https://ec.europa.eu/eurostat/databrowser/view/sdg_11_40/default/table" },
  ],
};

export default note;

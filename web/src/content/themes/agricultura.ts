import { p, type Theme } from "../../lib/content-types";

// Cifras comprobadas contra data/charts/ag*.json (Banco Mundial y Eurostat, descargados el 18 de diciembre de 2026). Ver editorial/registro/agricultura.md.
// Ficha: Reglamento (UE) 2021/2115 (DO L 435 de 6/12/2021) y sus modificaciones 2024/1468 y 2025/2649, leídos en el Cellar de la Oficina de Publicaciones.
// Objetivo del 25 % de superficie ecológica: Comisión Europea, COM(2020) 381, estrategia «De la granja a la mesa».
const theme: Theme = {
  id: "agricultura",
  code: "AG",
  slug: { es: "agricultura", en: "farming" },
  title: { es: "Agricultura y alimentación", en: "Farming and food" },
  status: "published",
  order: 15,
  published: "2026-12-18",
  dek: {
    es: "En la UE trabaja en el campo el 3,2 % de los ocupados, y más de una cuarta parte de lo que gana el sector son subvenciones. Lo que cobran los agricultores se disparó en 2022; los alimentos en la tienda subieron más despacio, pero en 2025 ya acumulaban desde 2020 una subida algo mayor.",
    en: "In the EU, 3.2% of workers are employed in farming, and more than a quarter of what the sector earns comes from subsidies. Prices received by farmers soared in 2022; food prices in shops rose more slowly, but by 2025 their rise since 2020 was slightly larger.",
  },
  lenses: {
    gigantes: {
      lede: {
        es: "En China, más de uno de cada cinco ocupados trabaja en el campo; en la UE, el 3,2 %, más del doble que en EE. UU. Y una hectárea de cereal da en la UE menos grano que en los otros dos gigantes.",
        en: "In China, more than one in five workers is employed in farming; in the EU, 3.2%, more than twice the US share. And a hectare of cereals yields less grain in the EU than in the other two giants.",
      },
      body: [
        p(
          "En 2025, el 3,2 % de los ocupados de la UE trabajaba en la agricultura, la ganadería, la silvicultura o la pesca, menos de la mitad que en 2000 (7,8 %). En EE. UU., el 1,5 %. En China, el 21,7 %; en 2000 era la mitad del empleo (50 %). En la economía, el campo pesa todavía menos: su valor añadido es el 1,6 % del PIB en la UE, el 0,9 % en EE. UU. (en 2024) y el 6,7 % en China.",
          "In 2025, 3.2% of EU workers were employed in agriculture, livestock, forestry or fishing, less than half the 2000 share (7.8%). In the US, 1.5%. In China, 21.7%; in 2000 it was half of all employment (50%). In the economy, farming weighs even less: its value added is 1.6% of GDP in the EU, 0.9% in the US (in 2024) and 6.7% in China.",
        ),
        { fig: "agg1-empleo-agrario", code: "G1" },
        p(
          "Una hectárea de cereal dio en la UE 5,33 toneladas de grano en 2023, frente a 4,4 en 2000. Su mejor año fue 2021 (5,66 toneladas); en 2022 bajó a 5,26. En EE. UU., una hectárea dio 8,41 toneladas en 2024, y en China, 6,5. China ha superado a la UE en todos los años con dato desde 2000, salvo en 2004. La comparación depende en parte de qué cereal se cultiva: el maíz suele dar más grano por hectárea que el trigo o la cebada.",
          "A hectare of cereals yielded 5.33 tonnes of grain in the EU in 2023, against 4.4 in 2000. Its best year was 2021 (5.66 tonnes); in 2022 it fell to 5.26. In the US, a hectare yielded 8.41 tonnes in 2024, and in China, 6.5. China has outperformed the EU in every year with data since 2000 except 2004. The comparison depends partly on which cereal is grown: maize usually produces more grain per hectare than wheat or barley.",
        ),
        { fig: "agg2-rendimiento-cereal", code: "G2" },
      ],
    },
    elige: {
      lede: {
        es: "Los precios del campo subieron antes y más deprisa que los de la tienda, empujados por los fertilizantes y la energía. Y más de una cuarta parte de la renta agraria europea son subvenciones, que la PAC reparte con reglas nuevas desde 2023.",
        en: "Farm prices rose earlier and faster than shop prices, pushed up by fertilisers and energy. And more than a quarter of European farm income comes from subsidies, which the CAP has distributed under new rules since 2023.",
      },
      body: [
        p(
          "Entre 2020 y 2022, lo que cobraban los agricultores de la UE por su producción subió un 32,8 %. Lo que pagaban por producir subió aún más: el conjunto de los insumos, un 37,3 %; los fertilizantes, un 129,7 %, y la energía, un 83,4 %. En la tienda, los alimentos subieron mucho menos en esos dos años (13,9 %), pero siguieron subiendo después: en 2023 costaban un 28,3 % más que en 2020 y en 2025, un 34,6 % más. Es algo más que lo que cobran los agricultores (33,9 %) y que el conjunto de los precios de consumo (25,6 %). Los insumos, en cambio, se han abaratado desde 2022: en 2025 cuestan un 25 % más que en 2020. Cómo se dispararon los precios de la energía se cuenta en el tema de energía.",
          "Between 2020 and 2022, the prices EU farmers received for their output rose 32.8%. What they paid to produce it rose even more: inputs as a whole, 37.3%; fertilisers, 129.7%, and energy, 83.4%. In shops, food prices rose much less over those two years (13.9%), but kept rising afterwards: in 2023 food cost 28.3% more than in 2020, and in 2025, 34.6% more. That is slightly more than what farmers receive (33.9%) and than consumer prices as a whole (25.6%). Inputs, by contrast, have become cheaper since 2022: in 2025 they cost 25% more than in 2020. The energy topic shows how energy prices soared.",
        ),
        { fig: "age1-precios-cadena", code: "E1" },
        { see: { es: "Energía: consumo, renovables y precios", en: "Energy: consumption, renewables and prices" }, href: { es: "/es/energia/", en: "/en/energy/" } },
        p(
          "En 2025, las subvenciones al campo de la UE sumaron 58,3 mil millones de euros: el 26,6 % de la renta de los factores de la agricultura, que es lo que queda para pagar el trabajo, la tierra y el capital. Casi todo (24 de esos 26,6 puntos) son ayudas que no dependen de cuánto se produce. En Finlandia, las subvenciones son el 84,7 % de la renta agraria, y en seis países, más de la mitad. Donde menos pesan es en los Países Bajos (12,3 %), Chipre (14,7 %), Bélgica (15,9 %), Italia (16,4 %) y España (17,6 %). Un porcentaje alto no significa necesariamente más ayuda por agricultor: también puede reflejar una renta pequeña.",
          "In 2025, subsidies to EU farming totalled 58.3 billion euros: 26.6% of agricultural factor income, which is what remains to pay for labour, land and capital. Almost all of it (24 of those 26.6 points) is aid that does not depend on how much is produced. In Finland, subsidies make up 84.7% of farm income, and in six countries, more than half. They weigh least in the Netherlands (12.3%), Cyprus (14.7%), Belgium (15.9%), Italy (16.4%) and Spain (17.6%). A high share does not necessarily mean more aid per farmer: it can also reflect a small income.",
        ),
        { fig: "age2-ayudas-renta", code: "E2" },
        { h: { es: "La ficha: los planes estratégicos de la PAC", en: "The policy card: the CAP strategic plans" }, id: "ficha-pac" },
        { steps: [
          { title: { es: "Qué es.", en: "What it is." },
            text: { es: "El Reglamento (UE) 2021/2115 fija las reglas de la política agrícola común (PAC) de 2023 a 2027. Cada país redacta un plan estratégico, que aprueba la Comisión, con las ayudas directas a la renta, las intervenciones en algunos sectores y el desarrollo rural, pagadas por los dos fondos agrícolas europeos (FEAGA y Feader).",
                    en: "Regulation (EU) 2021/2115 sets the rules of the common agricultural policy (CAP) from 2023 to 2027. Each country drafts a strategic plan, approved by the Commission, covering direct income support, interventions in some sectors and rural development, paid for by the two European agricultural funds (EAGF and EAFRD)." } },
          { title: { es: "Quién y cuándo.", en: "Who and when." },
            text: { es: "El Parlamento Europeo y el Consejo lo aprobaron el 2 de diciembre de 2021, y los planes cubren desde el 1 de enero de 2023. Se ha modificado varias veces. Las reformas de mayo de 2024 (Reglamento 2024/1468) y de diciembre de 2025 (Reglamento 2025/2649) cambian, entre otras cosas, las condiciones medioambientales que hay que cumplir para cobrar las ayudas y los controles.",
                    en: "The European Parliament and the Council adopted it on 2 December 2021, and the plans run from 1 January 2023. It has been amended several times. The reforms of May 2024 (Regulation 2024/1468) and December 2025 (Regulation 2025/2649) change, among other things, the environmental conditions that must be met to receive the payments and the checks." } },
          { title: { es: "Qué debería pasar.", en: "What should happen." },
            text: { es: "Cada año de 2023 a 2027, al menos el 25 % de los pagos directos debe ir a los ecorregímenes, prácticas voluntarias a favor del clima, el medio ambiente y el bienestar animal. Al menos el 10 %, a una ayuda que pasa dinero de las explotaciones más grandes a las pequeñas y medianas, salvo que el país demuestre que lo consigue por otras vías. Y al menos el 35 % del fondo de desarrollo rural, a objetivos medioambientales y climáticos.",
                    en: "Every year from 2023 to 2027, at least 25% of direct payments must go to eco-schemes, voluntary practices that benefit the climate, the environment and animal welfare. At least 10% must go to support that shifts money from larger farms to small and medium-sized ones, unless the country shows it achieves this by other means. And at least 35% of the rural development fund must go to environmental and climate objectives." } },
          { title: { es: "Con qué lo comparamos.", en: "What we compare it with." },
            text: { es: "Con las cuentas de la agricultura de Eurostat: en 2025, las subvenciones son el 26,6 % de la renta agraria de la UE (gráfico E2). Y con la superficie ecológica (gráfico D1), que la estrategia «De la granja a la mesa», de 2020, quiere llevar al 25 % de la tierra agraria de la UE en 2030. El último total europeo que publica Eurostat es de 2020: el 9,1 %, estimado.",
                    en: "With Eurostat's economic accounts for agriculture: in 2025, subsidies make up 26.6% of EU farm income (chart E2). And with the organic farming area (chart D1), which the 2020 Farm to Fork strategy aims to raise to 25% of EU farmland by 2030. The latest European total published by Eurostat is for 2020: 9.1%, estimated." } },
        ] },
      ],
    },
    dentro: {
      lede: {
        es: "La agricultura ecológica avanza, pero ningún país con datos de 2024 llega al 25 %. Y la renta real de quien trabaja en el campo ha subido desde 2015 en casi todos los países, aunque la primera estimación de 2026 apunta a un mal año.",
        en: "Organic farming is growing, but no country with 2024 data has reached 25%. And the real income of those working in farming has risen since 2015 in almost every country, although the first estimate for 2026 points to a bad year.",
      },
      body: [
        p(
          "En 2024, Estonia cultivaba en ecológico el 22,6 % de su superficie agraria, Portugal el 21,2 % e Italia el 19,5 %. Ninguno de los 25 países con datos llega al 25 % que la UE se ha fijado para 2030 en su conjunto. Austria, que en 2020 ya estaba en el 25,7 %, no publica el dato desde entonces, y Grecia, desde 2021. En el otro extremo, Polonia (4,9 %), Bulgaria (4 %) y Malta (0,8 %) no llegan al 5 %. España está en el 11,9 %, igual que Eslovenia.",
          "In 2024, Estonia farmed 22.6% of its agricultural area organically, Portugal 21.2% and Italy 19.5%. None of the 25 countries with data reaches the 25% the EU has set for 2030 as a whole. Austria, which was already at 25.7% in 2020, has not published the figure since then, and Greece has not since 2021. At the other end, Poland (4.9%), Bulgaria (4%) and Malta (0.8%) are below 5%. Spain stands at 11.9%, the same as Slovenia.",
        ),
        { fig: "agd1-superficie-ecologica", code: "D1" },
        p(
          "Descontada la inflación, la renta de los factores por unidad de trabajo en la agricultura de la UE pasó de 16.518 euros en 2015 a 23.739 en 2025, un 43,7 % más. Ha subido en todos los países salvo Malta, donde ha caído un 40,4 %. Dinamarca casi la ha triplicado (185 % más) y es donde más se gana por trabajador: 87.533 euros. Rumanía tiene el nivel más bajo (5.012) y apenas ha subido (4 %). En España, 38.328 euros, un 18,6 % más. Es renta por unidad de trabajo: como cada vez trabaja menos gente en el campo (gráfico G1), puede subir aunque la renta total no lo haga. Y 2025 fue un buen año: la primera estimación de Eurostat para 2026 apunta a una caída del 14,8 % en la UE y a bajadas en 22 países.",
          "After inflation, factor income per annual work unit in EU agriculture rose from 16,518 euros in 2015 to 23,739 in 2025, 43.7% more. It has risen in every country except Malta, where it has fallen 40.4%. Denmark has almost tripled it (185% more) and is where income per worker is highest: 87,533 euros. Romania has the lowest level (5,012) and has barely grown (4%). In Spain, 38,328 euros, 18.6% more. This is income per work unit: as fewer and fewer people work in farming (chart G1), it can rise even if total income does not. And 2025 was a good year: Eurostat's first estimate for 2026 points to a 14.8% fall in the EU and to declines in 22 countries.",
        ),
        { fig: "agd2-renta-trabajador", code: "D2" },
        p(
          "Lo que no dicen estos datos. No dicen quién se queda la diferencia entre lo que cobra el agricultor y lo que paga el consumidor: los índices de precios no se pueden restar, y entre el campo y la tienda están la industria, el transporte, la distribución, los impuestos y los alimentos importados. La renta por unidad de trabajo es la del sector, no la de cada hogar agrícola, y no separa las explotaciones grandes de las pequeñas. Las cifras de EE. UU. y China vienen de estimaciones de la OIT y de la FAO, no de las encuestas europeas. Que una parte de la renta sean subvenciones no dice qué pasaría sin ellas, ni permite atribuir a la PAC las subidas o bajadas de la renta. Y la superficie ecológica no mide cuánto se produce ni cuánto se vende en ecológico.",
          "What these data do not say. They do not say who keeps the difference between what farmers receive and what consumers pay: price indices cannot be subtracted, and between the farm and the shop come industry, transport, retail, taxes and imported food. Income per work unit is that of the sector, not of each farm household, and it does not separate large farms from small ones. The US and Chinese figures come from ILO and FAO estimates, not from the European surveys. That part of income comes from subsidies does not say what would happen without them, nor does it allow rises or falls in income to be attributed to the CAP. And the organic area does not measure how much organic food is produced or sold.",
        ),
      ],
    },
  },
  sources: [
    { name: "Reglamento (UE) 2021/2115 del Parlamento Europeo y del Consejo, de 2 de diciembre de 2021, sobre los planes estratégicos de la PAC", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32021R2115" },
    { name: "Reglamento (UE) 2024/1468, de 14 de mayo de 2024, por el que se modifican los Reglamentos (UE) 2021/2115 y 2021/2116", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024R1468" },
    { name: "Reglamento (UE) 2025/2649, de 19 de diciembre de 2025, por el que se modifica el Reglamento (UE) 2021/2115", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32025R2649" },
    { name: "Comisión Europea: estrategia «De la granja a la mesa», COM(2020) 381", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:52020DC0381" },
  ],
};

export default theme;

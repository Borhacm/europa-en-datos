// «Tu país»: las cifras de cada país de la UE en todos los temas, frente a la media europea y con su posición entre los
// demás. Todo se calcula en el build a partir del JSON de los gráficos (nunca a mano, para que se actualice con los
// datos). Cada cifra enlaza a su gráfico con el país destacado (?destacar=…).
import { slug } from "@bocalma/ds/dataviz";
import { loadChart } from "./data";
import { fmt } from "./home";
import { notePath, themePath, type Bi, type Lang } from "./i18n";
import { NOTES, published } from "./themes";

/** Bloques de la página de país, en este orden */
export const COUNTRY_GROUPS = [
  { id: "economia", name: { es: "Economía y cuentas públicas", en: "Economy and public finances" } },
  { id: "trabajo", name: { es: "Trabajo, ingresos y vivienda", en: "Work, income and housing" } },
  { id: "vida", name: { es: "Población, educación y salud", en: "Population, education and health" } },
  { id: "tecnologia", name: { es: "Tecnología, energía y defensa", en: "Technology, energy and defence" } },
] as const;

export interface CountryFig {
  /** Tema al que pertenece: las tres cifras destacadas nunca repiten tema */
  theme: string;
  /** Pieza publicada que lleva el gráfico: id del tema o de la nota */
  piece: string;
  fig: string;
  group: (typeof COUNTRY_GROUPS)[number]["id"];
  /** Filtros fijos de dimensiones, si el gráfico tiene varias filas por país */
  filter?: Record<string, string>;
  digits: number;
  pct?: boolean;
  signed?: boolean;
  years?: boolean;
  /** Nombre del indicador, para la tabla y el selector */
  short: Bi;
  /** Qué mide la cifra, escrito como continuación del número */
  label: Bi;
}

// Solo gráficos con dato de la UE en conjunto y de casi todos los países. El build falla si un gráfico no cumple.
export const COUNTRY_FIGS: CountryFig[] = [
  { theme: "productividad", piece: "productividad", fig: "pd1-convergencia", group: "economia", digits: 0, short: { es: "PIB por habitante, con la UE en 100", en: "GDP per person, with the EU at 100" }, label: { es: "es su PIB por habitante, con la media de la UE en 100", en: "is its GDP per person, with the EU average at 100" } },
  { theme: "productividad", piece: "productividad", fig: "pg2-productividad-hora", group: "economia", digits: 0, short: { es: "PIB por hora trabajada, en dólares", en: "GDP per hour worked, in dollars" }, label: { es: "dólares de PIB por hora trabajada, en poder adquisitivo", en: "dollars of GDP per hour worked, at purchasing power parity" } },
  { theme: "finanzas", piece: "n06", fig: "n06-deuda-paises", group: "economia", digits: 1, pct: true, short: { es: "Deuda pública, en % del PIB", en: "Public debt, % of GDP" }, label: { es: "del PIB es la deuda pública", en: "of GDP is public debt" } },
  { theme: "finanzas", piece: "finanzas", fig: "fpd1-deficit-paises", group: "economia", digits: 1, pct: true, signed: true, short: { es: "Saldo público, en % del PIB", en: "Government balance, % of GDP" }, label: { es: "del PIB es el saldo de las cuentas públicas", en: "of GDP is the government balance" } },
  { theme: "comercio", piece: "comercio", fig: "cd3-exposicion-eeuu", group: "economia", digits: 1, pct: true, short: { es: "Exportaciones a EE. UU., en % del PIB", en: "Exports to the US, % of GDP" }, label: { es: "del PIB son bienes que vende a EE. UU.", en: "of GDP is goods sold to the US" } },

  { theme: "empleo", piece: "empleo", fig: "eme1-objetivo-empleo", group: "trabajo", digits: 1, pct: true, short: { es: "Personas de 20 a 64 años que trabajan", en: "People aged 20 to 64 in work" }, label: { es: "de las personas de 20 a 64 años trabaja", en: "of people aged 20 to 64 are in work" } },
  { theme: "empleo", piece: "empleo", fig: "emd1-paro-juvenil-paises", group: "trabajo", digits: 1, pct: true, short: { es: "Paro entre los menores de 25 años", en: "Unemployment among under-25s" }, label: { es: "de paro entre los menores de 25 años", en: "unemployment among under-25s" } },
  { theme: "salarios", piece: "salarios", fig: "sld2-pobreza-trabajadores", group: "trabajo", digits: 1, pct: true, short: { es: "Trabajadores en riesgo de pobreza", en: "Workers at risk of poverty" }, label: { es: "de los trabajadores está en riesgo de pobreza", en: "of workers are at risk of poverty" } },
  { theme: "desigualdad", piece: "desigualdad", fig: "dsd1-arope-paises", group: "trabajo", digits: 1, pct: true, short: { es: "Población en riesgo de pobreza o exclusión social", en: "Population at risk of poverty or social exclusion" }, label: { es: "de la población está en riesgo de pobreza o exclusión social", en: "of the population is at risk of poverty or social exclusion" } },
  { theme: "desigualdad", piece: "desigualdad", fig: "dsd2-s80s20", group: "trabajo", digits: 2, short: { es: "Renta del 20 % más rico frente al 20 % más pobre", en: "Income of the top 20% against the bottom 20%" }, label: { es: "veces: la renta del 20 % con más renta frente a la del 20 % con menos", en: "times: the income of the top 20% against that of the bottom 20%" } },
  { theme: "libertades", piece: "libertades", fig: "ld5-pobreza-transferencias", group: "trabajo", filter: { transfers: "after" }, digits: 1, pct: true, short: { es: "Población en riesgo de pobreza", en: "Population at risk of poverty" }, label: { es: "de la población está en riesgo de pobreza", en: "of the population is at risk of poverty" } },
  { theme: "vivienda", piece: "n01", fig: "n01-vivienda-precios", group: "trabajo", digits: 0, pct: true, signed: true, short: { es: "Precio de la vivienda desde 2015", en: "House prices since 2015" }, label: { es: "ha variado el precio de la vivienda desde 2015", en: "change in house prices since 2015" } },
  { theme: "vivienda", piece: "vivienda", fig: "vid1-sobrecarga", group: "trabajo", digits: 1, pct: true, short: { es: "Población que gasta más del 40 % de su renta en vivienda", en: "People spending over 40% of their income on housing" }, label: { es: "de la población gasta más del 40 % de su renta en vivienda", en: "of people spend over 40% of their income on housing" } },

  { theme: "demografia", piece: "demografia", fig: "dmd1-fecundidad-paises", group: "vida", digits: 2, short: { es: "Hijos por mujer", en: "Children per woman" }, label: { es: "hijos por mujer", en: "children per woman" } },
  { theme: "demografia", piece: "n09", fig: "n09-mayores-cambio", group: "vida", digits: 1, pct: true, short: { es: "Población de 65 años o más", en: "Population aged 65 or over" }, label: { es: "de la población tiene 65 años o más", en: "of the population is 65 or over" } },
  { theme: "demografia", piece: "demografia", fig: "dmd2-nacidos-fuera", group: "vida", digits: 1, pct: true, short: { es: "Población nacida fuera de la UE", en: "Population born outside the EU" }, label: { es: "de la población ha nacido fuera de la UE", en: "of the population was born outside the EU" } },
  { theme: "libertades", piece: "libertades", fig: "lg2-esperanza-vida", group: "vida", digits: 1, years: true, short: { es: "Esperanza de vida", en: "Life expectancy" }, label: { es: "de esperanza de vida al nacer", en: "of life expectancy at birth" } },
  { theme: "sanidad", piece: "sanidad", fig: "sad2-necesidades-no-cubiertas", group: "vida", filter: { reason: "TXP_TFAR_WLIST" }, digits: 1, pct: true, short: { es: "Personas sin la atención médica que necesitaban", en: "People who went without medical care they needed" }, label: { es: "de las personas de 16 años o más se quedó sin atención médica que necesitaba por precio, distancia o lista de espera", en: "of people aged 16 or over went without medical care they needed because of cost, distance or waiting lists" } },
  { theme: "educacion", piece: "educacion", fig: "edd1-abandono-paises", group: "vida", digits: 1, pct: true, short: { es: "Jóvenes que dejan pronto los estudios", en: "Young people who leave education early" }, label: { es: "de los jóvenes de 18 a 24 años deja pronto los estudios", en: "of 18 to 24-year-olds leave education early" } },
  { theme: "educacion", piece: "n12", fig: "n12-universitarios-paises", group: "vida", digits: 1, pct: true, short: { es: "Personas de 25 a 34 años con estudios superiores", en: "25 to 34-year-olds with tertiary education" }, label: { es: "de las personas de 25 a 34 años tiene estudios superiores", en: "of 25 to 34-year-olds have tertiary education" } },
  { theme: "transporte", piece: "n15", fig: "n15-carretera-paises", group: "vida", digits: 0, short: { es: "Muertes en carretera por millón de habitantes", en: "Road deaths per million people" }, label: { es: "muertes en carretera por millón de habitantes", en: "road deaths per million people" } },

  { theme: "ia-digital", piece: "ia-digital", fig: "d1-empresas-ia", group: "tecnologia", filter: { size: "GE10" }, digits: 1, pct: true, short: { es: "Empresas que usan inteligencia artificial", en: "Businesses using artificial intelligence" }, label: { es: "de las empresas usa inteligencia artificial", en: "of businesses use artificial intelligence" } },
  { theme: "ia-digital", piece: "ia-digital", fig: "d4-competencias-digitales", group: "tecnologia", digits: 1, pct: true, short: { es: "Personas con competencias digitales básicas", en: "People with basic digital skills" }, label: { es: "de las personas de 16 a 74 años tiene al menos competencias digitales básicas", en: "of people aged 16 to 74 have at least basic digital skills" } },
  { theme: "energia", piece: "energia", fig: "end1-renovables-paises", group: "tecnologia", digits: 1, pct: true, short: { es: "Energía de origen renovable", en: "Energy from renewables" }, label: { es: "de la energía que consume es renovable", en: "of the energy it uses is renewable" } },
  { theme: "energia", piece: "n04", fig: "n04-luz-precio", group: "tecnologia", filter: { tax: "I_TAX" }, digits: 1, short: { es: "Precio de la luz en casa, en céntimos por kWh", en: "Household electricity price, in cents per kWh" }, label: { es: "céntimos por kWh pagan los hogares por la luz", en: "euro cents per kWh paid by households for electricity" } },
  { theme: "transporte", piece: "n05", fig: "n05-electricos-cuota", group: "tecnologia", filter: { fuel: "ELC" }, digits: 1, pct: true, short: { es: "Coches nuevos que son eléctricos", en: "New cars that are electric" }, label: { es: "de los coches nuevos es eléctrico", en: "of new cars are electric" } },
  { theme: "defensa", piece: "n07", fig: "n07-defensa-paises", group: "tecnologia", digits: 1, pct: true, short: { es: "Gasto militar, en % del PIB", en: "Military spending, % of GDP" }, label: { es: "del PIB va a gasto militar", en: "of GDP goes on military spending" } },
];

export interface Country { code: string; name: Bi; slug: Bi }

const GEOS = loadChart("n06-deuda-paises").geos;
/** Los 27 países de la UE */
export function countries(): Country[] {
  const list = Object.entries(GEOS).filter(([, g]) => g.eu && !g.aggregate)
    .map(([code, g]) => ({ code, name: { es: g.es, en: g.en }, slug: { es: slug(g.es), en: slug(g.en) } }));
  if (list.length !== 27) throw new Error(`Países: hay ${list.length} países en n06-deuda-paises, no 27`);
  return list;
}
const EU_CODES = new Set(countries().map((c) => c.code));

function show(v: number, lang: Lang, f: CountryFig): string {
  const s = `${f.signed && v > 0 ? "+" : ""}${fmt(v, lang, f.digits, f.pct)}`;
  return f.years ? `${s} ${lang === "es" ? "años" : "years"}` : s;
}

/** «2025», «2.º semestre de 2025» */
function period(time: string, lang: Lang): string {
  const m = time.match(/^(\d{4})-S(\d)$/);
  if (!m) return time;
  return lang === "es" ? `${m[2]}.º semestre de ${m[1]}` : `${m[2] === "1" ? "First" : "Second"} half of ${m[1]}`;
}

/** Página y ancla del gráfico de una cifra */
export function figHref(f: CountryFig, lang: Lang, c?: Country): string {
  const th = published().find((t) => t.id === f.piece), n = NOTES.find((x) => x.id === f.piece);
  if (!th && !n) throw new Error(`Países: ${f.fig} enlaza a ${f.piece}, que no está publicado`);
  return `${(th ? themePath(th.slug) : notePath(n!.slug))[lang]}${c ? `?destacar=${c.slug[lang]}` : ""}#${f.fig}`;
}

/** Último dato de los países y de la UE para una cifra */
function latest(f: CountryFig): { time: string; eu: number; own: { code: string; v: number }[] } {
  const rows = loadChart(f.fig).rows.filter((r) => typeof r.value === "number" && Object.entries(f.filter ?? {}).every(([k, v]) => r[k] === v));
  const time = rows.filter((r) => r.geo === "EU27").map((r) => String(r.time)).sort().at(-1);
  const now = rows.filter((r) => String(r.time) === time);
  const eu = now.filter((r) => r.geo === "EU27");
  const own = now.filter((r) => EU_CODES.has(r.geo)).map((r) => ({ code: String(r.geo), v: r.value as number }));
  if (!time || eu.length !== 1 || new Set(own.map((r) => r.code)).size !== own.length || own.length < 24)
    throw new Error(`Países: ${f.fig} no sirve (sin UE, con filas repetidas o con menos de 24 países). Revisa COUNTRY_FIGS en web/src/lib/countries.ts`);
  return { time, eu: eu[0].value as number, own };
}

export interface CountryCard {
  fig: CountryFig;
  value: string;
  ref: string;
  period: string;
  /** Posición (1 = la cifra más alta) y número de países con dato */
  rank: number;
  of: number;
  /** Distancia a la UE, en desviaciones típicas entre países: sirve para comparar indicadores entre sí */
  gap: number;
  /** Posición de cada país y de la UE en una escala 0-1 */
  dots: { code: string; x: number; text: string }[];
  refX: number;
}

/** Fichas de un país. Se omiten las cifras sin dato de ese país. */
export function countryCards(code: string, lang: Lang): CountryCard[] {
  return COUNTRY_FIGS.flatMap((f) => {
    const { time, eu, own } = latest(f);
    const mine = own.find((r) => r.code === code);
    if (!mine) return [];
    const vals = own.map((r) => r.v);
    const lo = Math.min(...vals, eu), hi = Math.max(...vals, eu);
    const x = (v: number) => (hi === lo ? 0.5 : (v - lo) / (hi - lo));
    const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
    const sd = Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / vals.length);
    return [{
      fig: f, value: show(mine.v, lang, f), ref: show(eu, lang, f), period: period(time, lang),
      rank: [...vals].sort((a, b) => b - a).indexOf(mine.v) + 1, of: own.length,
      gap: sd ? Math.abs(mine.v - eu) / sd : 0,
      dots: own.map((r) => ({ code: r.code, x: x(r.v), text: show(r.v, lang, f) })), refX: x(eu),
    }];
  });
}

/** Las `n` cifras en las que el país se separa más de la UE, como mucho una por tema */
export function standout(cards: CountryCard[], n = 3): CountryCard[] {
  const seen = new Set<string>();
  return [...cards].sort((a, b) => b.gap - a.gap).filter((c) => !seen.has(c.fig.theme) && seen.add(c.fig.theme)).slice(0, n);
}

export interface RankingRow { code: string; name: string; text: string; from: number; width: number }

/** Todos los países con dato y la UE, ordenados por un indicador, con la barra en % del ancho (desde el cero) */
export function ranking(f: CountryFig, lang: Lang): { rows: RankingRow[]; period: string } {
  const { time, eu, own } = latest(f);
  const all = [...own, { code: "EU27", v: eu }];
  const lo = Math.min(0, ...all.map((r) => r.v)), span = Math.max(0, ...all.map((r) => r.v)) - lo;
  return {
    period: period(time, lang),
    rows: all.sort((a, b) => b.v - a.v).map(({ code, v }) => ({
      code, text: show(v, lang, f), name: code === "EU27" ? (lang === "es" ? "UE" : "EU") : GEOS[code][lang],
      from: +(((Math.min(0, v) - lo) / span) * 100).toFixed(1), width: +((Math.abs(v) / span) * 100).toFixed(1),
    })),
  };
}

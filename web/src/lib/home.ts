// Portada: cada tema, en una tarjeta con la cifra de la UE frente a la de EE. UU. y China y su evolución. Las cifras se
// calculan en el build a partir del JSON del gráfico de bloques de cada tema (nunca a mano, para que no se queden atrás
// cuando se actualizan los datos). Cada bloque da su último dato disponible y su año.
import { loadChart } from "./data";
import { NOTES, published } from "./themes";
import { notePath, themePath } from "./i18n";
import type { Bi } from "./content-types";
import type { Lang } from "./i18n";

export type Bloc = "eu" | "usa" | "chn";
/** Bloques en que la portada agrupa los temas, en este orden */
export const GROUPS = [
  { id: "economia", name: { es: "Economía y comercio", en: "Economy and trade" } },
  { id: "vida", name: { es: "Trabajo y vida", en: "Work and life" } },
  { id: "tecnologia", name: { es: "Tecnología, energía y defensa", en: "Technology, energy and defence" } },
] as const;

/**
 * La portada abre con la última pieza publicada (artículo o nota). Para fijar otra, pon aquí su id y, si quieres, el
 * gráfico: { piece: "n15", fig: "n15-carretera-cambio" }. Para volver a la regla automática, null.
 */
export const PINNED: { piece: string; fig?: string } | null = null;

export interface HomeCard {
  theme: string;
  /** Bloque de la portada (GROUPS) */
  group: (typeof GROUPS)[number]["id"];
  fig: string;
  /** Fila europea: EU27; EA si el gráfico usa la zona del euro; un país si no hay dato del conjunto (dilo en `label`) */
  eu?: "EU27" | "EA" | "DEU";
  /** Bloques sin dato comparable: la portada pone «Sin dato». Sin declararlo, el build falla si falta un bloque */
  missing?: ("usa" | "chn")[];
  /** Filtros fijos de dimensiones (p. ej. flow: exportaciones) */
  filter?: Record<string, string>;
  digits: number;
  pct?: boolean;
  /** Qué mide la cifra, en pocas palabras */
  label: Bi;
}

export const HOME_CARDS: HomeCard[] = [
  { theme: "desigualdad", group: "vida", fig: "dsg2-reparto-renta", filter: { group: "B40" }, digits: 1, pct: true, label: { es: "de la renta total va al 40 % de la población con menos renta", en: "of total income goes to the 40% of the population with the lowest income" } },
  { theme: "salarios", group: "vida", fig: "slg1-salario-medio", eu: "DEU", missing: ["chn"], digits: 0, label: { es: "dólares de salario medio al año, en poder adquisitivo; no hay cifra de la UE en conjunto", en: "dollars a year in average wages, at purchasing power parity; there is no figure for the EU as a whole" } },
  { theme: "ia-digital", group: "tecnologia", fig: "g1-inversion-id", filter: { measure: "total" }, digits: 1, pct: true, label: { es: "del PIB en I+D", en: "of GDP spent on R&D" } },
  { theme: "agricultura", group: "tecnologia", fig: "agg1-empleo-agrario", digits: 1, pct: true, label: { es: "del empleo en el campo", en: "of employment in farming" } },
  { theme: "educacion", group: "vida", fig: "edg2-investigadores", digits: 0, label: { es: "investigadores por millón de habitantes", en: "researchers per million people" } },
  { theme: "demografia", group: "vida", fig: "dmg2-fecundidad-bloques", digits: 2, label: { es: "hijos por mujer", en: "births per woman" } },
  { theme: "empleo", group: "vida", fig: "emg1-paro-juvenil", digits: 1, pct: true, label: { es: "de paro entre los menores de 25 años", en: "unemployment among under-25s" } },
  { theme: "defensa", group: "tecnologia", fig: "dfg1-gasto-dolares", digits: 0, label: { es: "miles de millones de dólares en defensa", en: "billion dollars spent on defence" } },
  { theme: "finanzas", group: "economia", fig: "fpg1-deficit", digits: 1, pct: true, label: { es: "saldo de las cuentas públicas, sobre el PIB", en: "government balance, as a share of GDP" } },
  { theme: "transporte", group: "tecnologia", fig: "trg1-emisiones", digits: 0, label: { es: "millones de toneladas de CO₂ equivalente del transporte", en: "million tonnes of CO₂ equivalent from transport" } },
  { theme: "energia", group: "tecnologia", fig: "eng1-consumo-habitante", digits: 0, label: { es: "kg de petróleo equivalente consumidos por habitante", en: "kg of oil equivalent consumed per person" } },
  { theme: "vivienda", group: "vida", fig: "vig1-precio-real", eu: "EA", digits: 0, label: { es: "precio real de la vivienda en la zona del euro (2010 = 100)", en: "real house prices in the euro area (2010 = 100)" } },
  { theme: "dinero", group: "economia", fig: "dig1-efectivo-pib", eu: "EA", digits: 1, pct: true, label: { es: "del PIB en efectivo en la zona del euro", en: "of GDP held in cash in the euro area" } },
  { theme: "libertades", group: "vida", fig: "lg2-esperanza-vida", digits: 1, label: { es: "años de esperanza de vida al nacer", en: "years of life expectancy at birth" } },
  { theme: "productividad", group: "economia", fig: "pg1-peso-pib-mundial", digits: 1, pct: true, label: { es: "del PIB mundial, en poder adquisitivo", en: "of world GDP, in purchasing power" } },
  { theme: "sanidad", group: "vida", fig: "sag1-gasto-pib", digits: 1, pct: true, label: { es: "del PIB en sanidad", en: "of GDP spent on health" } },
  { theme: "comercio", group: "economia", fig: "cg1-cuota-mundial", filter: { flow: "exportaciones" }, digits: 1, pct: true, label: { es: "de las exportaciones mundiales", en: "of world exports" } },
];

/** Tarjetas de los temas publicados. Si a uno le falta la suya o su grupo no existe, el build falla: antes se quedaba fuera sin avisar. */
export function cardsFor(themeIds: string[]): HomeCard[] {
  const missing = themeIds.filter((id) => !HOME_CARDS.some((c) => c.theme === id));
  if (missing.length) throw new Error(`Portada: falta la tarjeta de ${missing.join(", ")}. Añádela a HOME_CARDS en web/src/lib/home.ts`);
  const lost = HOME_CARDS.filter((c) => !GROUPS.some((g) => g.id === c.group)).map((c) => c.theme);
  if (lost.length) throw new Error(`Portada: ${lost.join(", ")} no tiene un grupo válido (GROUPS en web/src/lib/home.ts)`);
  return themeIds.map((id) => HOME_CARDS.find((c) => c.theme === id)!);
}

export type Point = [number, number];
export interface BlocValue { bloc: Bloc; name: string; value: string; year: number; series: Point[] }
export interface CardData { label: string; blocs: BlocValue[] }

const LOCALE: Record<Lang, string> = { es: "es-ES", en: "en-GB" };
const NAMES: Record<Bloc, Bi> = { eu: { es: "UE", en: "EU" }, usa: { es: "EE. UU.", en: "US" }, chn: { es: "China", en: "China" } };
const EU_NAMES: Record<string, Bi> = { EA: { es: "Zona del euro", en: "Euro area" }, DEU: { es: "Alemania", en: "Germany" } };

export function fmt(v: number, lang: Lang, digits: number, pct = false): string {
  const s = new Intl.NumberFormat(LOCALE[lang], { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v).replace("-", "−");
  return pct ? (lang === "es" ? `${s} %` : `${s}%`) : s;
}

function series(c: HomeCard, geo: string): Point[] {
  const rows = loadChart(c.fig).rows.filter((r) => r.geo === geo && typeof r.value === "number" && Object.entries(c.filter ?? {}).every(([k, v]) => r[k] === v));
  if (!rows.length) throw new Error(`Portada: ${c.fig} no tiene datos de ${geo}`);
  return rows.map((r) => [Number(r.time), r.value as number] as Point).sort((a, b) => a[0] - b[0]);
}

export function cardData(c: HomeCard, lang: Lang): CardData {
  const all: [Bloc, string][] = [["eu", c.eu ?? "EU27"], ["usa", "USA"], ["chn", "CHN"]];
  const geos = all.filter(([bloc]) => bloc === "eu" || !c.missing?.includes(bloc));
  return {
    label: c.label[lang],
    blocs: geos.map(([bloc, geo]) => {
      const s = series(c, geo); const [t, v] = s[s.length - 1];
      return { bloc, name: (EU_NAMES[geo] ?? NAMES[bloc])[lang], value: fmt(v, lang, c.digits, c.pct), year: Math.floor(t), series: s };
    }),
  };
}

/** Trazos SVG de varias series en una caja w × h, con la misma escala para todas. */
export function sparkPaths(series: Point[][], w: number, h: number, pad = 3): string[] {
  const all = series.flat();
  const x0 = Math.min(...all.map((p) => p[0])), x1 = Math.max(...all.map((p) => p[0]));
  const y0 = Math.min(...all.map((p) => p[1])), y1 = Math.max(...all.map((p) => p[1]));
  const sx = (x: number) => pad + ((x - x0) / (x1 - x0 || 1)) * (w - 2 * pad);
  const sy = (y: number) => h - pad - ((y - y0) / (y1 - y0 || 1)) * (h - 2 * pad);
  return series.map((s) => s.map(([x, y], i) => `${i ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(""));
}

export interface Piece { id: string; kind: "articulo" | "nota" | "analisis"; date: string; title: Bi; path: Bi; fig?: string }

/**
 * Artículos y notas juntos, de lo más nuevo a lo más antiguo (el mismo día, primero el artículo). El gráfico de un
 * artículo es el de su tarjeta; el de una nota, el primero.
 */
export function latestPieces(): Piece[] {
  return [
    ...published().map((t): Piece => ({ id: t.id, kind: "articulo", date: t.published!, title: t.title, path: themePath(t.slug), fig: HOME_CARDS.find((c) => c.theme === t.id)?.fig })),
    ...NOTES.map((n): Piece => ({ id: n.id, kind: n.kind ?? "nota", date: n.published, title: n.title, path: notePath(n.slug), fig: n.body.flatMap((b) => ("fig" in b ? [b.fig] : []))[0] })),
  ].sort((a, b) => b.date.localeCompare(a.date));
}

/** La pieza que abre la portada: la fijada en PINNED o la última con gráfico. */
export function leadPiece(): Piece & { fig: string } {
  const all = latestPieces();
  const lead = PINNED ? all.find((x) => x.id === PINNED!.piece) : all.find((x) => x.fig);
  const fig = PINNED?.fig ?? lead?.fig;
  if (!lead || !fig) throw new Error("Portada: no encuentro la pieza fijada o su gráfico (PINNED en web/src/lib/home.ts)");
  return { ...lead, fig };
}

// ---------- «Tu país» ----------

export interface CountryFig { fig: string; path: Bi; digits: number; signed?: boolean; label: Bi }
/** Cifras de «Tu país»: rankings con los 27 y la media de la UE. Se usa el último año de cada gráfico. */
const COUNTRY_FIGS: CountryFig[] = [
  { fig: "n01-vivienda-precios", path: pieceOf("n01"), digits: 0, signed: true, label: { es: "ha variado el precio de la vivienda desde 2015", en: "change in house prices since 2015" } },
  { fig: "eme1-objetivo-empleo", path: pieceOf("empleo"), digits: 1, label: { es: "de las personas de 20 a 64 años trabaja", en: "of people aged 20 to 64 are in work" } },
  { fig: "n06-deuda-paises", path: pieceOf("n06"), digits: 1, label: { es: "del PIB es la deuda pública", en: "of GDP is public debt" } },
  { fig: "end1-renovables-paises", path: pieceOf("energia"), digits: 1, label: { es: "de la energía que consume es renovable", en: "of the energy it uses is renewable" } },
];
function pieceOf(id: string): Bi {
  const th = published().find((t) => t.id === id); const n = NOTES.find((x) => x.id === id);
  if (!th && !n) throw new Error(`Portada: «Tu país» enlaza a ${id}, que no está publicado`);
  return th ? themePath(th.slug) : notePath(n!.slug);
}

export interface CountryValue { value: string; rank: number; of: number }
/** Cifra de la UE y de cada país (por código), con su posición entre los países que tienen dato. */
export function countryFigs(lang: Lang) {
  return COUNTRY_FIGS.map((f) => {
    const chart = loadChart(f.fig);
    const rows = chart.rows.filter((r) => typeof r.value === "number");
    const year = rows.map((r) => String(r.time)).sort().at(-1)!;
    const now = rows.filter((r) => String(r.time) === year);
    const eu = now.find((r) => r.geo === "EU27");
    const own = now.filter((r) => chart.geos[r.geo]?.eu && !chart.geos[r.geo]?.aggregate);
    if (!eu || new Set(own.map((r) => r.geo)).size !== own.length) throw new Error(`Portada: ${f.fig} no sirve para «Tu país» (sin UE o con filas repetidas)`);
    const show = (v: number) => (f.signed && v > 0 ? "+" : "") + fmt(v, lang, f.digits, true);
    const sorted = own.map((r) => r.value as number).sort((a, b) => b - a);
    const by: Record<string, CountryValue> = Object.fromEntries(own.map((r) => [r.geo, { value: show(r.value), rank: sorted.indexOf(r.value) + 1, of: own.length }]));
    return { href: `${f.path[lang]}#${f.fig}`, label: f.label[lang], year, eu: show(eu.value), by };
  });
}

/** «3.ª cifra más alta de 27» o, en la mitad baja, «2.ª más baja de 27» */
export function rankText(rank: number, of: number, lang: Lang): string {
  const low = rank > Math.ceil(of / 2);
  const n = low ? of - rank + 1 : rank;
  if (lang === "es") return n === 1 ? `La cifra más ${low ? "baja" : "alta"} de ${of}` : `${n}.ª cifra más ${low ? "baja" : "alta"} de ${of}`;
  const ord = n === 1 ? "" : `${n}${["th", "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10 < 4 ? n % 10 : 0]} `;
  return `${ord}${low ? "lowest" : "highest"} figure of ${of}`.replace(/^./, (c) => c.toUpperCase());
}

// Portada: cada tema, en una tarjeta con la cifra de la UE frente a la de EE. UU. y China y su evolución. Las cifras se
// calculan en el build a partir del JSON del gráfico de bloques de cada tema (nunca a mano, para que no se queden atrás
// cuando se actualizan los datos). Cada bloque da su último dato disponible y su año.
import { loadChart } from "./data";
import type { Bi } from "./content-types";
import type { Lang } from "./i18n";

export type Bloc = "eu" | "usa" | "chn";
export interface HomeCard {
  theme: string;
  fig: string;
  /** Código del agregado europeo en las filas: EU27 o, si el gráfico usa la zona del euro, EA */
  eu?: "EU27" | "EA";
  /** Filtros fijos de dimensiones (p. ej. flow: exportaciones) */
  filter?: Record<string, string>;
  digits: number;
  pct?: boolean;
  /** Qué mide la cifra, en pocas palabras */
  label: Bi;
}

export const HOME_CARDS: HomeCard[] = [
  { theme: "ia-digital", fig: "g1-inversion-id", filter: { measure: "total" }, digits: 1, pct: true, label: { es: "del PIB en I+D", en: "of GDP spent on R&D" } },
  { theme: "agricultura", fig: "agg1-empleo-agrario", digits: 1, pct: true, label: { es: "del empleo en el campo", en: "of employment in farming" } },
  { theme: "educacion", fig: "edg2-investigadores", digits: 0, label: { es: "investigadores por millón de habitantes", en: "researchers per million people" } },
  { theme: "demografia", fig: "dmg2-fecundidad-bloques", digits: 2, label: { es: "hijos por mujer", en: "births per woman" } },
  { theme: "empleo", fig: "emg1-paro-juvenil", digits: 1, pct: true, label: { es: "de paro entre los menores de 25 años", en: "unemployment among under-25s" } },
  { theme: "defensa", fig: "dfg1-gasto-dolares", digits: 0, label: { es: "miles de millones de dólares en defensa", en: "billion dollars spent on defence" } },
  { theme: "finanzas", fig: "fpg1-deficit", digits: 1, pct: true, label: { es: "saldo de las cuentas públicas, sobre el PIB", en: "government balance, as a share of GDP" } },
  { theme: "transporte", fig: "trg1-emisiones", digits: 0, label: { es: "millones de toneladas de CO₂ equivalente del transporte", en: "million tonnes of CO₂ equivalent from transport" } },
  { theme: "energia", fig: "eng1-consumo-habitante", digits: 0, label: { es: "kg de petróleo equivalente consumidos por habitante", en: "kg of oil equivalent consumed per person" } },
  { theme: "vivienda", fig: "vig1-precio-real", eu: "EA", digits: 0, label: { es: "precio real de la vivienda en la zona del euro (2010 = 100)", en: "real house prices in the euro area (2010 = 100)" } },
  { theme: "dinero", fig: "dig1-efectivo-pib", eu: "EA", digits: 1, pct: true, label: { es: "del PIB en efectivo en la zona del euro", en: "of GDP held in cash in the euro area" } },
  { theme: "libertades", fig: "lg2-esperanza-vida", digits: 1, label: { es: "años de esperanza de vida al nacer", en: "years of life expectancy at birth" } },
  { theme: "productividad", fig: "pg1-peso-pib-mundial", digits: 1, pct: true, label: { es: "del PIB mundial, en poder adquisitivo", en: "of world GDP, in purchasing power" } },
  { theme: "sanidad", fig: "sag1-gasto-pib", digits: 1, pct: true, label: { es: "del PIB en sanidad", en: "of GDP spent on health" } },
  { theme: "comercio", fig: "cg1-cuota-mundial", filter: { flow: "exportaciones" }, digits: 1, pct: true, label: { es: "de las exportaciones mundiales", en: "of world exports" } },
];

export type Point = [number, number];
export interface BlocValue { bloc: Bloc; name: string; value: string; year: number; series: Point[] }
export interface CardData { label: string; blocs: BlocValue[] }

const LOCALE: Record<Lang, string> = { es: "es-ES", en: "en-GB" };
const NAMES: Record<Bloc, Bi> = { eu: { es: "UE", en: "EU" }, usa: { es: "EE. UU.", en: "US" }, chn: { es: "China", en: "China" } };
const EA_NAME: Bi = { es: "Zona del euro", en: "Euro area" };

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
  const geos: [Bloc, string][] = [["eu", c.eu ?? "EU27"], ["usa", "USA"], ["chn", "CHN"]];
  return {
    label: c.label[lang],
    blocs: geos.map(([bloc, geo]) => {
      const s = series(c, geo); const [t, v] = s[s.length - 1];
      return { bloc, name: geo === "EA" ? EA_NAME[lang] : NAMES[bloc][lang], value: fmt(v, lang, c.digits, c.pct), year: Math.floor(t), series: s };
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

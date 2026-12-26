import type { StoryView } from "../../lib/content-types";
import type { ChartConfig } from "../../lib/charts-config";
import { EXTRA_DIMENSIONS } from "../../lib/charts-config";
import type { Scene } from "./motion";
import { cssVar, type Lang } from "@bocalma/ds/dataviz";

// Primitivas comunes (SVG, números, tooltip, leyenda, ticks): en @bocalma/ds/dataviz. Aquí, lo propio de Europa en datos.
export { svg, cssVar, nf, tooltip, tipRow, legend, niceTicks, type Lang } from "@bocalma/ds/dataviz";

export type Row = Record<string, any> & { value: number };
export type Bi = { es: string; en: string };

export interface Chart {
  id: string;
  title: Bi;
  unit: Bi;
  geos: Record<string, Bi & { eu: boolean; aggregate: boolean }>;
  dimensions?: Record<string, Record<string, Bi>>;
  rows: Row[];
  [k: string]: any;
}

export interface RenderContext {
  chart: Chart;
  cfg: ChartConfig;
  lang: Lang;
  state: Record<string, string>;
  focus: string | null;
  plot: HTMLElement;
  legend: HTMLElement;
  width: number;
  /** Estado pedido por el paso activo de una historia guiada (solo gráficos de líneas) */
  view?: StoryView;
  /** Estimación del lector (predicción antes del dato): país y valor */
  guess?: { geo: string; value: number };
  /** Animación del gráfico recién dibujado: la deja el renderizador y la pone en marcha main.ts (ver motion.ts) */
  scene?: Scene;
}

const BLOC_VAR: Record<string, string> = { USA: "--usa", CHN: "--chn", EU27: "--eu", GBR: "--context-strong" };

/** El color sigue a la entidad, nunca a su posición. */
export function colorFor(geo: string, focus: string | null): string {
  if (geo === focus) return cssVar("--focus");
  return cssVar(BLOC_VAR[geo] ?? "--context");
}

export function isHighlighted(geo: string, focus: string | null): boolean {
  return geo === "EU27" || geo === focus || geo in BLOC_VAR;
}

export function geoName(chart: Chart, geo: string, lang: Lang): string {
  // Con datos de V-Dem, la UE es la mediana de los 27: se dice en la etiqueta
  if (geo === "EU27" && chart.rows.some((r) => r.stat === "median")) {
    return lang === "es" ? "UE (mediana de los 27)" : "EU (median of the 27)";
  }
  return chart.geos[geo]?.[lang] ?? chart.rows.find((r) => r.geo === geo)?.name ?? geo;
}

export function dimLabel(chart: Chart, dim: string, key: string, lang: Lang): string {
  return chart.dimensions?.[dim]?.[key]?.[lang] ?? EXTRA_DIMENSIONS[dim]?.[key]?.[lang] ?? key;
}

/** Filtra por el estado de los controles y los filtros fijos. */
export function slice(ctx: RenderContext, skip: string[] = []): Row[] {
  const filters = { ...(ctx.cfg.fixed ?? {}), ...ctx.state };
  const valueKey = ctx.cfg.valueFrom ? ctx.cfg.valueFrom.map[ctx.state[ctx.cfg.valueFrom.control]] : "value";
  const out: Row[] = [];
  for (const r of ctx.chart.rows) {
    let ok = true;
    for (const [k, v] of Object.entries(filters)) {
      if (skip.includes(k) || k === ctx.cfg.valueFrom?.control) continue;
      if (r[k] !== undefined && r[k] !== v) { ok = false; break; }
    }
    if (!ok) continue;
    const value = r[valueKey];
    if (typeof value === "number") out.push({ ...r, value });
  }
  return out;
}

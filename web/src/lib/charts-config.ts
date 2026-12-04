// Cómo se dibuja cada gráfico. Lo comparten el servidor (tabla accesible) y el navegador (gráfico).

export type Renderer = "line" | "rank" | "paired" | "dumbbell" | "stack" | "map";

export interface Control {
  /** Nombre del grupo de opciones para lectores de pantalla (por defecto, el de DIM_NAMES en main.ts) */
  label?: { es: string; en: string };
  dim: string;
  default: string;
  /** Solo estas opciones, en este orden (por defecto: todas las de `dimensions`) */
  options?: string[];
}

export interface ChartConfig {
  /** Ranking de territorios sin pestaña «Mapa» (ver scripts/charts/mapgeo.ts) */
  noMap?: boolean;
  renderer: Renderer;
  controls?: Control[];
  /** Filtro fijo, además de los controles */
  fixed?: Record<string, string>;
  /** Series en color, en orden fijo. El resto se dibuja como contexto gris (o se oculta). */
  series?: string[];
  showContext?: boolean;
  /** Solo estos países como contexto gris (si no se indica y showContext es true: todos los demás) */
  context?: string[];
  /** Usa el país elegido por el lector ("Destacar un país") */
  usesFocus?: boolean;
  /** Tabla accesible: pivot de filas x columnas */
  table: { rows: string; cols: string; lastCols?: number };
  /** Dimensión alternativa del valor (p. ej. per_million) según un control */
  valueFrom?: { control: string; map: Record<string, string> };
  yLabel?: { es: string; en: string };
  /** Decimales en etiquetas y tooltips (por defecto: 1) */
  digits?: number;
  /** Color (variable CSS) de series que no son países, p. ej. { hora: "--eu" } */
  seriesColors?: Record<string, string>;
  /** Países de fuera de la UE que se incluyen en los rankings, p. ej. ["USA"] */
  extraGeos?: string[];
  domainMin?: number;
  /** Dumbbell: compara dos valores de una dimensión en vez del primer y el último año, p. ej. { dim: "transfers", from: "before", to: "after" } */
  pair?: { dim: string; from: string; to: string };
}

// Cada tema y cada nota tiene su archivo en content/charts/: así un tema nuevo solo añade archivos
const modules = import.meta.glob<{ default: Record<string, ChartConfig> }>("../content/charts/*.ts", { eager: true });
export const CHARTS: Record<string, ChartConfig> = Object.assign({}, ...Object.values(modules).map((m) => m.default));

/** Etiquetas de los controles que no vienen en el JSON */
export const EXTRA_DIMENSIONS: Record<string, Record<string, { es: string; en: string }>> = {
  scale: {
    total: { es: "Total", en: "Total" },
    per_million: { es: "Por millón de habitantes", en: "Per million people" },
  },
  time: {
    "2021": { es: "2021", en: "2021" },
    "2023": { es: "2023", en: "2023" },
    "2025": { es: "2025", en: "2025" },
  },
};

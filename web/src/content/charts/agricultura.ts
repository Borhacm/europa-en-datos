// Cómo se dibuja cada gráfico de este tema. Ver ChartConfig en lib/charts-config.ts.
import type { ChartConfig } from "../../lib/charts-config";

const charts: Record<string, ChartConfig> = {
  "agg1-empleo-agrario": {
    renderer: "line",
    series: ["EU27", "USA", "CHN"],
    table: { rows: "geo", cols: "time", lastCols: 6 },
    domainMin: 0,
  },
  "agg2-rendimiento-cereal": {
    renderer: "line",
    series: ["EU27", "USA", "CHN"],
    table: { rows: "geo", cols: "time", lastCols: 6 },
    domainMin: 0,
  },
  // Cuatro índices de precios de la UE (series que no son países)
  "age1-precios-cadena": {
    renderer: "line",
    series: ["FARM", "INPUT", "FOOD", "ALL"],
    seriesColors: { FARM: "--eu", INPUT: "--chn", FOOD: "--focus", ALL: "--context-strong" },
    table: { rows: "series", cols: "time", lastCols: 6 },
  },
  "age2-ayudas-renta": {
    renderer: "rank",
    usesFocus: true,
    table: { rows: "geo", cols: "time" },
  },
  "agd1-superficie-ecologica": {
    renderer: "rank",
    usesFocus: true,
    table: { rows: "geo", cols: "time" },
  },
  "agd2-renta-trabajador": {
    renderer: "dumbbell",
    usesFocus: true,
    digits: 0,
    table: { rows: "geo", cols: "time" },
  },
};

export default charts;

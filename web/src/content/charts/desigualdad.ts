// Cómo se dibuja cada gráfico de este tema. Ver ChartConfig en lib/charts-config.ts.
import type { ChartConfig } from "../../lib/charts-config";

const charts: Record<string, ChartConfig> = {
  "dsg1-gini-bloques": {
    renderer: "line",
    series: ["EU27", "USA", "CHN"],
    table: { rows: "geo", cols: "time", lastCols: 6 },
    domainMin: 0,
  },
  // Dos partes de la renta por bloque: el punto hueco es el 40 % con menos renta; el lleno, el 10 % con más
  "dsg2-reparto-renta": {
    renderer: "dumbbell",
    extraGeos: ["USA", "CHN"],
    pair: { dim: "group", from: "B40", to: "T10" },
    seriesColors: { USA: "--usa", CHN: "--chn" },
    table: { rows: "geo", cols: "group" },
  },
  // Dos series de la UE (todas las edades y menores), en millones de personas
  "dse1-objetivo-2030": {
    renderer: "line",
    series: ["TOTAL", "Y_LT18"],
    seriesColors: { TOTAL: "--eu", Y_LT18: "--focus" },
    table: { rows: "series", cols: "time", lastCols: 6 },
    domainMin: 0,
    digits: 1,
  },
  // El renderizador «paired» lee las categorías de la dimensión «reason»: aquí, las situaciones del indicador
  "dse2-combinaciones": {
    renderer: "paired",
    usesFocus: true,
    table: { rows: "geo", cols: "reason" },
  },
  "dsd1-arope-paises": {
    renderer: "dumbbell",
    usesFocus: true,
    table: { rows: "geo", cols: "time" },
  },
  "dsd2-s80s20": {
    renderer: "rank",
    usesFocus: true,
    digits: 2,
    table: { rows: "geo", cols: "time" },
  },
};

export default charts;

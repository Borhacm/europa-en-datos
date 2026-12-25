// N14. Cómo se dibujan los gráficos de la nota.
import type { ChartConfig } from "../../lib/charts-config";

const charts: Record<string, ChartConfig> = {
  // «Total» es la suma de «de 1 a 29 horas» y «30 horas o más» (calculada en el pipeline)
  "n14-infantil-paises": {
    renderer: "rank",
    controls: [{ dim: "duration", default: "TOTAL", options: ["TOTAL", "H_GE30", "H1-29"] }],
    usesFocus: true,
    table: { rows: "geo", cols: "duration" },
  },
  // La referencia es la media de 2017-2021 que usa la Recomendación del Consejo de 2022
  "n14-infantil-cambio": {
    renderer: "dumbbell",
    pair: { dim: "period", from: "base", to: "last" },
    usesFocus: true,
    table: { rows: "geo", cols: "period" },
  },
};

export default charts;

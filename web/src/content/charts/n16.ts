// N16. Cómo se dibujan los gráficos de la nota.
import type { ChartConfig } from "../../lib/charts-config";

const charts: Record<string, ChartConfig> = {
  "n16-ninis-paises": {
    renderer: "rank",
    controls: [{ dim: "sex", default: "T", options: ["T", "F", "M"] }],
    usesFocus: true,
    table: { rows: "geo", cols: "sex" },
  },
  // Inactivos entre los que ni estudian ni trabajan: tasa de inactivos / tasa total (calculado en el pipeline)
  "n16-ninis-inactivos": {
    renderer: "rank",
    controls: [{ dim: "sex", default: "T", options: ["T", "F", "M"] }],
    usesFocus: true,
    table: { rows: "geo", cols: "sex" },
  },
};

export default charts;

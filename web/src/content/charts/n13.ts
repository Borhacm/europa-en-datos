// N13. Cómo se dibujan los gráficos de la nota.
import type { ChartConfig } from "../../lib/charts-config";

const charts: Record<string, ChartConfig> = {
  // «Al menos a veces» es la suma de «habitualmente» y «a veces» (calculada en el pipeline)
  "n13-teletrabajo-paises": {
    renderer: "rank",
    controls: [{ dim: "frequenc", default: "ALM", options: ["ALM", "USU", "SMT"] }],
    usesFocus: true,
    table: { rows: "geo", cols: "frequenc" },
  },
  "n13-teletrabajo-cambio": {
    renderer: "dumbbell",
    controls: [{ dim: "frequenc", default: "SMT", options: ["SMT", "USU"] }],
    usesFocus: true,
    table: { rows: "geo", cols: "time" },
  },
};

export default charts;

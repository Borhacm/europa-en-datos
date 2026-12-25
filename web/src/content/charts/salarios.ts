// Cómo se dibuja cada gráfico de este tema. Ver ChartConfig en lib/charts-config.ts.
import type { ChartConfig } from "../../lib/charts-config";

const charts: Record<string, ChartConfig> = {
  "slg1-salario-medio": {
    renderer: "rank",
    usesFocus: true,
    extraGeos: ["USA"],
    digits: 0,
    table: { rows: "geo", cols: "time" },
  },
  // Dos índices por país (salario real y PIB por hora, 2000 = 100): el punto hueco es el salario
  "slg2-salario-productividad": {
    renderer: "dumbbell",
    usesFocus: true,
    extraGeos: ["USA"],
    pair: { dim: "measure", from: "WAGE", to: "PROD" },
    seriesColors: { USA: "--usa" },
    table: { rows: "geo", cols: "measure" },
  },
  "sle1-minimo-mediana": {
    renderer: "rank",
    usesFocus: true,
    extraGeos: ["USA"],
    table: { rows: "geo", cols: "time" },
  },
  // El renderizador «paired» lee las categorías de la dimensión «reason»: aquí, grupos de trabajadores
  "sle2-pobreza-grupos": {
    renderer: "paired",
    usesFocus: true,
    table: { rows: "geo", cols: "reason" },
  },
  // Salario mínimo en euros (punto hueco) y en poder adquisitivo (punto lleno)
  "sld1-minimo-euros-epa": {
    renderer: "dumbbell",
    usesFocus: true,
    extraGeos: ["USA"],
    pair: { dim: "currency", from: "EUR", to: "PPS" },
    seriesColors: { USA: "--usa" },
    digits: 0,
    table: { rows: "geo", cols: "currency" },
  },
  "sld2-pobreza-trabajadores": {
    renderer: "dumbbell",
    usesFocus: true,
    table: { rows: "geo", cols: "time" },
  },
};

export default charts;

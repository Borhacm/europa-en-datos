// Descarga de cada gráfico en TXT, generada en el build a partir de su JSON (ver lib/export.ts).
import type { APIRoute, GetStaticPaths } from "astro";
import { loadChart } from "../../../lib/data";
import { chartIds, toFicha, type Site } from "../../../lib/export";
import type { Lang } from "../../../lib/i18n";
const site: Site = { name: { es: "Europa en datos", en: "Europe in data" }, url: "https://europa.bocal.online" };

export const getStaticPaths: GetStaticPaths = () =>
  chartIds().flatMap((id) => (["es", "en"] as const).map((lang) => ({ params: { lang, id } })));

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  return new Response(toFicha(loadChart(params.id!), lang, site), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};

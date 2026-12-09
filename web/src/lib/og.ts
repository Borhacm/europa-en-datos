// Imágenes para compartir (og:image, 1200 × 630) generadas en el build con satori (maquetación a SVG) y resvg (SVG a PNG).
// Con la tipografía (Sofia Sans, de @fontsource; satori no lee woff2) y los colores de los tres bloques del sitio.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

export interface OgStat { value: string; label: string; color?: string }
export interface OgSpec {
  kicker: string;
  title: string;
  /** Cifras en fila: en los temas, la UE, EE. UU. y China, cada una con su color */
  stats?: OgStat[];
  /** Texto bajo las cifras (qué miden) */
  caption?: string;
  /** Minigráfico: trazos en una caja de 360 × 150 */
  spark?: { d: string; color: string; width: number }[];
  dek?: string;
}

const W = 1200, H = 630, PAD = 64, CW = W - 2 * PAD, FOOT = 92;
export const C = { paper: "#f5f7fa", ink: "#0e1a33", ink2: "#44506a", ink3: "#626a7d", rule: "#dce1ea", eu: "#2340c4", usa: "#0f9a86", chn: "#d63a3a" };
const SITE: Record<string, { name: string; host: string }> = {
  es: { name: "Europa en datos", host: "europa.bocal.online/es" },
  en: { name: "Europe in data", host: "europa.bocal.online/en" },
};

const font = (pkg: string, file: string) => readFileSync(resolve(process.cwd(), "node_modules/@fontsource", pkg, "files", file));
let FONTS: Parameters<typeof satori>[1]["fonts"] | undefined;
function fonts() {
  FONTS ??= [
    { name: "Display", data: font("sofia-sans-extra-condensed", "sofia-sans-extra-condensed-latin-800-normal.woff"), weight: 800, style: "normal" },
    { name: "Text", data: font("sofia-sans-semi-condensed", "sofia-sans-semi-condensed-latin-400-normal.woff"), weight: 400, style: "normal" },
    { name: "Text", data: font("sofia-sans-semi-condensed", "sofia-sans-semi-condensed-latin-600-normal.woff"), weight: 600, style: "normal" },
  ];
  return FONTS;
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node =>
  ({ type, props: { style: { display: "flex", ...style }, children, ...extra } });
const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

function body(s: OgSpec): Node[] {
  if (s.stats?.length) {
    const sparkW = s.spark ? 360 : 0, gap = 28;
    const rowW = CW - (s.spark ? sparkW + 40 : 0);
    const n = s.stats.length, sw = (rowW - gap * (n - 1)) / n;
    const row = h("div", { width: rowW, gap }, s.stats.map((st) =>
      h("div", { flexDirection: "column", width: sw, borderTop: `8px solid ${st.color ?? C.ink}`, paddingTop: 14 }, [
        h("div", { fontFamily: "Display", fontSize: n > 2 ? 92 : 110, lineHeight: 1, color: C.ink }, st.value),
        h("div", { width: sw, marginTop: 6, fontSize: 26, fontWeight: 600, color: st.color ?? C.ink2 }, st.label),
      ])));
    return [h("div", { width: CW, flexDirection: "column", marginTop: "auto" }, [
      h("div", { width: CW, alignItems: "flex-end", justifyContent: "space-between" }, [
        row,
        s.spark ? h("img", { width: sparkW, height: 150 }, undefined, {
          src: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="150" viewBox="0 0 360 150">${s.spark.map((l) => `<path d="${l.d}" fill="none" stroke="${l.color}" stroke-width="${l.width}" stroke-linejoin="round" stroke-linecap="round"/>`).join("")}</svg>`),
          width: sparkW, height: 150,
        }) : null,
      ].filter(Boolean)),
      s.caption ? h("div", { width: CW, marginTop: 16, fontSize: 28, lineHeight: 1.25, color: C.ink2, lineClamp: 2, display: "block" }, s.caption) : null,
    ].filter(Boolean))];
  }
  if (s.dek) return [h("div", { width: CW, marginTop: 24, fontSize: 34, lineHeight: 1.3, color: C.ink2, lineClamp: 3, display: "block" }, s.dek)];
  return [];
}

export async function renderOg(s: OgSpec, lang: "es" | "en"): Promise<Buffer> {
  const site = SITE[lang];
  const long = s.title.length > 70;
  const tree = h("div", { width: W, height: H, position: "relative", flexDirection: "column", background: C.paper, fontFamily: "Text", color: C.ink }, [
    // Franja con los tres bloques
    h("div", { position: "absolute", top: 0, left: 0, width: W, height: 14 }, [C.eu, C.usa, C.chn].map((c) => h("div", { flex: 1, background: c }))),
    h("div", { position: "absolute", top: 56, left: PAD, width: CW, height: H - 56 - FOOT - 28, flexDirection: "column" }, [
      h("div", { width: CW, fontSize: 26, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: C.eu }, s.kicker),
      h("div", { width: CW, marginTop: 10, fontFamily: "Display", fontSize: long ? 66 : 80, lineHeight: 0.98, color: C.ink, lineClamp: s.stats ? 2 : 3, display: "block" }, s.title),
      ...body(s),
    ]),
    h("div", { position: "absolute", left: PAD, bottom: 0, width: CW, height: FOOT, borderTop: `2px solid ${C.rule}`, justifyContent: "space-between", alignItems: "center", fontSize: 26 }, [
      h("div", { alignItems: "center", gap: 14, fontFamily: "Display", fontSize: 38 }, [
        h("div", { gap: 5 }, [C.eu, C.usa, C.chn].map((c) => h("div", { width: 12, height: 26, background: c }))),
        site.name,
      ]),
      h("div", { color: C.ink3 }, site.host),
    ]),
  ]);
  const svg = await satori(tree as never, { width: W, height: H, fonts: fonts() });
  return new Resvg(svg, { fitTo: { mode: "width", value: W } }).render().asPng();
}

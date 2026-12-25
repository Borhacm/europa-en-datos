// Qué lleva la imagen para compartir de cada página. Las cifras salen de los mismos cálculos que la portada
// (lib/home.ts), así que la imagen nunca contradice lo que se ve al abrir el enlace.
import type { OgSpec } from "./og";
import { C } from "./og";
import { HOME_CARDS, cardData, sparkPaths, type CardData } from "./home";
import { countries, countryCards, standout } from "./countries";
import { NOTES, published } from "./themes";
import { ui, type Lang } from "./i18n";

export interface OgPage { lang: Lang; key: string; spec: OgSpec }

const K = {
  es: { theme: "Tema", note: "Nota", analysis: "Análisis", country: "Frente a la UE", data: "La UE frente a EE. UU. y China" },
  en: { theme: "Theme", note: "Note", analysis: "Analysis", country: "Against the EU", data: "The EU against the US and China" },
};
const COLOR = { eu: C.eu, usa: C.usa, chn: C.chn };

function blocs(d: CardData, lang: Lang): Pick<OgSpec, "stats" | "caption" | "spark"> {
  const paths = sparkPaths(d.blocs.map((b) => b.series), 360, 150, 8);
  // Año entre paréntesis solo si los bloques no comparten el último año
  const sameYear = new Set(d.blocs.map((b) => b.year)).size === 1;
  return {
    stats: d.blocs.map((b) => ({ value: b.value, label: sameYear ? b.name : `${b.name}, ${b.year}`, color: COLOR[b.bloc] })),
    caption: `${d.label.charAt(0).toUpperCase()}${d.label.slice(1)}.${sameYear ? ` ${d.blocs[0].year}.` : ""}`,
    // La UE, encima y más gruesa
    spark: d.blocs.map((b, i) => ({ d: paths[i], color: COLOR[b.bloc], width: b.bloc === "eu" ? 7 : 4 })).reverse(),
  };
}

export function ogPages(): OgPage[] {
  const out: OgPage[] = [];
  for (const lang of ["es", "en"] as Lang[]) {
    const k = K[lang];
    out.push({ lang, key: "default", spec: { kicker: k.data, title: ui[lang].siteName, dek: ui[lang].siteDescription } });
    const feat = cardData(HOME_CARDS.find((c) => c.theme === "ia-digital")!, lang);
    out.push({ lang, key: "home", spec: { kicker: ui[lang].siteName, title: lang === "es" ? "Europa frente a EE. UU. y China, en datos abiertos" : "Europe against the US and China, in open data", ...blocs(feat, lang) } });
    for (const th of published()) {
      const card = HOME_CARDS.find((c) => c.theme === th.id);
      out.push({ lang, key: `theme-${th.id}`, spec: card
        ? { kicker: k.theme, title: th.title[lang], ...blocs(cardData(card, lang), lang) }
        : { kicker: k.theme, title: th.title[lang], dek: th.dek?.[lang] } });
    }
    for (const n of NOTES) out.push({ lang, key: `note-${n.id}`, spec: { kicker: n.kind === "analisis" ? k.analysis : k.note, title: n.title[lang], dek: n.dek[lang] } });
    // Países: las tres cifras que abren su página
    for (const c of countries()) out.push({ lang, key: `country-${c.code}`, spec: { kicker: k.country, title: c.name[lang], stats: standout(countryCards(c.code, lang)).map((x) => ({ value: x.value, label: x.fig.label[lang] })) } });
  }
  return out;
}

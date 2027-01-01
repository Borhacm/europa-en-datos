// Datos estructurados (schema.org), mapa del sitio y RSS. Todo sale de los registros de temas, notas y miradas.
import { LENSES, NOTES, published } from "./themes";
import { countries } from "./countries";
import { loadChart } from "./data";
import { HOME_CARDS } from "./home";
import { countryPath, feedPath, lensPath, notePath, paths, themePath, ui, type Bi, type Lang } from "./i18n";

export const SITE = "https://europa.bocal.online";
export const abs = (path: string) => new URL(path, SITE).href;
const ORG = { "@type": "Organization", name: "Bocal", url: "https://bocal.online" };

export const websiteLd = (lang: Lang) => ({
  "@context": "https://schema.org", "@type": "WebSite", name: ui[lang].siteName, description: ui[lang].siteDescription,
  url: abs(paths.home[lang]), inLanguage: lang, publisher: ORG,
});

export const articleLd = (lang: Lang, a: { path: Bi; title: string; description?: string; image: string; published: string; updated?: string }) => ({
  "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, inLanguage: lang,
  datePublished: a.published, dateModified: a.updated ?? a.published, image: abs(`/og/${lang}/${a.image}.png`),
  mainEntityOfPage: abs(a.path[lang]), author: ORG, publisher: ORG,
  isPartOf: { "@type": "WebSite", name: ui[lang].siteName, url: abs(paths.home[lang]) },
});

/** Todas las páginas indexables con su equivalente en el otro idioma. `modified` solo donde hay una fecha editorial. */
export function sitePages(): { path: Bi; modified?: string }[] {
  return [
    ...Object.values(paths).map((path) => ({ path })),
    ...published().map((t) => ({ path: themePath(t.slug), modified: t.updated ?? t.published })),
    ...NOTES.map((n) => ({ path: notePath(n.slug), modified: n.updated ?? n.published })),
    ...LENSES.map((l) => ({ path: lensPath(l.slug) })),
    ...countries().map((c) => ({ path: countryPath(c.slug) })),
  ];
}

export const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS 2.0 con los temas y las notas, de lo más nuevo a lo más antiguo. */
export function feed(lang: Lang): string {
  // Un artículo sale con el titular de su gráfico de portada: su título es solo el nombre del tema, y de aquí sale el correo semanal
  const fig = new Map(HOME_CARDS.map((c) => [c.theme, c.fig]));
  const items = [
    ...published().map((t) => ({ path: themePath(t.slug), title: fig.has(t.id) ? loadChart(fig.get(t.id)!).title[lang] : t.title[lang], dek: t.dek?.[lang] ?? "", date: t.published! })),
    ...NOTES.map((n) => ({ path: notePath(n.slug), title: n.title[lang], dek: n.dek[lang], date: n.published })),
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${xml(ui[lang].siteName)}</title><link>${abs(paths.home[lang])}</link><description>${xml(ui[lang].siteDescription)}</description><language>${lang}</language>
<atom:link href="${abs(feedPath[lang])}" rel="self" type="application/rss+xml"/>
${items.map((i) => `<item><title>${xml(i.title)}</title><link>${abs(i.path[lang])}</link><guid>${abs(i.path[lang])}</guid><pubDate>${new Date(i.date).toUTCString()}</pubDate><description>${xml(i.dek)}</description></item>`).join("\n")}
</channel></rss>
`;
}

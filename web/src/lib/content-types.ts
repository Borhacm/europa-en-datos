// Tipos de los contenidos (temas y notas). Los archivos de content/ importan de aquí.

export type Bi = { es: string; en: string };
export type LensId = "gigantes" | "elige" | "dentro";
/** Estado del gráfico en un paso de una historia guiada. Sin campos, el gráfico completo. */
export interface StoryView {
  /** Series que se ven (por defecto, todas) */
  series?: string[];
  /** Tramo del eje X (por defecto, el de los datos) */
  from?: number;
  to?: number;
  /** Las líneas se dibujan hasta este año: el resto aparece al pasar al paso siguiente */
  upto?: number;
  /** Valor de los controles del gráfico en este paso (p. ej. { measure: "empresas" }); los botones lo reflejan */
  state?: Record<string, string>;
  /** Puntos anotados sobre una serie */
  marks?: { series: string; time: number; label: Bi }[];
}

export interface StoryStep { text: Bi; view: StoryView }

export type Block =
  | { p: Bi }
  /**
   * Gráfico. `code` corto ("1") se prefija con el código de la pieza; uno completo ("N02-1") se muestra tal cual.
   * Con `story`, el gráfico se lee como una historia guiada: queda fijo mientras pasan los pasos, y cada paso le
   * pide un estado (series, tramo de años, control, anotaciones). Solo para gráficos de líneas.
   */
  | { fig: string; code: string; story?: StoryStep[] }
  /** Subtítulo de sección (los análisis generan el índice con ellos) */
  | { h: Bi; id: string }
  /** Lista de puntos */
  | { list: Bi[] }
  /** Pasos numerados, para procedimientos */
  | { steps: { title: Bi; text: Bi }[] }
  /** Cita breve atribuida, con su fuente */
  | { quote: Bi; who: Bi; url: string }
  /** Cronología */
  | { timeline: { date: Bi; text: Bi }[] }
  /** Enlace a otra pieza publicada: ruta completa en cada idioma, p. ej. { es: "/es/energia/", en: "/en/energy/" } */
  | { see: Bi; href: Bi };

export interface Lens {
  id: LensId;
  slug: Bi;
  name: Bi;
  short: Bi;
  about: Bi;
}

export interface ThemeLens {
  lede: Bi;
  body: Block[];
}

export interface Theme {
  id: string;
  /** Prefijo de los códigos de gráfico (IA-G1, CO-G1...): identificador único y citable */
  code: string;
  slug: Bi;
  title: Bi;
  status: "published" | "upcoming";
  dek?: Bi;
  published?: string;
  /** Fecha de la última revisión a fondo, si la hubo (se muestra junto a la de publicación) */
  updated?: string;
  /** Desempate si dos temas se publican el mismo día (menor = antes) */
  order?: number;
  /** Gráfico de apertura propio del tema, bajo el titular (ver OPENERS en views/Theme.astro) */
  opener?: "models-units";
  lenses?: Record<LensId, ThemeLens>;
  /** Notas de otros temas que adelantaron este (se listan en la página del tema) */
  notes?: string[];
  /** Fuentes de las afirmaciones del texto que no salen de los gráficos (leyes, informes...) */
  sources?: { name: string; url: string }[];
}

export interface Note {
  /** Identificador del calendario editorial, en minúsculas: "n01" */
  id: string;
  /** "analisis": pieza larga con secciones e índice. Por defecto, nota breve */
  kind?: "nota" | "analisis";
  /** Código visible y citable: "N01". Los gráficos se numeran N01-1, N01-2... */
  code: string;
  slug: Bi;
  title: Bi;
  dek: Bi;
  published: string;
  /** Fecha de la última revisión del texto, si la hubo */
  updated?: string;
  /** Mirada desde la que se cuenta */
  lens: LensId;
  /** Tema al que pertenece (id de un tema publicado) */
  theme: string;
  body: Block[];
  /** Fuentes de las afirmaciones del texto que no salen de los gráficos (leyes, informes...) */
  sources?: { name: string; url: string }[];
}

/** Atajo para párrafos bilingües */
export const p = (es: string, en: string): Block => ({ p: { es, en } });

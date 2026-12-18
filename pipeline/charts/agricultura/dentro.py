"""Agricultura. Mirada 3: superficie ecológica y renta agraria por trabajador en cada país."""

from lib import geo, sources
from lib.output import chart

from ..common import eurostat_source, from_eurostat

ORG_BASE, ORG_YEAR = "2019", "2024"
ORG_TARGET = 25


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def miles_es(x: float) -> str:
    return f"{x:,.0f}".replace(",", ".")


def names(codes: list[str], lang: str) -> str:
    sep = " y " if lang == "es" else " and "
    ns = [geo.name(c, lang) for c in codes]
    return ns[0] if len(ns) == 1 else ", ".join(ns[:-1]) + sep + ns[-1]


def ecologica_paises():
    years = [str(y) for y in range(int(ORG_BASE), int(ORG_YEAR) + 1)]
    raw = sources.eurostat("sdg_02_40", unit="PC_UAA", time=years)
    allrows = [r for r in from_eurostat(raw, []) if r["geo"] in geo.EU27 or r["geo"] == "EU27"]
    v = {(r["geo"], r["time"]): round(r["value"], 1) for r in allrows}
    flags = {(r["geo"], r["time"]): r.get("flag", "") for r in allrows}
    out = [{"geo": r["geo"], "time": r["time"], "value": round(r["value"], 1)} for r in allrows if r["time"] == ORG_YEAR]
    s = {r["geo"]: r["value"] for r in out}
    countries = sorted((c for c in geo.EU27 if c in s), key=lambda c: -s[c])
    missing = sorted((c for c in geo.EU27 if c not in s), key=lambda c: geo.name(c, "es"))
    last = {c: max(t for (g, t) in v if g == c) for c in [*missing, "EU27"]}
    top = countries[0]
    above20 = [c for c in countries if s[c] >= 20]
    below5 = [c for c in countries if s[c] < 5]
    estimated = sorted((c for c in countries if "e" in flags.get((c, ORG_YEAR), "")), key=lambda c: geo.name(c, "es"))
    assert len(countries) == 25 and missing == ["AUT", "GRC"] and "EU27" not in s and top == "EST", (missing, top)
    assert max(s.values()) < ORG_TARGET and above20 == ["EST", "PRT"] and last == {"AUT": "2020", "GRC": "2021", "EU27": "2020"}, (above20, last)
    pt0 = v[("PRT", ORG_BASE)]
    top2020 = max((c for c in geo.EU27 if (c, "2020") in v), key=lambda c: v[(c, "2020")])
    assert top2020 == "AUT", top2020
    return chart(
        id="agd1-superficie-ecologica",
        lens="dentro", theme="agricultura",
        title={"es": f"Ningún país con datos de {ORG_YEAR} llega al {ORG_TARGET} % de tierra en ecológico; {geo.name(top, 'es')}, el que más se acerca, el {fmt_es(s[top])} %",
               "en": f"No country with {ORG_YEAR} data has {ORG_TARGET}% of its farmland organic; {geo.name(top, 'en')} comes closest, at {s[top]:g}%"},
        subtitle={"es": f"Superficie de agricultura ecológica (certificada o en conversión), en % de la superficie agraria utilizada, {ORG_YEAR}. Faltan {names(missing, 'es')}",
                  "en": f"Area under organic farming (certified or in conversion), as % of utilised agricultural area, {ORG_YEAR}. {names(missing, 'en')} are missing"},
        unit={"es": "% de la superficie agraria", "en": "% of agricultural area"},
        source=eurostat_source("sdg_02_40"),
        notes={"es": [f"Tierras cultivadas o en pasto según el reglamento europeo de producción ecológica, ya certificadas o en los años de conversión, en % de toda la superficie agraria utilizada (sin huertos familiares). La línea marca el {ORG_TARGET} % que la estrategia «De la granja a la mesa» fija para el conjunto de la UE en 2030; no es un objetivo para cada país.",
                      f"Eurostat no publica el dato de Austria desde {last['AUT']} (entonces, el {fmt_es(v[('AUT', last['AUT'])])} %, el más alto de la UE), el de Grecia desde {last['GRC']} ({fmt_es(v[('GRC', last['GRC'])])} %) ni el total de la UE desde {last['EU27']} ({fmt_es(v[('EU27', last['EU27'])])} %, estimado).",
                      f"Los datos de {ORG_YEAR} de {names(estimated, 'es')} son estimaciones. En Portugal, la superficie pasa del {fmt_es(pt0)} % en {ORG_BASE} al {fmt_es(v[('PRT', '2023')])} % en 2023, un salto que conviene leer con cautela."],
               "en": [f"Land farmed or grazed under the EU organic production regulation, already certified or in the conversion years, as % of all utilised agricultural area (excluding kitchen gardens). The line marks the {ORG_TARGET}% that the Farm to Fork strategy sets for the EU as a whole by 2030; it is not a target for each country.",
                      f"Eurostat has not published the figure for Austria since {last['AUT']} (then {v[('AUT', last['AUT'])]:g}%, the highest in the EU), for Greece since {last['GRC']} ({v[('GRC', last['GRC'])]:g}%) or the EU total since {last['EU27']} ({v[('EU27', last['EU27'])]:g}%, estimated).",
                      f"The {ORG_YEAR} figures for {names(sorted(estimated, key=lambda c: geo.name(c, 'en')), 'en')} are estimates. In Portugal, the area goes from {pt0:g}% in {ORG_BASE} to {v[('PRT', '2023')]:g}% in 2023, a jump that should be read with caution."]},
        rows=sorted(out, key=lambda r: r["geo"]),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"targets": [{"value": ORG_TARGET, "label": {"es": f"Objetivo UE 2030: {ORG_TARGET} %", "en": f"EU 2030 target: {ORG_TARGET}%"}}],
               "below5": below5},
    )


INC_BASE, INC_YEAR, INC_EST = "2015", "2025", "2026"


def renta_paises():
    raw = sources.eurostat("aact_eaa06", indic_agr="RFI_AWU_CLV", unit="CLV20_EUR_AWU", time=[INC_BASE, INC_YEAR, INC_EST])
    allrows = [r for r in from_eurostat(raw, []) if r["geo"] in geo.EU27 or r["geo"] == "EU27"]
    v = {(r["geo"], r["time"]): round(r["value"]) for r in allrows}
    out = [{"geo": r["geo"], "time": r["time"], "value": round(r["value"])} for r in allrows if r["time"] in (INC_BASE, INC_YEAR)]
    countries = [c for c in geo.EU27 if (c, INC_BASE) in v and (c, INC_YEAR) in v]
    up = [c for c in countries if v[(c, INC_YEAR)] > v[(c, INC_BASE)]]
    down = [c for c in countries if c not in up]
    pct = lambda g: round(100 * (v[(g, INC_YEAR)] / v[(g, INC_BASE)] - 1), 1)
    eu = pct("EU27")
    hi = max(countries, key=lambda c: v[(c, INC_YEAR)])
    lo = min(countries, key=lambda c: v[(c, INC_YEAR)])
    est_eu = round(100 * (v[("EU27", INC_EST)] / v[("EU27", INC_YEAR)] - 1), 1)
    est_down = [c for c in countries if (c, INC_EST) in v and v[(c, INC_EST)] < v[(c, INC_YEAR)]]
    assert len(countries) == 27 and down == ["MLT"] and hi == "DNK" and lo == "ROU" and est_eu < 0, (down, hi, lo, est_eu)
    return chart(
        id="agd2-renta-trabajador",
        lens="dentro", theme="agricultura",
        title={"es": f"La renta agraria real por trabajador ha subido desde {INC_BASE} en {len(up)} de los 27 países; en la UE, un {fmt_es(eu)} %",
               "en": f"Real farm income per worker has risen since {INC_BASE} in {len(up)} of the 27 countries; in the EU, by {eu:g}%"},
        subtitle={"es": f"Renta real de los factores de la agricultura por unidad de trabajo anual, en euros a precios de 2020, {INC_BASE} y {INC_YEAR}. En {geo.name(hi, 'es')}, {miles_es(v[(hi, INC_YEAR)])}; en {geo.name(lo, 'es')}, {miles_es(v[(lo, INC_YEAR)])}",
                  "en": f"Real agricultural factor income per annual work unit, in euros at 2020 prices, {INC_BASE} and {INC_YEAR}. In {geo.name(hi, 'en')}, {v[(hi, INC_YEAR)]:,}; in {geo.name(lo, 'en')}, {v[(lo, INC_YEAR)]:,}"},
        unit={"es": "euros de 2020 por unidad de trabajo", "en": "2020 euros per work unit"},
        source=eurostat_source("aact_eaa06"),
        notes={"es": ["Es el «indicador A» de las cuentas económicas de la agricultura: la renta de los factores (con las subvenciones incluidas) descontada la inflación general y dividida por las unidades de trabajo anual, que equivalen a una persona a jornada completa. Cuenta a asalariados, agricultores y familiares que trabajan en la explotación.",
                      f"Mide la renta por trabajador del sector, no la de cada hogar agrícola: si el número de trabajadores baja, la renta por trabajador sube aunque la renta total no cambie. Los niveles están en euros con los tipos de cambio de 2020, no en paridad de poder adquisitivo.",
                      f"La primera estimación de Eurostat para {INC_EST} apunta a una caída del {fmt_es(abs(est_eu))} % en la UE y a bajadas en {len(est_down)} países. Es provisional y no está en el gráfico."],
               "en": ["This is «indicator A» of the economic accounts for agriculture: factor income (subsidies included) deflated by general inflation and divided by annual work units, each equal to one full-time person. It counts employees, farmers and family members working on the farm.",
                      "It measures income per worker in the sector, not the income of each farm household: if the number of workers falls, income per worker rises even if total income does not change. Levels are in euros at 2020 exchange rates, not in purchasing power parities.",
                      f"Eurostat's first estimate for {INC_EST} points to a fall of {abs(est_eu):g}% in the EU and to declines in {len(est_down)} countries. It is provisional and not shown in the chart."]},
        rows=sorted(out, key=lambda r: (r["geo"], r["time"])),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"change_pct": {g: pct(g) for g in ["EU27", *countries]}, "estimate": {"time": INC_EST, "EU27_change_pct": est_eu, "countries_down": len(est_down)}},
    )


BUILDERS = [ecologica_paises, renta_paises]

"""Salarios. Mirada 3: salario mínimo en euros y en poder adquisitivo, y trabajadores pobres por país."""

from lib import geo, sources
from lib.output import chart

from ..common import eurostat_source, from_eurostat

MW_PERIOD = "2026-S2"
CURRENCIES = {
    "EUR": {"es": "En euros", "en": "In euros"},
    "PPS": {"es": "En poder adquisitivo (EPA)", "en": "In purchasing power (PPS)"},
}


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def miles_es(x: float) -> str:
    return f"{x:,.0f}".replace(",", ".")


def names(codes: list[str], lang: str) -> str:
    sep = " y " if lang == "es" else " and "
    ns = [geo.name(c, lang) for c in codes]
    return ns[0] if len(ns) == 1 else ", ".join(ns[:-1]) + sep + ns[-1]


def minimo_euros_epa():
    raw = from_eurostat(sources.eurostat("earn_mw_cur", currency=list(CURRENCIES), time=MW_PERIOD), ["currency"])
    out = [{"geo": r["geo"], "time": MW_PERIOD, "currency": r["currency"], "value": round(r["value"])}
           for r in raw if r["geo"] in geo.EU27 or r["geo"] == "USA"]
    v = {(r["geo"], r["currency"]): r["value"] for r in out}
    countries = [c for c in geo.EU27 if (c, "EUR") in v and (c, "PPS") in v]
    eur = sorted(countries, key=lambda c: -v[(c, "EUR")])
    pps = sorted(countries, key=lambda c: -v[(c, "PPS")])
    r_eur = round(v[(eur[0], "EUR")] / v[(eur[-1], "EUR")], 1)
    r_pps = round(v[(pps[0], "PPS")] / v[(pps[-1], "PPS")], 1)
    no_mw = sorted((c for c in geo.EU27 if c not in countries), key=lambda c: geo.name(c, "es"))
    pps_above_eur = [c for c in countries if v[(c, "PPS")] > v[(c, "EUR")]]
    assert len(countries) == 22 and eur[0] == "LUX" and eur[-1] == "BGR" and pps[0] == "DEU" and pps[-1] == "EST", (eur, pps)
    assert no_mw == ["AUT", "DNK", "FIN", "ITA", "SWE"] and v[("USA", "PPS")] < v[(pps[-1], "PPS")], no_mw
    return chart(
        id="sld1-minimo-euros-epa",
        lens="dentro", theme="salarios",
        title={"es": f"En euros, el salario mínimo más alto de la UE es {fmt_es(r_eur)} veces el más bajo; en poder adquisitivo, {fmt_es(r_pps)} veces",
               "en": f"In euros, the EU's highest minimum wage is {r_eur:g} times the lowest; in purchasing power, {r_pps:g} times"},
        subtitle={"es": f"Salario mínimo mensual bruto, en euros y en estándares de poder adquisitivo (EPA), segundo semestre de 2026. Luxemburgo, {miles_es(v[('LUX', 'EUR')])} euros; Bulgaria, {miles_es(v[('BGR', 'EUR')])}",
                  "en": f"Gross monthly minimum wage, in euros and in purchasing power standards (PPS), second half of 2026. Luxembourg, {v[('LUX', 'EUR')]:,} euros; Bulgaria, {v[('BGR', 'EUR')]:,}"},
        unit={"es": "euros o EPA al mes", "en": "euros or PPS per month"},
        source=eurostat_source("earn_mw_cur"),
        notes={"es": ["Salario mínimo legal mensual, antes de impuestos y cotizaciones del trabajador, a 1 de julio de 2026. Donde se cobra en más de doce pagas al año (como en España, con catorce), Eurostat lo reparte en doce. El estándar de poder adquisitivo (EPA) descuenta el nivel de precios de cada país: con un EPA se compra lo mismo en todos.",
                      f"{names(no_mw, 'es')} no tienen salario mínimo legal: lo fijan los convenios colectivos. Para comparar, Eurostat publica el mínimo federal de EE. UU.: {miles_es(v[('USA', 'EUR')])} euros y {miles_es(v[('USA', 'PPS')])} EPA al mes, menos en poder adquisitivo que cualquier país de la UE; muchos estados tienen uno más alto.",
                      f"En {len(pps_above_eur)} países el salario mínimo vale más en EPA que en euros, porque allí los precios son más bajos que la media de la UE. Es el salario mínimo general: algunos países tienen mínimos más bajos para jóvenes o aprendices."],
               "en": ["Monthly statutory minimum wage, before income tax and employee contributions, on 1 July 2026. Where it is paid in more than twelve instalments a year (as in Spain, with fourteen), Eurostat spreads it over twelve. The purchasing power standard (PPS) takes out each country's price level: one PPS buys the same everywhere.",
                      f"{names(no_mw, 'en')} have no statutory minimum wage: it is set by collective agreements. For comparison, Eurostat publishes the US federal minimum: {v[('USA', 'EUR')]:,} euros and {v[('USA', 'PPS')]:,} PPS a month, less in purchasing power than any EU country; many states have a higher one.",
                      f"In {len(pps_above_eur)} countries the minimum wage is worth more in PPS than in euros, because prices there are below the EU average. This is the general minimum wage: some countries have lower minimums for young people or apprentices."]},
        rows=sorted(out, key=lambda r: (r["geo"], r["currency"])),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"dimensions": {"currency": CURRENCIES}, "ratio_eur": r_eur, "ratio_pps": r_pps},
    )


POV_BASE, POV_YEAR = "2019", "2025"


def pobreza_paises():
    raw = from_eurostat(sources.eurostat("ilc_iw01", wstatus="EMP", sex="T", age="Y_GE18", time=[POV_BASE, POV_YEAR]), [])
    out = [{"geo": r["geo"], "time": r["time"], "value": round(r["value"], 1)} for r in raw if r["geo"] in geo.EU27 or r["geo"] == "EU27"]
    v = {(r["geo"], r["time"]): r["value"] for r in out}
    countries = [c for c in geo.EU27 if (c, POV_BASE) in v and (c, POV_YEAR) in v]
    down = [c for c in countries if v[(c, POV_YEAR)] < v[(c, POV_BASE)]]
    up = [c for c in countries if v[(c, POV_YEAR)] > v[(c, POV_BASE)]]
    same = [c for c in countries if c not in down and c not in up]
    ranked = sorted(countries, key=lambda c: -v[(c, POV_YEAR)])
    top, low = ranked[0], ranked[-1]
    assert len(countries) == 27 and top == "BGR" and low == "FIN" and ranked[1] == "ESP" and same == ["CYP"] and len(down) == 14 and v[("EU27", POV_YEAR)] < v[("EU27", POV_BASE)], ranked[:3]
    return chart(
        id="sld2-pobreza-trabajadores",
        lens="dentro", theme="salarios",
        title={"es": f"El riesgo de pobreza de quien trabaja va del {fmt_es(v[(low, POV_YEAR)])} % en Finlandia al {fmt_es(v[(top, POV_YEAR)])} % en Bulgaria",
               "en": f"The at-risk-of-poverty rate of people in work ranges from {v[(low, POV_YEAR)]:g}% in Finland to {v[(top, POV_YEAR)]:g}% in Bulgaria"},
        subtitle={"es": f"Ocupados de 18 años o más en riesgo de pobreza, en % de los ocupados, {POV_BASE} y {POV_YEAR}. En la UE, del {fmt_es(v[('EU27', POV_BASE)])} % al {fmt_es(v[('EU27', POV_YEAR)])} %; ha bajado en {len(down)} países",
                  "en": f"People in work aged 18 or over at risk of poverty, as % of those in work, {POV_BASE} and {POV_YEAR}. In the EU, from {v[('EU27', POV_BASE)]:g}% to {v[('EU27', POV_YEAR)]:g}%; it has fallen in {len(down)} countries"},
        unit={"es": "% de los ocupados", "en": "% of people in work"},
        source=eurostat_source("ilc_iw01"),
        notes={"es": ["Personas de 18 años o más ocupadas la mayor parte del año anterior que viven en un hogar con una renta disponible por debajo del 60 % de la mediana de su país. Es el indicador de pobreza laboral de la UE (EU-SILC).",
                      f"El umbral de pobreza es relativo y cambia con la renta de cada país: si suben todas las rentas, el porcentaje puede no moverse. Ha subido en {len(up)} países ({names(sorted(up, key=lambda c: geo.name(c, 'es')), 'es')}) y no ha cambiado en {names(same, 'es')}.",
                      "La encuesta pregunta por la renta del año anterior: los datos de 2025 reflejan rentas de 2024. Algunos países han cambiado la encuesta en estos años, lo que puede mover la serie."],
               "en": ["People aged 18 or over in work for most of the previous year who live in a household with disposable income below 60% of their country's median. It is the EU's in-work poverty indicator (EU-SILC).",
                      f"The poverty line is relative and moves with each country's income: if all incomes rise, the percentage may not change. It has risen in {len(up)} countries ({names(sorted(up, key=lambda c: geo.name(c, 'en')), 'en')}) and is unchanged in {names(same, 'en')}.",
                      "The survey asks about income in the previous year: the 2025 data reflect 2024 incomes. Some countries have changed their survey in these years, which can move the series."]},
        rows=sorted(out, key=lambda r: (r["geo"], r["time"])),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"down": down, "up": up},
    )


BUILDERS = [minimo_euros_epa, pobreza_paises]

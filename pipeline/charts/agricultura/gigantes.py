"""Agricultura. Mirada 1: peso del campo en el empleo y rendimiento de los cereales en la UE, EE. UU. y China."""

from lib import geo
from lib.output import chart

from ..common import worldbank_rows, worldbank_source

FIRST, LAST = 2000, 2025
BLOCS = ["EU27", "USA", "CHN"]


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def bloc_rows(indicator: str, digits: int) -> list[dict]:
    rows = [r for r in worldbank_rows(indicator, FIRST, LAST) if r["geo"] in BLOCS]
    for r in rows:
        r["value"] = round(r["value"], digits)
    return rows


def last_year(v: dict, g: str) -> str:
    return max(t for (gg, t) in v if gg == g)


def empleo_bloques():
    rows = bloc_rows("SL.AGR.EMPL.ZS", 1)
    v = {(r["geo"], r["time"]): r["value"] for r in rows}
    ly = {g: last_year(v, g) for g in BLOCS}
    eu, us, cn = (v[(g, ly[g])] for g in BLOCS)
    eu0, us0, cn0 = (v[(g, str(FIRST))] for g in BLOCS)
    # Peso en el PIB (valor añadido), para la nota
    gdp = {(r["geo"], r["time"]): round(r["value"], 1) for r in bloc_rows("NV.AGR.TOTL.ZS", 1)}
    gly = {g: last_year(gdp, g) for g in BLOCS}
    assert all(t == str(LAST) for t in ly.values()), ly
    assert gly == {"EU27": "2025", "USA": "2024", "CHN": "2025"}, gly
    assert cn > 5 * eu and eu > 2 * us and cn0 >= 50 and eu < eu0 / 2, (eu, us, cn, eu0, cn0)
    return chart(
        id="agg1-empleo-agrario",
        lens="gigantes", theme="agricultura",
        title={"es": f"En China, el {fmt_es(cn)} % de los ocupados trabaja en el campo; en la UE, el {fmt_es(eu)} %, y en EE. UU., el {fmt_es(us)} %",
               "en": f"In China, {cn:g}% of workers are employed in farming; in the EU, {eu:g}%, and in the US, {us:g}%"},
        subtitle={"es": f"Empleo en agricultura, silvicultura y pesca, en % del empleo total, {FIRST}-{LAST}. En {FIRST}: China, {fmt_es(cn0)} %; UE, {fmt_es(eu0)} %",
                  "en": f"Employment in agriculture, forestry and fishing, as % of total employment, {FIRST}-{LAST}. In {FIRST}: China, {cn0:g}%; EU, {eu0:g}%"},
        unit={"es": "% del empleo", "en": "% of employment"},
        source=worldbank_source("SL.AGR.EMPL.ZS", "Empleo en agricultura (% del empleo total), estimaciones modelizadas de la OIT"),
        notes={"es": ["Personas ocupadas en agricultura, ganadería, silvicultura, caza y pesca, en % de todas las personas ocupadas. Son estimaciones modelizadas de la Organización Internacional del Trabajo (OIT) a partir de las encuestas de población activa de cada país.",
                      f"El peso del sector en la economía es menor que en el empleo. Su valor añadido supone el {fmt_es(gdp[('EU27', gly['EU27'])])} % del PIB en la UE ({gly['EU27']}), el {fmt_es(gdp[('USA', gly['USA'])])} % en EE. UU. ({gly['USA']}) y el {fmt_es(gdp[('CHN', gly['CHN'])])} % en China ({gly['CHN']}), según el Banco Mundial (NV.AGR.TOTL.ZS).",
                      "Las estimaciones de la OIT para los últimos años pueden revisarse cuando llegan las encuestas nacionales. Las definiciones de ocupado no son idénticas en todos los países."],
               "en": ["People employed in agriculture, livestock, forestry, hunting and fishing, as % of all employed people. These are modelled estimates by the International Labour Organization (ILO) based on each country's labour force surveys.",
                      f"The sector weighs less in the economy than in employment. Its value added is {gdp[('EU27', gly['EU27'])]:g}% of GDP in the EU ({gly['EU27']}), {gdp[('USA', gly['USA'])]:g}% in the US ({gly['USA']}) and {gdp[('CHN', gly['CHN'])]:g}% in China ({gly['CHN']}), according to the World Bank (NV.AGR.TOTL.ZS).",
                      "ILO estimates for recent years may be revised when national surveys come in. The definition of employment is not identical in every country."]},
        rows=rows,
        geos=geo.geo_table(r["geo"] for r in rows),
        extra={"gdp_share": {g: {"time": gly[g], "value": gdp[(g, gly[g])]} for g in BLOCS}},
    )


def cereales_bloques():
    rows = bloc_rows("AG.YLD.CREL.KG", 0)
    for r in rows:
        r["value"] = round(r["value"] / 1000, 2)  # toneladas por hectárea
    v = {(r["geo"], r["time"]): r["value"] for r in rows}
    ly = {g: last_year(v, g) for g in BLOCS}
    eu, us, cn = (v[(g, ly[g])] for g in BLOCS)
    eu0, us0, cn0 = (v[(g, str(FIRST))] for g in BLOCS)
    assert ly == {"EU27": "2023", "USA": "2024", "CHN": "2024"}, ly
    assert us > cn > eu and cn0 > eu0, (eu, us, cn, eu0, cn0)
    # Años en los que China supera a la UE
    cn_above = [t for t in sorted({t for (_, t) in v}) if ("CHN", t) in v and ("EU27", t) in v and v[("CHN", t)] > v[("EU27", t)]]
    rows = sorted(rows, key=lambda r: (r["geo"], r["time"]))
    t1 = lambda x: f"{x:.1f}"
    return chart(
        id="agg2-rendimiento-cereal",
        lens="gigantes", theme="agricultura",
        title={"es": f"Una hectárea de cereal da {fmt_es(float(t1(us)))} toneladas en EE. UU. y {fmt_es(float(t1(cn)))} en China; en la UE, {fmt_es(float(t1(eu)))}",
               "en": f"A hectare of cereals yields {t1(us)} tonnes in the US and {t1(cn)} in China; in the EU, {t1(eu)}"},
        subtitle={"es": f"Rendimiento de los cereales, en toneladas por hectárea cosechada, {FIRST}-{ly['USA']} (UE, hasta {ly['EU27']})",
                  "en": f"Cereal yield, in tonnes per harvested hectare, {FIRST}-{ly['USA']} (EU, up to {ly['EU27']})"},
        unit={"es": "toneladas por hectárea", "en": "tonnes per hectare"},
        source=worldbank_source("AG.YLD.CREL.KG", "Rendimiento de los cereales (kg por hectárea), datos de la FAO"),
        notes={"es": ["Producción de cereales en grano (trigo, maíz, arroz, cebada, avena, centeno, mijo, sorgo y otros) dividida por la superficie cosechada. El Banco Mundial lo publica en kilos por hectárea; aquí se pasa a toneladas.",
                      "El rendimiento depende de qué cereal se cultiva (el maíz suele dar más grano por hectárea que el trigo o la cebada), así que la mezcla de cultivos de cada bloque influye en la comparación. También influyen el clima, el riego y el uso de fertilizantes, y una mala cosecha por sequía mueve la media de un año a otro.",
                      f"La serie de la UE (los 27 países actuales) llega a {ly['EU27']}; la de EE. UU. y China, a {ly['USA']}. China tiene un rendimiento más alto que la UE en {len(cn_above)} de los {len({t for (g, t) in v if g == 'EU27'})} años con dato de los dos."],
               "en": ["Production of cereal grains (wheat, maize, rice, barley, oats, rye, millet, sorghum and others) divided by the harvested area. The World Bank publishes it in kilograms per hectare; here it is converted to tonnes.",
                      "Yield depends on which cereal is grown (maize usually produces more grain per hectare than wheat or barley), so each bloc's crop mix affects the comparison. Climate, irrigation and fertiliser use also matter, and a drought-hit harvest moves the average from one year to the next.",
                      f"The EU series (today's 27 countries) runs to {ly['EU27']}; the US and Chinese series, to {ly['USA']}. China has a higher yield than the EU in {len(cn_above)} of the {len({t for (g, t) in v if g == 'EU27'})} years with data for both."]},
        rows=rows,
        geos=geo.geo_table(r["geo"] for r in rows),
    )


BUILDERS = [empleo_bloques, cereales_bloques]

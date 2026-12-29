"""N16. Jóvenes de 15 a 29 años que ni estudian ni trabajan, por país, frente al objetivo de la UE para 2030.

El Plan de Acción del Pilar Europeo de Derechos Sociales (Comisión Europea, marzo de 2021, COM(2021) 102)
pide reducir la tasa de ninis de 15 a 29 años del 12,6 % (2019) al 9 % en 2030. El tema Empleo publica en su texto
la tasa total de 2015 y 2025 (UE, España, máximo y mínimo): esta nota aporta el objetivo, la diferencia entre
mujeres y hombres y qué parte de los ninis no cuenta como parada.
"""

from lib import geo, sources
from lib.output import chart

from ..common import eurostat_source, from_eurostat

END = "2025"
TARGET = 9

SEX = {
    "T": {"es": "Total", "en": "Total"},
    "F": {"es": "Mujeres", "en": "Women"},
    "M": {"es": "Hombres", "en": "Men"},
}

COMMON_NOTES = {
    "es": ["Jóvenes de 15 a 29 años que no tienen empleo y no han recibido ninguna educación ni formación, reglada o no, en las cuatro semanas anteriores a la Encuesta de Población Activa de la UE, en % de todos los jóvenes de esa edad.",
           "No es la tasa de paro juvenil: esta se calcula sobre los jóvenes que trabajan o buscan empleo, y aquí el denominador es toda la población de 15 a 29 años, y cuentan también los que no buscan trabajo.",
           "Francia y España tienen una definición que difiere de la común (marca «d» de Eurostat) y Dinamarca, una ruptura de serie en 2025 (marca «b»)."],
    "en": ["Young people aged 15 to 29 who are not employed and have received no education or training, formal or non-formal, in the four weeks before the EU Labour Force Survey, as % of all young people of that age.",
           "This is not the youth unemployment rate: that is calculated over young people who work or look for work, while here the denominator is the whole population aged 15 to 29, and those not looking for work are counted too.",
           "France and Spain use a definition that differs from the common one (Eurostat flag \"d\") and Denmark has a break in series in 2025 (flag \"b\")."],
}


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def _rows(wstatus):
    raw = sources.eurostat("edat_lfse_20", age="Y15-29", training="NO_FE_NO_NFE", unit="PC",
                           sex=list(SEX), wstatus=wstatus, time=END)
    return [r for r in from_eurostat(raw, ["sex", "wstatus"]) if r["geo"] in geo.EU27 or r["geo"] == "EU27"]


def _clean(r, **extra):
    out = {"geo": r["geo"], "time": r["time"], "sex": r["sex"], "value": r["value"], **extra}
    if r.get("flag"):
        out["flag"] = r["flag"]
    return out


def ninis_paises():
    rows = [_clean(r) for r in _rows("NEMP")]
    v = {(r["geo"], r["sex"]): r["value"] for r in rows}
    assert all((g, s) in v for g in geo.EU27 + ["EU27"] for s in SEX)
    below = [c for c in geo.EU27 if v[(c, "T")] < TARGET]
    assert sorted(below) == ["CZE", "DNK", "IRL", "MLT", "NLD", "PRT", "SVN", "SWE"], below
    assert v[("LUX", "T")] == 9.0 and v[("EU27", "T")] == 11.0
    women_more = [c for c in geo.EU27 if v[(c, "F")] > v[(c, "M")]]
    assert len(women_more) == 22, len(women_more)
    return chart(
        id="n16-ninis-paises",
        lens="dentro", theme="empleo",
        title={"es": f"{len(below)} de los 27 países ya tienen menos del {TARGET} % de jóvenes que ni estudian ni trabajan, el objetivo para 2030",
               "en": f"{len(below)} of the 27 countries already have under {TARGET}% of young people neither working nor studying, the 2030 target"},
        subtitle={"es": f"Jóvenes de 15 a 29 años que ni trabajan ni reciben educación o formación, en % de los jóvenes de esa edad, {END}. Objetivo de la UE para 2030: {TARGET} %",
                  "en": f"Young people aged 15 to 29 neither in employment nor in education or training, as % of all young people that age, {END}. EU target for 2030: {TARGET}%"},
        unit={"es": "% de los jóvenes de 15 a 29 años", "en": "% of people aged 15 to 29"},
        source=eurostat_source("edat_lfse_20"),
        notes={"es": COMMON_NOTES["es"] + [
                   f"El objetivo del {TARGET} % para 2030 es para la UE en conjunto, no para cada país: lo fija el Plan de Acción del Pilar Europeo de Derechos Sociales (Comisión Europea, 2021), que partía del 12,6 % de 2019. En esta tabla de Eurostat, la tasa de 2019 es del 12,5 %, y en 2021 hay una ruptura de serie en la UE (marca «b»)."],
               "en": COMMON_NOTES["en"] + [
                   f"The {TARGET}% target for 2030 applies to the EU as a whole, not to each country: it was set by the European Pillar of Social Rights Action Plan (European Commission, 2021), which started from 12.6% in 2019. In this Eurostat table, the 2019 rate is 12.5%, and there is a break in series for the EU in 2021 (flag \"b\")."]},
        rows=sorted(rows, key=lambda r: (r["sex"], r["geo"])),
        geos=geo.geo_table(r["geo"] for r in rows),
        extra={"dimensions": {"sex": SEX},
               "targets": [{"value": TARGET, "label": {"es": f"Objetivo UE 2030: {TARGET} %", "en": f"EU 2030 target: {TARGET}%"}}]},
    )


def ninis_inactivos():
    raw = _rows(["NEMP", "INAC"])
    v = {(r["geo"], r["sex"], r["wstatus"]): r for r in raw}
    out = []
    for g in geo.EU27 + ["EU27"]:
        for s in SEX:
            inac, nemp = v[(g, s, "INAC")], v[(g, s, "NEMP")]
            out.append(_clean(inac, value=round(100 * inac["value"] / nemp["value"], 1)))
    t = {(r["geo"], r["sex"]): r["value"] for r in out}
    order = sorted(geo.EU27, key=lambda c: -t[(c, "T")])
    assert (t[("EU27", "T")], t[("EU27", "F")], t[("EU27", "M")]) == (61.8, 69.4, 53.0)
    assert order[0] == "BGR" and t[("BGR", "T")] == 81.9 and order[-1] == "PRT", order
    return chart(
        id="n16-ninis-inactivos",
        lens="dentro", theme="empleo",
        title={"es": "En la UE, 6 de cada 10 jóvenes que ni estudian ni trabajan no cuentan como parados; en Bulgaria, 8 de cada 10",
               "en": "In the EU, 6 in 10 young people neither working nor studying do not count as unemployed; in Bulgaria, 8 in 10"},
        subtitle={"es": f"Jóvenes de 15 a 29 años inactivos (no buscan empleo o no pueden empezar a trabajar), en % de los que ni trabajan ni reciben educación o formación, {END}",
                  "en": f"Inactive young people aged 15 to 29 (not looking for work or not available to start), as % of those neither in employment nor in education or training, {END}"},
        unit={"es": "% de los jóvenes que ni estudian ni trabajan", "en": "% of young people not in employment, education or training"},
        source=eurostat_source("edat_lfse_20"),
        notes={"es": [
                   "Qué parte de los jóvenes de 15 a 29 años que ni trabajan ni reciben educación o formación es inactiva: no busca empleo, o lo busca pero no puede empezar a trabajar en dos semanas. El resto está parado según la definición de la OIT.",
                   "Se calcula aquí dividiendo la tasa de inactivos entre la tasa total, las dos en % de los jóvenes y redondeadas a una décima por Eurostat: el resultado puede variar en algún punto, sobre todo en los países pequeños.",
                   "La encuesta no dice por qué no buscan empleo (cuidado de hijos o familiares, enfermedad, desánimo, esperar a empezar unos estudios). En Luxemburgo, la cifra de inactivos de los hombres tiene baja fiabilidad (marca «u» de Eurostat).",
                   COMMON_NOTES["es"][2]],
               "en": [
                   "The share of young people aged 15 to 29 neither in employment nor in education or training who are inactive: not looking for work, or looking but unable to start within two weeks. The rest are unemployed under the ILO definition.",
                   "Calculated here by dividing the inactive rate by the total rate, both as % of young people and rounded to one decimal by Eurostat: the result may vary by a point or so, especially in small countries.",
                   "The survey does not say why they are not looking for work (caring for children or relatives, illness, discouragement, waiting to start a course). In Luxembourg, the figure for inactive men has low reliability (Eurostat flag \"u\").",
                   COMMON_NOTES["en"][2]]},
        rows=sorted(out, key=lambda r: (r["sex"], r["geo"])),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"dimensions": {"sex": SEX}},
    )


BUILDERS = [ninis_paises, ninis_inactivos]

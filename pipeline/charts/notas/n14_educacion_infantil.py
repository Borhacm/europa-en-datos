"""N14. Menores de 3 años en educación infantil, país por país, frente al objetivo de la UE para 2030.

La Recomendación del Consejo de 8 de diciembre de 2022 (objetivos de Barcelona para 2030, DO C 484, 2022/C 484/01)
fija que al menos el 45 % de los menores de 3 años participe en educación y cuidados de la primera infancia,
según EU-SILC, y toma como referencia la media de 2017 a 2021. El tema Educación no publica este dato: la nota lo enlaza.
"""

from lib import geo, sources
from lib.output import chart

from ..common import eurostat_source, from_eurostat

END = "2025"
BASE_YEARS = [str(y) for y in range(2017, 2022)]
BASE = "2017-2021"
TARGET = 45

DURATION = {
    "TOTAL": {"es": "Total", "en": "Total"},
    "H_GE30": {"es": "30 horas semanales o más", "en": "30 hours a week or more"},
    "H1-29": {"es": "De 1 a 29 horas semanales", "en": "1 to 29 hours a week"},
}
PERIOD = {
    "base": {"es": "Media 2017-2021", "en": "2017-2021 average"},
    "last": {"es": END, "en": END},
}

COMMON_NOTES = {
    "es": ["Niños menores de 3 años que van a educación y cuidados formales de la primera infancia (escuelas infantiles, guarderías y cuidado profesional organizado), en % de todos los niños de esa edad, según la encuesta de condiciones de vida (EU-SILC). La encuesta pregunta por las horas en una semana normal y no tiene en cuenta el cuidado de abuelos, familiares o canguros.",
           "La asistencia total es la suma de «de 1 a 29 horas» y «30 horas o más», calculada aquí con los valores publicados por Eurostat, redondeados a una décima.",
           "Mide asistencia: no dice nada de la calidad de los centros, de su precio ni de cuántas plazas hay. Cuánto tiempo pagan los permisos parentales en cada país influye mucho en a qué edad empiezan los niños."],
    "en": ["Children under 3 in formal early childhood education and care (nurseries, day-care centres and organised professional childminding), as % of all children of that age, from the EU survey on income and living conditions (EU-SILC). The survey asks about hours in a usual week and does not count care by grandparents, relatives or babysitters.",
           "Total attendance is the sum of \"1 to 29 hours\" and \"30 hours or more\", calculated here from the values published by Eurostat, rounded to one decimal place.",
           "It measures attendance: it says nothing about the quality of the centres, their price or how many places there are. How long parental leave is paid in each country strongly affects the age at which children start."],
}
FLAG_NOTES = {
    "es": "Luxemburgo tiene ruptura de serie en 2025 (marca «b» de Eurostat) y el dato de Lituania de 2025 es provisional (marca «p»).",
    "en": "Luxembourg has a break in series in 2025 (Eurostat flag \"b\") and the 2025 figure for Lithuania is provisional (flag \"p\").",
}


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def _eu(rows):
    return [r for r in rows if r["geo"] in geo.EU27 or r["geo"] == "EU27"]


def _rows(years):
    raw = sources.eurostat("ilc_caindformal", age="Y_LT3", unit="PC", duration=["H1-29", "H_GE30"], time=years)
    return _eu(from_eurostat(raw, ["duration"]))


def _totals(rows):
    """Suma de las dos franjas de horas por país y año."""
    v = {(r["geo"], r["time"], r["duration"]): r for r in rows}
    out = {}
    for (g, t, d), r in v.items():
        if d == "H1-29" and (g, t, "H_GE30") in v:
            out[(g, t)] = round(r["value"] + v[(g, t, "H_GE30")]["value"], 1)
    return out


def infantil_paises():
    out = _rows([END])
    flags = {r["geo"]: r["flag"] for r in out if r.get("flag")}
    tot = _totals(out)
    for g in sorted({r["geo"] for r in out}):
        out.append({"geo": g, "time": END, "duration": "TOTAL", "value": tot[(g, END)],
                    **({"flag": flags[g]} if g in flags else {})})
    t = {g: tot[(g, END)] for g in geo.EU27 + ["EU27"]}
    assert len([c for c in geo.EU27 if c in t]) == 27
    order = sorted(geo.EU27, key=lambda c: -t[c])
    above = [c for c in geo.EU27 if t[c] >= TARGET]
    assert order[0] == "DNK" and order[-1] == "SVK" and len(above) == 11, (order[0], order[-1], above)
    assert (t["DNK"], t["SVK"], t["EU27"]) == (67.2, 1.8, 40.5), (t["DNK"], t["SVK"], t["EU27"])
    return chart(
        id="n14-infantil-paises",
        lens="dentro", theme="educacion",
        title={"es": f"En Dinamarca, el {fmt_es(t['DNK'])} % de los menores de 3 años va a educación infantil; en Eslovaquia, el {fmt_es(t['SVK'])} %",
               "en": f"In Denmark, {t['DNK']:g}% of children under 3 attend early childhood education; in Slovakia, {t['SVK']:g}%"},
        subtitle={"es": f"Menores de 3 años en educación y cuidados formales de la primera infancia, en % de los niños de esa edad, {END}. Objetivo de la UE para 2030: {TARGET} %",
                  "en": f"Children under 3 in formal early childhood education and care, as % of all children that age, {END}. EU target for 2030: {TARGET}%"},
        unit={"es": "% de los menores de 3 años", "en": "% of children under 3"},
        source=eurostat_source("ilc_caindformal"),
        notes={"es": COMMON_NOTES["es"] + [
                   f"El objetivo del {TARGET} % para 2030 es el de la Recomendación del Consejo de 8 de diciembre de 2022 sobre los objetivos de Barcelona. A los países que no habían llegado al 33 % les pide crecer un porcentaje de su tasa de 2017-2021, no necesariamente llegar al {TARGET} %. También recomienda que los niños puedan ir al menos 25 horas semanales: la encuesta solo separa menos de 30 horas y 30 o más, así que ese umbral no se puede medir con estos datos.",
                   FLAG_NOTES["es"]],
               "en": COMMON_NOTES["en"] + [
                   f"The {TARGET}% target for 2030 comes from the Council Recommendation of 8 December 2022 on the Barcelona targets. Countries that had not reached 33% are asked to grow by a percentage of their 2017-2021 rate, not necessarily to reach {TARGET}%. It also recommends that children can attend at least 25 hours a week: the survey only separates under 30 hours from 30 or more, so that threshold cannot be measured with these data.",
                   FLAG_NOTES["en"]]},
        rows=sorted(out, key=lambda r: (r["duration"], r["geo"])),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"dimensions": {"duration": DURATION},
               "targets": [{"value": TARGET, "label": {"es": f"Objetivo UE 2030: {TARGET} %", "en": f"EU 2030 target: {TARGET}%"}}]},
    )


def infantil_cambio():
    raw = _rows(BASE_YEARS + [END])
    tot = _totals(raw)
    geos = geo.EU27 + ["EU27"]
    base, last = {}, {}
    for g in geos:
        ys = [tot[(g, y)] for y in BASE_YEARS if (g, y) in tot]
        assert len(ys) == 5 or (g == "ITA" and len(ys) == 4), (g, ys)
        base[g] = round(sum(ys) / len(ys), 1)
        last[g] = tot[(g, END)]
    up = [c for c in geo.EU27 if last[c] > base[c]]
    assert len(up) == 20, len(up)
    assert (base["EU27"], last["EU27"]) == (34.9, 40.5), (base["EU27"], last["EU27"])
    flags = {r["geo"]: r["flag"] for r in raw if r["time"] == END and r.get("flag")}
    out = []
    for g in geos:
        out.append({"geo": g, "time": BASE, "period": "base", "value": base[g]})
        out.append({"geo": g, "time": END, "period": "last", "value": last[g], **({"flag": flags[g]} if g in flags else {})})
    return chart(
        id="n14-infantil-cambio",
        lens="dentro", theme="educacion",
        title={"es": f"La asistencia a educación infantil antes de los 3 años ha subido en {len(up)} de los 27 países desde {BASE}",
               "en": f"Attendance at early childhood education before age 3 has risen in {len(up)} of the 27 countries since {BASE}"},
        subtitle={"es": f"Menores de 3 años en educación y cuidados formales de la primera infancia, en % de los niños de esa edad: media de {BASE} y {END}",
                  "en": f"Children under 3 in formal early childhood education and care, as % of all children that age: {BASE} average and {END}"},
        unit={"es": "% de los menores de 3 años", "en": "% of children under 3"},
        source=eurostat_source("ilc_caindformal"),
        notes={"es": COMMON_NOTES["es"] + [
                   f"La media de {BASE} es la referencia que usa la Recomendación del Consejo de 2022 para fijar el aumento que pide a cada país. Aquí se calcula como media simple de las cinco tasas anuales; en Italia, de cuatro, porque falta 2020. Puede diferir en alguna décima de la que publique la Comisión.",
                   "Entre 2017 y 2025 hay rupturas de serie (marca «b» de Eurostat) en Bélgica, Hungría e Irlanda (2019), Alemania, Francia, Irlanda y Luxemburgo (2020), Francia y Luxemburgo (2022), Dinamarca (2023) y Luxemburgo (2025): en esos países, parte del cambio puede deberse al método. Además, 2020 y 2021 fueron años de pandemia, con centros cerrados en parte del periodo.",
                   FLAG_NOTES["es"]],
               "en": COMMON_NOTES["en"] + [
                   f"The {BASE} average is the baseline the 2022 Council Recommendation uses to set the increase it asks of each country. Here it is calculated as the simple average of the five annual rates; for Italy, of four, because 2020 is missing. It may differ by a tenth or so from any figure published by the Commission.",
                   "Between 2017 and 2025 there are breaks in series (Eurostat flag \"b\") in Belgium, Hungary and Ireland (2019), Germany, France, Ireland and Luxembourg (2020), France and Luxembourg (2022), Denmark (2023) and Luxembourg (2025): in those countries, part of the change may be due to the method. Also, 2020 and 2021 were pandemic years, with centres closed for part of the period.",
                   FLAG_NOTES["en"]]},
        rows=out,
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"dimensions": {"period": PERIOD}},
    )


BUILDERS = [infantil_paises, infantil_cambio]

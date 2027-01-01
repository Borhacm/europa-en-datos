"""Desigualdad. Mirada 2: el objetivo de pobreza de la UE para 2030 y de qué se compone el riesgo de pobreza o exclusión."""

from lib import geo, sources
from lib.output import chart

from ..common import eurostat_source, from_eurostat

BASE, LAST = "2019", "2025"
SERIES = {
    "TOTAL": {"es": "Total", "en": "Total"},
    "Y_LT18": {"es": "Menores", "en": "Children"},
}


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def objetivo_2030():
    raw = from_eurostat(sources.eurostat("ilc_pecs01", geo="EU27_2020", unit="THS_PER"), ["age"])
    ths = {(r["age"], r["time"]): r["value"] for r in raw}
    rows = [{"geo": "EU27", "time": t, "series": a, "value": round(x / 1000, 1)} for (a, t), x in ths.items() if int(t) >= 2015]
    down = round((ths[("TOTAL", BASE)] - ths[("TOTAL", LAST)]) / 1000, 1)
    kids = round((ths[("Y_LT18", LAST)] - ths[("Y_LT18", BASE)]) / 1000, 1)
    goal = round((ths[("TOTAL", BASE)] - 15000) / 1000, 1)
    kids_goal = round((ths[("Y_LT18", BASE)] - 5000) / 1000, 1)
    pct = round(100 * down / 15)
    t19, t25, k19, k25 = (round(ths[k] / 1000, 1) for k in [("TOTAL", BASE), ("TOTAL", LAST), ("Y_LT18", BASE), ("Y_LT18", LAST)])
    assert (down, kids, t19, t25, k19, k25, goal, kids_goal, pct) == (2.8, 0.2, 95.5, 92.7, 19.1, 19.3, 80.5, 14.1, 19), (down, kids, t19, t25, k19, k25, goal, pct)
    return chart(
        id="dse1-objetivo-2030",
        lens="elige", theme="desigualdad",
        title={"es": f"Desde {BASE}, la UE ha reducido en {fmt_es(down)} millones las personas en riesgo de pobreza o exclusión; el objetivo es 15",
               "en": f"Since {BASE}, the EU has cut the number of people at risk of poverty or exclusion by {down:g} million; the goal is 15"},
        subtitle={"es": f"Personas en riesgo de pobreza o exclusión social en la UE, en millones, 2015-{LAST}. Menores de 18 años: {fmt_es(k19)} millones en {BASE} y {fmt_es(k25)} en {LAST}; el objetivo es reducirlos en 5",
                  "en": f"People at risk of poverty or social exclusion in the EU, in millions, 2015-{LAST}. Under-18s: {k19:g} million in {BASE} and {k25:g} in {LAST}; the goal is to cut them by 5"},
        unit={"es": "millones de personas", "en": "million people"},
        source=eurostat_source("ilc_pecs01"),
        notes={"es": ["Personas que están en al menos una de estas tres situaciones: renta por debajo del 60 % de la mediana de su país, carencia material y social severa, o vivir en un hogar con muy baja intensidad de trabajo. Es el indicador con el que la UE sigue su objetivo para 2030.",
                      f"El objetivo es reducir la cifra de {BASE} en al menos 15 millones, 5 de ellos menores: llegar a unos {fmt_es(goal)} millones en total y a {fmt_es(kids_goal)} millones de menores en 2030. Con los datos de {LAST}, se ha recorrido un {pct} % del camino en el total, y el número de menores es {fmt_es(kids)} millones mayor que en {BASE}.",
                      f"El Plan de Acción de 2021 hablaba de unos 91 millones en {BASE}, con los datos de entonces; la serie actual de Eurostat da {fmt_es(t19)} millones para ese año. Eurostat marca como estimados los totales de la UE de 2022 a 2024, y algunos países tienen rupturas de serie."],
               "en": ["People in at least one of three situations: income below 60% of their country's median, severe material and social deprivation, or living in a household with very low work intensity. It is the indicator the EU uses to track its 2030 target.",
                      f"The target is to cut the {BASE} figure by at least 15 million, 5 million of them children: to reach about {goal:g} million in total and {kids_goal:g} million children in 2030. On {LAST} data, {pct}% of the way has been covered for the total, and the number of children is {kids:g} million higher than in {BASE}.",
                      f"The 2021 Action Plan spoke of about 91 million in {BASE}, on the data available then; Eurostat's current series gives {t19:g} million for that year. Eurostat flags the EU totals for 2022 to 2024 as estimates, and some countries have breaks in series."]},
        rows=sorted(rows, key=lambda r: (r["series"], r["time"])),
        geos=geo.geo_table(["EU27"]),
        extra={"dimensions": {"series": SERIES}, "reduction_m": down, "children_change_m": kids, "progress_pct": pct},
    )


COMBOS = {
    "ARP": {"es": "Solo renta baja", "en": "Low income only"},
    "SMSD": {"es": "Solo carencia material y social severa", "en": "Severe material and social deprivation only"},
    "LWI": {"es": "Solo hogar con muy poco trabajo", "en": "Very low work intensity only"},
    "MULTI": {"es": "Dos o tres de estas situaciones", "en": "Two or three of these"},
}


def combinaciones():
    raw = from_eurostat(sources.eurostat("ilc_pees01n", sex="T", age="TOTAL", unit="THS_PER", time=LAST), ["yn_rskpov", "workint", "lev_depr"])
    cells: dict = {}
    for r in raw:
        if r["geo"] not in geo.EU27 and r["geo"] != "EU27":
            continue
        arp, lwi, sev = r["yn_rskpov"] == "YES_ARP", r["workint"] == "WI0-02", r["lev_depr"] == "SEV"
        n = arp + lwi + sev
        if n == 0:
            continue
        key = "MULTI" if n > 1 else ("ARP" if arp else "SMSD" if sev else "LWI")
        cells.setdefault(r["geo"], {}).setdefault(key, 0.0)
        cells[r["geo"]][key] += r["value"]
    rows, share = [], {}
    for g, c in cells.items():
        if len(c) < 4:
            continue
        tot = sum(c.values())
        for k in COMBOS:
            share[(g, k)] = round(100 * c[k] / tot, 1)
            rows.append({"geo": g, "time": LAST, "reason": k, "value": share[(g, k)]})
    countries = [g for g in geo.EU27 if (g, "ARP") in share]
    sev_top = max(countries, key=lambda g: share[(g, "SMSD")] + 0)
    arp_top = max(countries, key=lambda g: share[(g, "ARP")])
    e = {k: share[("EU27", k)] for k in COMBOS}
    assert len(countries) == 27 and e == {"ARP": 50.6, "SMSD": 12.4, "LWI": 7.8, "MULTI": 29.1}, (len(countries), e)
    return chart(
        id="dse2-combinaciones",
        lens="elige", theme="desigualdad",
        title={"es": f"La mitad de quienes están en riesgo de pobreza o exclusión en la UE solo tiene un problema: una renta baja",
               "en": "Half of those at risk of poverty or exclusion in the EU have only one problem: low income"},
        subtitle={"es": f"Personas en riesgo de pobreza o exclusión social según su situación, en % del total, {LAST}. En la UE, solo renta baja: {fmt_es(e['ARP'])} %; dos o tres situaciones a la vez: {fmt_es(e['MULTI'])} %",
                  "en": f"People at risk of poverty or social exclusion by situation, as % of the total, {LAST}. In the EU, low income only: {e['ARP']:g}%; two or three situations at once: {e['MULTI']:g}%"},
        unit={"es": "% de las personas en riesgo", "en": "% of people at risk"},
        source=eurostat_source("ilc_pees01n"),
        notes={"es": ["Reparte a las personas en riesgo de pobreza o exclusión social según cuál de las tres situaciones del indicador viven: renta por debajo del 60 % de la mediana de su país, carencia material y social severa (no poder pagar al menos 7 de 13 gastos básicos) o un hogar con muy baja intensidad de trabajo. Cada persona cuenta una vez.",
                      f"«Dos o tres de estas situaciones» suma las cuatro combinaciones posibles. La renta baja se mide frente a la mediana de cada país; la carencia material, con la misma lista de gastos en todos. La parte de «solo carencia» más alta está en {geo.name(sev_top, 'es')} ({fmt_es(share[(sev_top, 'SMSD')])} %), y la de «solo renta baja», en {geo.name(arp_top, 'es')} ({fmt_es(share[(arp_top, 'ARP')])} %).",
                      "La intensidad de trabajo solo se calcula para los menores de 65 años. Los datos de renta se refieren al año anterior a la encuesta."],
               "en": ["It splits people at risk of poverty or social exclusion by which of the indicator's three situations they are in: income below 60% of their country's median, severe material and social deprivation (being unable to afford at least 7 of 13 basic items) or a household with very low work intensity. Each person is counted once.",
                      f"«Two or three of these» adds up the four possible combinations. Low income is measured against each country's median; material deprivation, with the same list of items everywhere. The highest share of «deprivation only» is in {geo.name(sev_top, 'en')} ({share[(sev_top, 'SMSD')]:g}%), and of «low income only», in {geo.name(arp_top, 'en')} ({share[(arp_top, 'ARP')]:g}%).",
                      "Work intensity is only calculated for people under 65. Income data refer to the year before the survey."]},
        rows=sorted(rows, key=lambda r: (r["geo"], r["reason"])),
        geos=geo.geo_table(r["geo"] for r in rows),
        extra={"dimensions": {"reason": COMBOS}},
    )


BUILDERS = [objetivo_2030, combinaciones]

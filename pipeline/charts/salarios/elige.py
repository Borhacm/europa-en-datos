"""Salarios. Mirada 2: el salario mínimo frente al salario mediano y quién es pobre aunque trabaje."""

from lib import geo, sources
from lib.output import chart

from ..common import eurostat_source, from_eurostat

KAITZ_YEAR = "2025"
REFERENCE = 60
MIN2AVE_FLOW = "OECD.ELS.SAE,DSD_EARNINGS@MIN2AVE,1.0"
MIN2AVE_SOURCE = {"name": "OCDE, Minimum relative to average wages of full-time workers", "dataset": "DSD_EARNINGS@MIN2AVE",
                  "url": "https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_EARNINGS%40MIN2AVE&df[ag]=OECD.ELS.SAE",
                  "license": "CC BY 4.0"}
# Países de la UE sin salario mínimo legal (lo fijan los convenios colectivos)
NO_STATUTORY = ["AUT", "DNK", "FIN", "ITA", "SWE"]


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def names(codes: list[str], lang: str) -> str:
    sep = " y " if lang == "es" else " and "
    ns = [geo.name(c, lang) for c in codes]
    return ns[0] if len(ns) == 1 else ", ".join(ns[:-1]) + sep + ns[-1]


def minimo_mediana():
    raw = sources.oecd(MIN2AVE_FLOW, "all", start="2015")
    v = {(r["REF_AREA"], r["TIME_PERIOD"]): round(float(r["OBS_VALUE"]), 1) for r in raw
         if r["AGGREGATION_OPERATION"] == "MEDIAN" and r["OBS_VALUE"]}
    countries = [c for c in geo.EU27 if (c, KAITZ_YEAR) in v]
    out = [{"geo": c, "time": KAITZ_YEAR, "value": v[(c, KAITZ_YEAR)]} for c in [*countries, "USA"]]
    s = {r["geo"]: r["value"] for r in out}
    ranked = sorted(countries, key=lambda c: -s[c])
    top, low = ranked[0], ranked[-1]
    at_ref = [c for c in ranked if s[c] >= REFERENCE]
    missing = sorted((c for c in geo.EU27 if c not in countries and c not in NO_STATUTORY), key=lambda c: geo.name(c, "es"))
    es15 = v[("ESP", "2015")]
    assert len(countries) == 20 and top == "FRA" and low == "EST" and at_ref == ["FRA", "ROU"], (top, low, at_ref)
    assert missing == ["CYP", "MLT"] and not any(c in countries for c in NO_STATUTORY), missing
    assert s["USA"] < s[low] / 1.5, s["USA"]
    return chart(
        id="sle1-minimo-mediana",
        lens="elige", theme="salarios",
        title={"es": f"El salario mínimo es el {fmt_es(s[top])} % del salario mediano en Francia y el {fmt_es(s[low])} % en Estonia; en EE. UU., el {fmt_es(s['USA'])} %",
               "en": f"The minimum wage is {s[top]:g}% of the median wage in France and {s[low]:g}% in Estonia; in the US, {s['USA']:g}%"},
        subtitle={"es": f"Salario mínimo legal en % del salario mediano de los trabajadores a tiempo completo, {KAITZ_YEAR}. En {len(at_ref)} de los {len(countries)} países con datos llega al {REFERENCE} %",
                  "en": f"Statutory minimum wage as % of the median wage of full-time workers, {KAITZ_YEAR}. In {len(at_ref)} of the {len(countries)} countries with data it reaches {REFERENCE}%"},
        unit={"es": "% del salario mediano", "en": "% of the median wage"},
        source=MIN2AVE_SOURCE,
        notes={"es": [f"Salario mínimo legal dividido por el salario mediano de los trabajadores a tiempo completo (el que deja a la mitad por encima y a la otra mitad por debajo). La línea marca el {REFERENCE} % de la mediana, una de las referencias orientativas que cita la Directiva (UE) 2022/2041; no es una obligación.",
                      f"{names(NO_STATUTORY, 'es')} no tienen salario mínimo legal: lo fijan los convenios colectivos. La OCDE no publica el dato de {names(missing, 'es')}, que no son miembros. En EE. UU. se usa el salario mínimo federal; muchos estados tienen uno más alto.",
                      f"La OCDE usa los salarios de los trabajadores a tiempo completo, que son más altos que los de todos los asalariados, así que sus porcentajes pueden ser más bajos que los que cada país envía a la Comisión Europea. En España, el porcentaje ha pasado del {fmt_es(es15)} % en 2015 al {fmt_es(s['ESP'])} % en {KAITZ_YEAR}."],
               "en": [f"Statutory minimum wage divided by the median wage of full-time workers (the one with half of workers above and half below). The line marks {REFERENCE}% of the median, one of the indicative reference values mentioned in Directive (EU) 2022/2041; it is not an obligation.",
                      f"{names(NO_STATUTORY, 'en')} have no statutory minimum wage: it is set by collective agreements. The OECD publishes no figure for {names(missing, 'en')}, which are not members. For the US, the federal minimum wage is used; many states have a higher one.",
                      f"The OECD uses the wages of full-time workers, which are higher than those of all employees, so its percentages may be lower than the ones each country reports to the European Commission. In Spain, the share has gone from {es15:g}% in 2015 to {s['ESP']:g}% in {KAITZ_YEAR}."]},
        rows=sorted(out, key=lambda r: r["geo"]),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"targets": [{"value": REFERENCE, "label": {"es": f"Referencia orientativa: {REFERENCE} %", "en": f"Indicative reference: {REFERENCE}%"}}]},
    )


POV_YEAR = "2025"
GROUPS = {
    "NSAL": {"es": "Autónomos y otros no asalariados", "en": "Self-employed and other non-employees"},
    "PT": {"es": "A tiempo parcial", "en": "Part-time"},
    "SAL_TEMP": {"es": "Asalariados con contrato temporal", "en": "Employees on temporary contracts"},
    "Y18-24": {"es": "De 18 a 24 años", "en": "Aged 18-24"},
    "EMP": {"es": "Todos los ocupados", "en": "All people in work"},
    "FT": {"es": "A tiempo completo", "en": "Full-time"},
    "SAL": {"es": "Asalariados", "en": "Employees"},
    "SAL_PERM": {"es": "Asalariados con contrato indefinido", "en": "Employees on permanent contracts"},
}


def pobreza_grupos():
    status = from_eurostat(sources.eurostat("ilc_iw01", wstatus=["EMP", "SAL", "NSAL"], sex="T", age="Y_GE18", time=POV_YEAR), ["wstatus"])
    young = from_eurostat(sources.eurostat("ilc_iw01", wstatus="EMP", sex="T", age="Y18-24", time=POV_YEAR), [])
    contract = from_eurostat(sources.eurostat("ilc_iw05", sex="T", time=POV_YEAR), ["wstatus"])
    worktime = from_eurostat(sources.eurostat("ilc_iw07", time=POV_YEAR), ["worktime"])
    out = []
    for rows, key in ((status, "wstatus"), (contract, "wstatus"), (worktime, "worktime"), (young, None)):
        for r in rows:
            if r["geo"] in geo.EU27 or r["geo"] == "EU27":
                row = {"geo": r["geo"], "time": POV_YEAR, "reason": r[key] if key else "Y18-24", "value": round(r["value"], 1)}
                if r.get("flag"):
                    row["flag"] = r["flag"]
                out.append(row)
    v = {(r["geo"], r["reason"]): r["value"] for r in out}
    eu = {k: v[("EU27", k)] for k in GROUPS}
    ratio = round(eu["NSAL"] / eu["SAL"], 1)
    pt_ft = round(eu["PT"] / eu["FT"], 1)
    temp_perm = round(eu["SAL_TEMP"] / eu["SAL_PERM"], 1)
    assert max(eu, key=eu.get) == "NSAL" and 2.9 < ratio < 3.1 and pt_ft > 1.9 and temp_perm > 2.4, (eu, ratio, pt_ft, temp_perm)
    return chart(
        id="sle2-pobreza-grupos",
        lens="elige", theme="salarios",
        title={"es": f"En la UE, el {fmt_es(eu['NSAL'])} % de los autónomos está en riesgo de pobreza, el triple que los asalariados",
               "en": f"In the EU, {eu['NSAL']:g}% of the self-employed are at risk of poverty, three times the rate for employees"},
        subtitle={"es": f"Tasa de riesgo de pobreza de las personas que trabajan, por grupo, en % de cada grupo, {POV_YEAR}. Asalariados: {fmt_es(eu['SAL'])} %; a tiempo parcial: {fmt_es(eu['PT'])} %",
                  "en": f"At-risk-of-poverty rate of people in work, by group, as % of each group, {POV_YEAR}. Employees: {eu['SAL']:g}%; part-time: {eu['PT']:g}%"},
        unit={"es": "% de cada grupo", "en": "% of each group"},
        source=eurostat_source("ilc_iw01", also=[eurostat_source("ilc_iw05"), eurostat_source("ilc_iw07")]),
        notes={"es": ["Personas de 18 años o más que han estado ocupadas más de la mitad del año anterior y viven en un hogar con una renta disponible por debajo del 60 % de la mediana de su país, ajustada por el tamaño del hogar. Encuesta de condiciones de vida (EU-SILC).",
                      "Mide la renta de todo el hogar, no el sueldo de cada uno: un trabajador con un salario bajo no es pobre si vive con otras rentas, y uno con un salario medio puede serlo si mantiene a varias personas. El umbral cambia con cada país, así que el mismo porcentaje no significa el mismo nivel de vida.",
                      "La renta es la del año anterior a la encuesta. Los grupos se solapan (un autónomo puede trabajar a tiempo parcial) y no suman el total."],
               "en": ["People aged 18 or over who were in work for more than half of the previous year and live in a household with disposable income below 60% of their country's median, adjusted for household size. EU Statistics on Income and Living Conditions (EU-SILC).",
                      "It measures the income of the whole household, not each person's pay: a low-paid worker is not poor if they live with other incomes, and someone on an average wage can be if they support several people. The threshold differs by country, so the same percentage does not mean the same standard of living.",
                      "Income refers to the year before the survey. The groups overlap (a self-employed person can work part-time) and do not add up to the total."]},
        rows=sorted(out, key=lambda r: (r["geo"], r["reason"])),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"dimensions": {"reason": GROUPS}},
    )


BUILDERS = [minimo_mediana, pobreza_grupos]

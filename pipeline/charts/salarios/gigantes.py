"""Salarios. Mirada 1: salario medio frente a EE. UU. y salario real frente a productividad desde 2000."""

from lib import geo, sources
from lib.output import chart

FIRST, LAST = "2000", "2025"
WAGES_FLOW = "OECD.ELS.SAE,DSD_EARNINGS@AV_AN_WAGE,1.0"
PDB_FLOW = "OECD.SDD.TPS,DSD_PDB@DF_PDB,2.0"

WAGES_SOURCE = {"name": "OCDE, Average annual wages", "dataset": "DSD_EARNINGS@AV_AN_WAGE",
                "url": "https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_EARNINGS%40AV_AN_WAGE&df[ag]=OECD.ELS.SAE",
                "license": "CC BY 4.0"}
PDB_SOURCE = {"name": "OCDE, Productivity database (PIB por hora trabajada)", "dataset": "DSD_PDB@DF_PDB",
              "url": "https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_PDB%40DF_PDB&df[ag]=OECD.SDD.TPS",
              "license": "CC BY 4.0"}


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def miles_es(x: float) -> str:
    return f"{x:,.0f}".replace(",", ".")


def wage_rows() -> list[dict]:
    return [r for r in sources.oecd(WAGES_FLOW, "all", start=FIRST)
            if r["UNIT_MEASURE"] == "USD_PPP" and r["PRICE_BASE"] == "Q" and r["OBS_VALUE"]]


def wages() -> dict:
    """Salario medio anual por asalariado a tiempo completo equivalente, dólares PPA a precios constantes."""
    rows = wage_rows()
    return {(r["REF_AREA"], r["TIME_PERIOD"]): float(r["OBS_VALUE"]) for r in rows
            if r["UNIT_MEASURE"] == "USD_PPP" and r["PRICE_BASE"] == "Q" and r["OBS_VALUE"]}


def productivity() -> dict:
    rows = sources.oecd(PDB_FLOW, ".A.GDPHRS._T.USD_PPP_H.LR....", start=FIRST)
    return {(r["REF_AREA"], r["TIME_PERIOD"]): float(r["OBS_VALUE"]) for r in rows
            if r["TRANSFORMATION"] == "N" and r["OBS_VALUE"]}


def salario_medio():
    w = wages()
    base = next(r["BASE_PER"] for r in wage_rows() if r["REF_AREA"] == "USA")
    countries = [c for c in geo.EU27 if (c, LAST) in w]
    out = [{"geo": c, "time": LAST, "value": round(w[(c, LAST)])} for c in [*countries, "USA"]]
    s = {r["geo"]: r["value"] for r in out}
    us = s["USA"]
    above = [c for c in countries if s[c] > us]
    ranked = sorted(countries, key=lambda c: -s[c])
    low = ranked[-1]
    de_gap = round(100 * (1 - s["DEU"] / us))
    low_share = round(100 * s[low] / us)
    missing = sorted((c for c in geo.EU27 if c not in countries), key=lambda c: geo.name(c, "es"))
    growth = {c: round(100 * (w[(c, LAST)] / w[(c, FIRST)] - 1), 1) for c in [*countries, "USA"] if (c, FIRST) in w}
    fell = [c for c in countries if growth.get(c, 1) < 0]
    assert len(countries) == 22 and above == ["LUX"] and low == "GRC" and base == LAST, (above, low, base)
    assert sorted(fell) == ["GRC", "ITA"], fell
    return chart(
        id="slg1-salario-medio",
        lens="gigantes", theme="salarios",
        title={"es": f"Solo en Luxemburgo el salario medio supera al de EE. UU.; en Alemania es un {de_gap} % más bajo",
               "en": f"Only in Luxembourg is the average wage higher than in the US; in Germany it is {de_gap}% lower"},
        subtitle={"es": f"Salario medio anual por asalariado a tiempo completo, en dólares de {LAST} en paridad de poder adquisitivo, {LAST}. En {geo.name(low, 'es')}, el {low_share} % del de EE. UU.",
                  "en": f"Average annual wage per full-time employee, in {LAST} dollars at purchasing power parity, {LAST}. In {geo.name(low, 'en')}, {low_share}% of the US level"},
        unit={"es": f"dólares PPA de {LAST}", "en": f"{LAST} PPP dollars"},
        source=WAGES_SOURCE,
        notes={"es": [f"Masa salarial bruta de las cuentas nacionales dividida por el número de asalariados en equivalentes a tiempo completo, convertida a dólares con la paridad de poder adquisitivo del consumo y a precios de {LAST}. Incluye las cotizaciones del trabajador, pero no las de la empresa.",
                      f"La OCDE no publica un dato para el conjunto de la UE ni para {', '.join(geo.name(c, 'es') for c in missing[:-1])} y {geo.name(missing[-1], 'es')}, que no son miembros. China tampoco es miembro y no está en esta base: no hay una serie comparable en paridad de poder adquisitivo.",
                      f"Es una media: la pueden subir los sueldos más altos. Desde {FIRST}, el salario medio real ha subido un {fmt_es(growth['USA'])} % en EE. UU. y ha bajado en Italia ({fmt_es(growth['ITA'])} %) y Grecia ({fmt_es(growth['GRC'])} %)."],
               "en": [f"Gross wage bill from the national accounts divided by the number of employees in full-time equivalents, converted to dollars with the purchasing power parity for consumption and at {LAST} prices. It includes employee social contributions but not employer ones.",
                      f"The OECD publishes no figure for the EU as a whole or for {', '.join(geo.name(c, 'en') for c in missing[:-1])} and {geo.name(missing[-1], 'en')}, which are not members. China is not a member either and is not in this database: there is no comparable series at purchasing power parity.",
                      f"It is an average: the highest pay can pull it up. Since {FIRST}, the real average wage has risen {growth['USA']:g}% in the US and fallen in Italy ({growth['ITA']:g}%) and Greece ({growth['GRC']:g}%)."]},
        rows=sorted(out, key=lambda r: r["geo"]),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"growth_since_2000_pct": growth},
    )


MEASURES = {
    "WAGE": {"es": "Salario medio real", "en": "Real average wage"},
    "PROD": {"es": "PIB por hora trabajada", "en": "GDP per hour worked"},
}


def salario_productividad():
    w, p = wages(), productivity()
    countries = [c for c in [*geo.EU27, "USA"] if all(k in d for d in (w, p) for k in ((c, FIRST), (c, LAST)))]
    out = []
    idx = {}
    for c in countries:
        wi = round(100 * w[(c, LAST)] / w[(c, FIRST)], 1)
        pi = round(100 * p[(c, LAST)] / p[(c, FIRST)], 1)
        idx[c] = (wi, pi)
        out += [{"geo": c, "time": LAST, "measure": "WAGE", "value": wi},
                {"geo": c, "time": LAST, "measure": "PROD", "value": pi}]
    eu = [c for c in countries if c != "USA"]
    behind = [c for c in eu if idx[c][0] < idx[c][1]]
    ahead = [c for c in eu if c not in behind]
    us_w, us_p = (round(x - 100) for x in idx["USA"])
    close = sorted((c for c in eu if abs(idx[c][0] - idx[c][1]) < 2), key=lambda c: geo.name(c, "es"))
    baltic = ["EST", "LVA", "LTU"]
    assert len(eu) == 22 and len(behind) == 13 and all(c in ahead for c in baltic) and idx["USA"][0] < idx["USA"][1], (behind, ahead)
    assert sorted(close) == ["DNK", "FIN", "SWE"], close
    return chart(
        id="slg2-salario-productividad",
        lens="gigantes", theme="salarios",
        title={"es": f"Desde {FIRST}, el salario real ha crecido menos que la productividad en EE. UU. y en {len(behind)} de 22 países de la UE",
               "en": f"Since {FIRST}, real wages have grown less than productivity in the US and in {len(behind)} of 22 EU countries"},
        subtitle={"es": f"Salario medio real y PIB real por hora trabajada, índice {FIRST} = 100, en {LAST}. En EE. UU., el salario sube un {us_w} % y la productividad, un {us_p} %",
                  "en": f"Real average wage and real GDP per hour worked, index {FIRST} = 100, in {LAST}. In the US, wages rise {us_w}% and productivity {us_p}%"},
        unit={"es": f"índice, {FIRST} = 100", "en": f"index, {FIRST} = 100"},
        source={**WAGES_SOURCE, "also": [PDB_SOURCE]},
        notes={"es": [f"Dos índices con {FIRST} = 100: el salario medio anual por asalariado a tiempo completo, a precios constantes (OCDE, Average annual wages), y el PIB a precios constantes por hora trabajada (OCDE, Productivity database). Si el punto del salario queda a la izquierda del de la productividad, el salario ha crecido menos.",
                      "No es una resta exacta. El salario se deflacta con los precios del consumo y el PIB con los de toda la producción; el salario es por asalariado a tiempo completo y la productividad, por hora de todos los ocupados; y el salario no incluye las cotizaciones de la empresa. Por eso una distancia pequeña no basta para hablar de reparto.",
                      f"En {', '.join(geo.name(c, 'es') for c in close[:-1])} y {geo.name(close[-1], 'es')}, los dos índices están a menos de dos puntos. El PIB de Irlanda está muy inflado por los beneficios de las multinacionales extranjeras, así que su productividad no se puede comparar con la de los demás. Faltan los países que no son miembros de la OCDE y no hay dato del conjunto de la UE."],
               "en": [f"Two indices with {FIRST} = 100: the average annual wage per full-time employee, at constant prices (OECD, Average annual wages), and GDP at constant prices per hour worked (OECD, Productivity database). If the wage dot sits to the left of the productivity dot, wages have grown less.",
                      "It is not an exact subtraction. Wages are deflated with consumer prices and GDP with the prices of all output; wages are per full-time employee and productivity is per hour of all people in work; and wages exclude employer contributions. So a small gap is not enough to talk about how income is shared.",
                      f"In {', '.join(geo.name(c, 'en') for c in close[:-1])} and {geo.name(close[-1], 'en')}, the two indices are less than two points apart. Ireland's GDP is heavily inflated by the profits of foreign multinationals, so its productivity cannot be compared with the others'. Countries that are not OECD members are missing and there is no figure for the EU as a whole."]},
        rows=sorted(out, key=lambda r: (r["geo"], r["measure"])),
        geos=geo.geo_table(countries),
        extra={"dimensions": {"measure": MEASURES}, "wages_behind": behind, "wages_ahead": ahead},
    )


BUILDERS = [salario_medio, salario_productividad]

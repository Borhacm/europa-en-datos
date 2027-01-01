"""Desigualdad. Mirada 3: riesgo de pobreza o exclusión y distancia entre rentas altas y bajas, país por país."""

from lib import geo, sources
from lib.output import chart

from ..common import eurostat_source, from_eurostat

BASE, LAST = "2019", "2025"


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def names(codes: list[str], lang: str) -> str:
    sep = " y " if lang == "es" else " and "
    ns = [geo.name(c, lang) for c in sorted(codes, key=lambda c: geo.name(c, lang))]
    return ns[0] if len(ns) == 1 else ", ".join(ns[:-1]) + sep + ns[-1]


def arope_paises():
    raw = from_eurostat(sources.eurostat("ilc_pecs01", age="TOTAL", unit="PC", time=[BASE, LAST]), [])
    out = [{k: r[k] for k in ("geo", "time", "value", "flag") if k in r} for r in raw if r["geo"] in geo.EU27 or r["geo"] == "EU27"]
    for r in out:
        r["value"] = round(r["value"], 1)
    v = {(r["geo"], r["time"]): r["value"] for r in out}
    countries = [c for c in geo.EU27 if (c, BASE) in v and (c, LAST) in v]
    down = [c for c in countries if v[(c, LAST)] < v[(c, BASE)]]
    up = [c for c in countries if v[(c, LAST)] > v[(c, BASE)]]
    same = [c for c in countries if c not in down and c not in up]
    drop = {c: round(v[(c, BASE)] - v[(c, LAST)], 1) for c in countries}
    best = max(countries, key=lambda c: drop[c])
    worst = min(countries, key=lambda c: drop[c])
    ranked = sorted(countries, key=lambda c: -v[(c, LAST)])
    breaks = sorted({r["geo"] for r in out if "b" in r.get("flag", "") and r["geo"] in geo.EU27})
    assert len(countries) == 27 and len(down) == 18 and len(up) == 8 and same == ["DEU"] and best == "ROU" and worst == "FIN", (len(down), up, same, best, worst)
    assert ranked[0] == "BGR" and ranked[-1] == "CZE", ranked
    return chart(
        id="dsd1-arope-paises",
        lens="dentro", theme="desigualdad",
        title={"es": f"El riesgo de pobreza o exclusión ha bajado desde {BASE} en {len(down)} países; en Rumanía, del {fmt_es(v[('ROU', BASE)])} % al {fmt_es(v[('ROU', LAST)])} %",
               "en": f"The risk of poverty or exclusion has fallen since {BASE} in {len(down)} countries; in Romania, from {v[('ROU', BASE)]:g}% to {v[('ROU', LAST)]:g}%"},
        subtitle={"es": f"Personas en riesgo de pobreza o exclusión social, en % de la población, {BASE} y {LAST}. Más alta en {LAST}: Bulgaria, {fmt_es(v[('BGR', LAST)])} %; más baja: Chequia, {fmt_es(v[('CZE', LAST)])} %",
                  "en": f"People at risk of poverty or social exclusion, as % of the population, {BASE} and {LAST}. Highest in {LAST}: Bulgaria, {v[('BGR', LAST)]:g}%; lowest: Czechia, {v[('CZE', LAST)]:g}%"},
        unit={"es": "% de la población", "en": "% of the population"},
        source=eurostat_source("ilc_pecs01"),
        notes={"es": ["Porcentaje de la población con renta por debajo del 60 % de la mediana de su país, con carencia material y social severa o que vive en un hogar con muy baja intensidad de trabajo. Es la serie que Eurostat publica para seguir el objetivo de la UE para 2030, con {BASE} como año de referencia.".replace("{BASE}", BASE),
                      f"Ha subido en {len(up)} países ({names(up, 'es')}); la mayor subida, en Finlandia ({fmt_es(v[('FIN', BASE)])} % y {fmt_es(v[('FIN', LAST)])} %). No ha cambiado en Alemania, donde el dato de {BASE} es una estimación de Eurostat para corregir un cambio de encuesta.",
                      f"Hay rupturas de serie en {BASE} o {LAST} en {names(breaks, 'es')}: en esos países, parte del cambio puede deberse a cambios en la encuesta. El umbral de renta es relativo a cada país, así que una tasa más baja no quiere decir que se viva igual en todos."],
               "en": [f"Share of the population with income below 60% of their country's median, with severe material and social deprivation or living in a household with very low work intensity. It is the series Eurostat publishes to track the EU's 2030 target, with {BASE} as the reference year.",
                      f"It has risen in {len(up)} countries ({names(up, 'en')}); the biggest rise was in Finland ({v[('FIN', BASE)]:g}% and {v[('FIN', LAST)]:g}%). It is unchanged in Germany, where the {BASE} figure is a Eurostat estimate that corrects for a change of survey.",
                      f"There are breaks in series in {BASE} or {LAST} in {names(breaks, 'en')}: in those countries, part of the change may be due to changes in the survey. The income threshold is relative to each country, so a lower rate does not mean people live the same everywhere."]},
        rows=sorted(out, key=lambda r: (r["geo"], r["time"])),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"down": down, "up": up, "same": same, "breaks": breaks},
    )


REF = "2022"


def s80s20():
    raw = from_eurostat(sources.eurostat("ilc_di11", sex="T", age="TOTAL", time=[REF, LAST]), [])
    v = {(r["geo"], r["time"]): round(r["value"], 2) for r in raw if r["geo"] in geo.EU27 or r["geo"] == "EU27"}
    out = [{"geo": g, "time": t, "value": x} for (g, t), x in v.items() if t == LAST]
    countries = [c for c in geo.EU27 if (c, LAST) in v]
    ranked = sorted(countries, key=lambda c: -v[(c, LAST)])
    both = [c for c in countries if (c, REF) in v]
    fell = [c for c in both if v[(c, LAST)] < v[(c, REF)]]
    rose = [c for c in both if v[(c, LAST)] > v[(c, REF)]]
    above = [c for c in countries if v[(c, LAST)] > v[("EU27", LAST)]]
    top, low = ranked[0], ranked[-1]
    assert len(countries) == 27 and len(both) == 27 and top == "BGR" and low == "BEL" and v[(top, LAST)] == 6.94 and v[(low, LAST)] == 3.25, ranked
    assert len(fell) == 12 and len(rose) == 14 and [c for c in both if c not in fell and c not in rose] == ["AUT"] and v[("EU27", LAST)] == 4.62 and v[("EU27", REF)] == 4.74, (len(fell), len(rose))
    es = lambda x: f"{x:.2f}".replace(".", ",")
    return chart(
        id="dsd2-s80s20",
        lens="dentro", theme="desigualdad",
        title={"es": f"En Bulgaria, el 20 % con más renta ingresa {es(v[(top, LAST)])} veces lo que el 20 % con menos; en Bélgica, {es(v[(low, LAST)])} veces",
               "en": f"In Bulgaria, the top 20% earn {v[(top, LAST)]:.2f} times as much as the bottom 20%; in Belgium, {v[(low, LAST)]:.2f} times"},
        subtitle={"es": f"Renta del 20 % de la población con más renta dividida entre la del 20 % con menos (ratio S80/S20), {LAST}. En la UE, {es(v[('EU27', LAST)])} ({es(v[('EU27', REF)])} en {REF})",
                  "en": f"Income of the top 20% of the population divided by that of the bottom 20% (S80/S20 ratio), {LAST}. In the EU, {v[('EU27', LAST)]:.2f} ({v[('EU27', REF)]:.2f} in {REF})"},
        unit={"es": "veces", "en": "times"},
        source=eurostat_source("ilc_di11"),
        notes={"es": ["Cuántas veces es mayor la renta disponible equivalente total del 20 % de la población con más renta que la del 20 % con menos, dentro de cada país. Cuanto más alto, más desigual.",
                      f"Desde {REF} ha bajado en {len(fell)} países, ha subido en {len(rose)} y no ha cambiado en Austria. La mayor bajada es la de Rumanía ({es(v[('ROU', REF)])} a {es(v[('ROU', LAST)])}), que ha pasado de estar entre los más desiguales a quedar por debajo de la media de la UE.",
                      f"Compara a los más ricos y los más pobres de cada país con su propia renta: un país puede tener una ratio baja y rentas bajas. {len(above)} países están por encima de la media de la UE. La encuesta recoge mal las rentas más altas."],
               "en": ["How many times larger the total equivalised disposable income of the top 20% of the population is than that of the bottom 20%, within each country. The higher it is, the more unequal.",
                      f"Since {REF} it has fallen in {len(fell)} countries, risen in {len(rose)} and is unchanged in Austria. The biggest fall is Romania's ({v[('ROU', REF)]:.2f} to {v[('ROU', LAST)]:.2f}), which has gone from being among the most unequal to below the EU average.",
                      f"It compares the richest and the poorest in each country with their own income: a country can have a low ratio and low incomes. {len(above)} countries are above the EU average. The survey captures top incomes poorly."]},
        rows=sorted(out, key=lambda r: r["geo"]),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"ref": {g: v[(g, REF)] for g in ["EU27", *both]}, "fell": fell, "rose": rose},
    )


BUILDERS = [arope_paises, s80s20]

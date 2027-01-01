"""Desigualdad. Mirada 1: índice de Gini y reparto de la renta en la UE, EE. UU. y China."""

from lib import geo, sources
from lib.output import chart

from ..common import eurostat_source, from_eurostat, worldbank_rows, worldbank_source

FIRST, LAST = 2010, 2025
BLOCS = ["EU27", "USA", "CHN"]


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def last_year(v: dict, g: str) -> str:
    return max(t for (gg, t) in v if gg == g)


def gini_bloques():
    eu = from_eurostat(sources.eurostat("ilc_di12", age="TOTAL", geo="EU27_2020"), [])
    rows = [{"geo": "EU27", "time": r["time"], "value": round(r["value"], 1)} for r in eu if FIRST <= int(r["time"]) <= LAST]
    wb = worldbank_rows("SI.POV.GINI", FIRST, LAST)
    rows += [{"geo": r["geo"], "time": r["time"], "value": round(r["value"], 1)} for r in wb if r["geo"] in ("USA", "CHN")]
    v = {(r["geo"], r["time"]): r["value"] for r in rows}
    ly = {g: last_year(v, g) for g in BLOCS}
    e, u, c = (v[(g, ly[g])] for g in BLOCS)
    # Alemania en las dos fuentes: el Banco Mundial no usa la misma renta que Eurostat
    deu_wb = {r["time"]: round(r["value"], 1) for r in wb if r["geo"] == "DEU"}
    deu_es = {r["time"]: round(r["value"], 1) for r in from_eurostat(sources.eurostat("ilc_di12", age="TOTAL", geo="DE"), [])}
    common = max(t for t in deu_wb if t in deu_es)
    us_min = min(v[("USA", t)] for (g, t) in v if g == "USA")
    assert ly == {"EU27": "2025", "USA": "2024", "CHN": "2022"}, ly
    assert (e, u, c) == (29.2, 41.8, 36.0) and e < c < u and v[("CHN", "2010")] > 43 and us_min > c, (e, u, c)
    return chart(
        id="dsg1-gini-bloques",
        lens="gigantes", theme="desigualdad",
        title={"es": f"La renta se reparte de forma más desigual en EE. UU. (Gini de {fmt_es(u)}) y China ({fmt_es(c)}) que en la UE ({fmt_es(e)})",
               "en": f"Income is shared out more unequally in the US (Gini of {u:g}) and China ({c:g}) than in the EU ({e:g})"},
        subtitle={"es": f"Índice de Gini de la renta disponible, de 0 (todos igual) a 100 (uno lo tiene todo), {FIRST}-{LAST}. Último año: UE, {ly['EU27']}; EE. UU., {ly['USA']}; China, {ly['CHN']}",
                  "en": f"Gini index of disposable income, from 0 (everyone equal) to 100 (one person has everything), {FIRST}-{LAST}. Latest year: EU, {ly['EU27']}; US, {ly['USA']}; China, {ly['CHN']}"},
        unit={"es": "índice de Gini (0-100)", "en": "Gini index (0-100)"},
        source=eurostat_source("ilc_di12", also=[worldbank_source("SI.POV.GINI", "Índice de Gini (Plataforma de Pobreza y Desigualdad)")]),
        notes={"es": ["Mide cómo se reparte la renta entre los hogares: 0 si todos tuvieran la misma y 100 si una sola persona lo tuviera todo. La UE, con la encuesta europea de ingresos y condiciones de vida (EU-SILC) y la renta disponible equivalente (ajustada por el tamaño del hogar); EE. UU. y China, con el Banco Mundial.",
                      f"Las fuentes no son idénticas. El Banco Mundial mide la renta o el consumo por persona, sin ajustar por el tamaño del hogar, según la encuesta de cada país. Para Alemania en {common}, da un Gini de {fmt_es(deu_wb[common])}, frente al {fmt_es(deu_es[common])} de Eurostat: la distancia entre la UE y EE. UU. puede ser algo menor de lo que sugiere el gráfico, pero no desaparece.",
                      f"La serie de China del Banco Mundial acaba en {ly['CHN']} y no tiene todos los años. EE. UU. no baja de {fmt_es(us_min)} en toda la serie."],
               "en": ["It measures how income is shared among households: 0 if everyone had the same and 100 if a single person had everything. The EU, with the EU survey on income and living conditions (EU-SILC) and equivalised disposable income (adjusted for household size); the US and China, with the World Bank.",
                      f"The sources are not identical. The World Bank measures income or consumption per person, not adjusted for household size, depending on each country's survey. For Germany in {common}, it gives a Gini of {deu_wb[common]:g}, against {deu_es[common]:g} from Eurostat: the gap between the EU and the US may be somewhat smaller than the chart suggests, but it does not disappear.",
                      f"The World Bank series for China ends in {ly['CHN']} and does not cover every year. The US never falls below {us_min:g} in the whole series."]},
        rows=sorted(rows, key=lambda r: (r["geo"], r["time"])),
        geos=geo.geo_table(BLOCS),
        extra={"last": {g: {"time": ly[g], "value": v[(g, ly[g])]} for g in BLOCS}, "deu_check": {"time": common, "worldbank": deu_wb[common], "eurostat": deu_es[common]}},
    )


GROUPS = {
    "B40": {"es": "El 40 % con menos renta", "en": "The bottom 40%"},
    "T10": {"es": "El 10 % con más renta", "en": "The top 10%"},
}


def reparto_renta():
    eu = from_eurostat(sources.eurostat("ilc_di01", statinfo="SHARE", unit="EUR", geo="EU27_2020", quant_inc=["QU1", "QU2", "D10"]), ["quant_inc"])
    ey = max(r["time"] for r in eu)
    s = {r["quant_inc"]: r["value"] for r in eu if r["time"] == ey}
    shares = {"EU27": (ey, round(s["QU1"] + s["QU2"], 1), round(s["D10"], 1))}
    wb = {ind: {(r["geo"], r["time"]): r["value"] for r in worldbank_rows(ind, FIRST, LAST)} for ind in ("SI.DST.FRST.20", "SI.DST.02ND.20", "SI.DST.10TH.10")}
    for g in ("USA", "CHN"):
        t = max(tt for (gg, tt) in wb["SI.DST.10TH.10"] if gg == g)
        shares[g] = (t, round(wb["SI.DST.FRST.20"][(g, t)] + wb["SI.DST.02ND.20"][(g, t)], 1), round(wb["SI.DST.10TH.10"][(g, t)], 1))
    rows = []
    for g, (t, b40, t10) in shares.items():
        rows += [{"geo": g, "time": t, "group": "B40", "value": b40}, {"geo": g, "time": t, "group": "T10", "value": t10}]
    (ey, eb, et), (uy, ub, ut), (cy, cb, ct) = shares["EU27"], shares["USA"], shares["CHN"]
    assert (ey, uy, cy) == ("2025", "2024", "2022"), (ey, uy, cy)
    assert (eb, et, ub, ut, cb, ct) == (21.9, 23.2, 15.1, 30.7, 18.7, 28.4), shares
    return chart(
        id="dsg2-reparto-renta",
        lens="gigantes", theme="desigualdad",
        title={"es": f"En la UE, el 40 % con menos renta recibe el {fmt_es(eb)} % del total; en EE. UU., el {fmt_es(ub)} %",
               "en": f"In the EU, the bottom 40% receive {eb:g}% of all income; in the US, {ub:g}%"},
        subtitle={"es": f"Parte de la renta total que recibe el 40 % de la población con menos renta y el 10 % con más, en %. UE, {ey}; EE. UU., {uy}; China, {cy}. El 10 % con más renta: UE, {fmt_es(et)} %; EE. UU., {fmt_es(ut)} %",
                  "en": f"Share of total income received by the 40% of the population with the lowest income and by the top 10%, in %. EU, {ey}; US, {uy}; China, {cy}. Top 10%: EU, {et:g}%; US, {ut:g}%"},
        unit={"es": "% de la renta total", "en": "% of total income"},
        source=eurostat_source("ilc_di01", also=[worldbank_source("SI.DST.10TH.10", "Reparto de la renta por deciles y quintiles (SI.DST.10TH.10, SI.DST.FRST.20 y SI.DST.02ND.20)")]),
        notes={"es": ["Qué parte de toda la renta de los hogares recibe cada grupo de población, ordenada de menos a más renta. El 40 % con menos renta es la suma de los dos quintiles inferiores; el 10 % con más renta, el decil superior.",
                      "La UE, con Eurostat (renta disponible equivalente, EU-SILC); EE. UU. y China, con el Banco Mundial, que usa la renta o el consumo por persona según la encuesta. Por eso las cifras de los tres bloques son orientativas y no se deben restar entre sí con decimales.",
                      "Son rentas declaradas en encuestas, después de impuestos directos y prestaciones en efectivo. No incluyen las rentas del capital que no se reparten ni los servicios públicos gratuitos, y las encuestas recogen mal las rentas más altas."],
               "en": ["What share of all household income each population group receives, ranked from lowest to highest income. The bottom 40% is the sum of the two lowest quintiles; the top 10%, the top decile.",
                      "The EU, from Eurostat (equivalised disposable income, EU-SILC); the US and China, from the World Bank, which uses income or consumption per person depending on the survey. So the figures for the three blocs are indicative and should not be subtracted from each other to the decimal.",
                      "These are incomes reported in surveys, after direct taxes and cash benefits. They do not include undistributed capital income or free public services, and surveys capture top incomes poorly."]},
        rows=sorted(rows, key=lambda r: (r["geo"], r["group"])),
        geos=geo.geo_table(BLOCS),
        extra={"dimensions": {"group": GROUPS}},
    )


BUILDERS = [gini_bloques, reparto_renta]

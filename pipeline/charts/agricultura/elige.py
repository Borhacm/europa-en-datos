"""Agricultura. Mirada 2: de los precios del campo a la tienda, y cuánto de la renta agraria son ayudas."""

from lib import geo, sources
from lib.output import chart

from ..common import eurostat_source, from_eurostat

FIRST, BASE, LAST = 2015, "2020", "2025"
YEARS = [str(y) for y in range(FIRST, int(LAST) + 1)]
SERIES = {
    "FARM": {"es": "Precios que cobran los agricultores", "en": "Prices received by farmers"},
    "INPUT": {"es": "Precios de los insumos agrarios", "en": "Prices of farm inputs"},
    "FOOD": {"es": "Alimentos en la tienda (IPCA)", "en": "Food in shops (HICP)"},
    "ALL": {"es": "Todos los precios de consumo (IPCA)", "en": "All consumer prices (HICP)"},
}


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def precios_cadena():
    agr = sources.eurostat("aact_eaa05", geo="EU27_2020", p_adj="NP", unit="I20",
                           indic_agr=["PRD_PP", "PRD_BP"], am_item=["AM160000", "AM200000", "AM202000", "AM203000"], time=YEARS)
    a = {(r["am_item"], r["indic_agr"], r["time"]): r["value"] for r in agr}
    hicp = sources.eurostat("prc_hicp_aind", geo="EU27_2020", unit="INX_A_AVG", coicop=["CP00", "CP011"], time=YEARS)
    h = {(r["coicop"], r["time"]): r["value"] for r in hicp}
    out = []
    for t in YEARS:
        vals = {
            "FARM": a[("AM160000", "PRD_PP", t)],
            "INPUT": a[("AM200000", "PRD_BP", t)],
            "FOOD": 100 * h[("CP011", t)] / h[("CP011", BASE)],
            "ALL": 100 * h[("CP00", t)] / h[("CP00", BASE)],
        }
        for k, x in vals.items():
            out.append({"geo": "EU27", "time": t, "series": k, "value": round(x, 1)})
    s = {(r["series"], r["time"]): r["value"] for r in out}
    rise = lambda k, t: round(s[(k, t)] - 100, 1)
    farm22, food22 = rise("FARM", "2022"), rise("FOOD", "2022")
    farm25, food25, all25, inp25, inp22 = rise("FARM", LAST), rise("FOOD", LAST), rise("ALL", LAST), rise("INPUT", LAST), rise("INPUT", "2022")
    fert22, ener22 = round(a[("AM203000", "PRD_BP", "2022")], 1), round(a[("AM202000", "PRD_BP", "2022")], 1)
    # El precio agrario toca techo en 2022-2023 y el de los alimentos sigue subiendo hasta 2025
    assert farm22 > 2 * food22 and food25 > farm25 - 1 and food25 > all25 and max(s[("INPUT", t)] for t in YEARS) == s[("INPUT", "2022")], (farm22, food22, farm25, food25)
    return chart(
        id="age1-precios-cadena",
        lens="elige", theme="agricultura",
        title={"es": f"Lo que cobran los agricultores de la UE subió un {fmt_es(farm22)} % de {BASE} a 2022; los alimentos en la tienda, un {fmt_es(food22)} %",
               "en": f"Prices received by EU farmers rose {farm22:g}% from {BASE} to 2022; food prices in shops, {food22:g}%"},
        subtitle={"es": f"Índices de precios nominales en la UE, {BASE} = 100, {FIRST}-{LAST}. En {LAST}, los alimentos en la tienda llevan un {fmt_es(food25)} % más que en {BASE}, y los agricultores cobran un {fmt_es(farm25)} % más",
                  "en": f"Nominal price indices in the EU, {BASE} = 100, {FIRST}-{LAST}. By {LAST}, food in shops is {food25:g}% dearer than in {BASE}, and farmers receive {farm25:g}% more"},
        unit={"es": f"índice, {BASE} = 100", "en": f"index, {BASE} = 100"},
        source=eurostat_source("aact_eaa05", also=[eurostat_source("prc_hicp_aind")]),
        notes={"es": [f"Cuatro índices de precios sin descontar la inflación, con {BASE} = 100. «Precios que cobran los agricultores»: precio al productor de toda la producción agraria (cuentas económicas de la agricultura, aact_eaa05). «Insumos»: precio de los bienes y servicios que consume el campo (semillas, energía, fertilizantes, piensos, veterinario y otros). «Alimentos» y «todos los precios»: índice de precios de consumo armonizado (IPCA, prc_hicp_aind), alimentos sin bebidas (CP011) y conjunto del índice (CP00), recalculados con base {BASE}.",
                      f"En 2022, los fertilizantes llegaron a costar al campo un {fmt_es(round(fert22 - 100, 1))} % más que en {BASE} y la energía un {fmt_es(round(ener22 - 100, 1))} % más; el conjunto de los insumos, un {fmt_es(inp22)} % más. En {LAST}, los insumos cuestan un {fmt_es(inp25)} % más que en {BASE}.",
                      "Los precios de la tienda incluyen la transformación, el transporte, la distribución, los impuestos y los alimentos importados; los agrarios, toda la producción del campo europeo, también la que se exporta o se destina a piensos. Por eso las dos series no se pueden restar para saber quién se queda la diferencia."],
               "en": [f"Four price indices not adjusted for inflation, with {BASE} = 100. «Prices received by farmers»: producer price of all agricultural output (economic accounts for agriculture, aact_eaa05). «Inputs»: price of the goods and services farms consume (seeds, energy, fertilisers, feed, vet and others). «Food» and «all consumer prices»: harmonised index of consumer prices (HICP, prc_hicp_aind), food excluding beverages (CP011) and the all-items index (CP00), rebased to {BASE}.",
                      f"In 2022, fertilisers cost farms {round(fert22 - 100, 1):g}% more than in {BASE} and energy {round(ener22 - 100, 1):g}% more; inputs as a whole, {inp22:g}% more. In {LAST}, inputs cost {inp25:g}% more than in {BASE}.",
                      "Shop prices include processing, transport, retail, taxes and imported food; farm prices cover all European farm output, including what is exported or used as feed. So the two series cannot be subtracted to see who keeps the difference."]},
        rows=out,
        geos=geo.geo_table(["EU27"]),
        extra={"dimensions": {"series": SERIES}},
    )


SUB_YEAR = "2025"


def ayudas_renta():
    raw = sources.eurostat("aact_eaa01", unit="MIO_EUR", indic_agr="PRD_BP", am_item=["AM310000", "AM320000"], time=SUB_YEAR)
    sub = sources.eurostat("aact_eaa01", unit="MIO_EUR", indic_agr="SUB", am_item="AM180000", time=SUB_YEAR)
    v = {(r["geo"], r["am_item"]): r["value"] for r in from_eurostat(raw, ["am_item"])}
    sp = {r["geo"]: r["value"] for r in from_eurostat(sub, [])}
    out, parts = [], {}
    for g in ["EU27", *geo.EU27]:
        fi = v.get((g, "AM320000"))
        if not fi or (g, "AM310000") not in v or g not in sp:
            continue
        total = v[(g, "AM310000")] + sp[g]
        out.append({"geo": g, "time": SUB_YEAR, "value": round(100 * total / fi, 1)})
        parts[g] = {"production": round(100 * v[(g, "AM310000")] / fi, 1), "products": round(100 * sp[g] / fi, 1)}
    s = {r["geo"]: r["value"] for r in out}
    countries = sorted((c for c in geo.EU27 if c in s), key=lambda c: -s[c])
    top, low = countries[0], countries[-1]
    over_half = [c for c in countries if s[c] > 50]
    eu = s["EU27"]
    eu_bn = round((v[("EU27", "AM310000")] + sp["EU27"]) / 1000, 1)
    assert len(countries) == 27 and top == "FIN" and low == "NLD" and len(over_half) == 6, (top, low, over_half)
    return chart(
        id="age2-ayudas-renta",
        lens="elige", theme="agricultura",
        title={"es": f"Las subvenciones son el {fmt_es(eu)} % de la renta agraria de la UE; en {geo.name(top, 'es')}, el {fmt_es(s[top])} %",
               "en": f"Subsidies make up {eu:g}% of EU farm income; in {geo.name(top, 'en')}, {s[top]:g}%"},
        subtitle={"es": f"Subvenciones a la producción y a los productos agrarios, en % de la renta de los factores de la agricultura, {SUB_YEAR}. UE: {fmt_es(eu_bn)} mil millones de euros. En {len(over_half)} países, más de la mitad",
                  "en": f"Subsidies on agricultural production and products, as % of agricultural factor income, {SUB_YEAR}. EU: {eu_bn:g} billion euros. In {len(over_half)} countries, more than half"},
        unit={"es": "% de la renta de los factores", "en": "% of factor income"},
        source=eurostat_source("aact_eaa01"),
        notes={"es": ["Cuentas económicas de la agricultura, a precios corrientes. La renta de los factores es lo que queda de la producción agraria después de pagar los insumos, la depreciación y los impuestos, más las subvenciones: con ella se pagan los salarios, los alquileres de la tierra, los intereses y el beneficio del agricultor.",
                      f"Se suman las «otras subvenciones a la producción», que no dependen de cuánto se produce (en la UE, el {fmt_es(parts['EU27']['production'])} % de la renta), y las subvenciones a los productos, ligadas a un cultivo o a un tipo de ganado ({fmt_es(parts['EU27']['products'])} %). La mayoría son pagos de la PAC, pero también entran las ayudas nacionales.",
                      "Un porcentaje alto puede deberse a ayudas grandes o a una renta pequeña: en un mal año, la misma ayuda pesa más. No incluye las ayudas a la inversión, que son transferencias de capital."],
               "en": ["Economic accounts for agriculture, at current prices. Factor income is what remains of farm output after paying for inputs, depreciation and taxes, plus subsidies: it pays wages, land rents, interest and the farmer's profit.",
                      f"It adds up «other subsidies on production», which do not depend on how much is produced (in the EU, {parts['EU27']['production']:g}% of income), and subsidies on products, linked to a crop or type of livestock ({parts['EU27']['products']:g}%). Most are CAP payments, but national aid is included too.",
                      "A high share can reflect large subsidies or a small income: in a bad year, the same aid weighs more. Investment aid, which is a capital transfer, is not included."]},
        rows=sorted(out, key=lambda r: r["geo"]),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"parts": parts},
    )


BUILDERS = [precios_cadena, ayudas_renta]

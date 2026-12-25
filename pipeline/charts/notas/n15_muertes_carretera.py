"""N15. Muertes en carretera por millón de habitantes en 2025 y cambio desde 2019, país por país.

Fuente: tabla de la Comisión Europea del 27 de octubre de 2026 (base CARE y fuentes nacionales), con los datos
definitivos de 2025. Eurostat (sdg_11_40) solo llega a 2024: se usa para comprobar los muertos de 2019.
"""

import html
import re

from lib import geo, sources
from lib.http import fetch
from lib.output import chart

from ..common import from_eurostat

URL = ("https://transport.ec.europa.eu/news-events/news/"
       "road-safety-statistics-2025-confirm-drop-eu-road-deaths-2026-10-27_en")
YEAR, BASE, TARGET = "2025", "2019", -50

NAMES = {
    "EU-27": "EU27", "Belgium": "BEL", "Bulgaria": "BGR", "Czechia": "CZE", "Denmark": "DNK", "Germany": "DEU",
    "Estonia": "EST", "Ireland": "IRL", "Greece": "GRC", "Spain": "ESP", "France": "FRA", "Croatia": "HRV",
    "Italy": "ITA", "Cyprus": "CYP", "Latvia": "LVA", "Lithuania": "LTU", "Luxembourg": "LUX", "Hungary": "HUN",
    "Malta": "MLT", "Netherlands": "NLD", "Austria": "AUT", "Poland": "POL", "Portugal": "PRT", "Romania": "ROU",
    "Slovenia": "SVN", "Slovakia": "SVK", "Finland": "FIN", "Sweden": "SWE",
}
SOURCE = {"name": "Comisión Europea, base de datos CARE y fuentes nacionales", "dataset": "Road safety statistics 2025",
          "url": URL, "license": "CC BY 4.0"}

COMMON_NOTES = {
    "es": ["Personas que mueren por un accidente de tráfico, según los datos de la policía que los países envían a la Comisión.",
           "Son las cifras definitivas de 2025 que publicó la Comisión el 27 de octubre de 2026. En varios países proceden de fuentes nacionales y todavía pueden revisarse.",
           "En los Países Bajos, la policía registra entre el 85 % y el 90 % de los muertos que publica el país: en 2025, 612 en esta tabla frente a 759 en el recuento nacional."],
    "en": ["People killed in road crashes, according to the police data countries send to the Commission.",
           "These are the final 2025 figures published by the Commission on 27 October 2026. For several countries they come from national sources and may still be revised.",
           "In the Netherlands, police record between 85% and 90% of the deaths the country publishes: in 2025, 612 in this table against 759 in the national count."],
}


def _table() -> dict[str, dict]:
    """Tabla de la nota de la Comisión: muertos, tasa por millón y cambio (%) frente a 2024 y 2019."""
    text = fetch(URL, ".html", headers={"User-Agent": "Mozilla/5.0"}).read_text(encoding="utf-8")
    out = {}
    for tr in re.findall(r"<tr.*?</tr>", text, re.S):
        cells = [html.unescape(re.sub(r"<[^>]+>", "", c)).replace("\xa0", " ").strip()
                 for c in re.findall(r"<t[dh].*?</t[dh]>", tr, re.S)]
        if cells and cells[0] in NAMES:
            deaths, rate, vs_prev, vs_base = (int(re.sub(r"[ %,]", "", c).replace("−", "-")) for c in cells[1:5])
            out[NAMES[cells[0]]] = {"deaths": deaths, "rate": rate, "vs2024": vs_prev, "vs2019": vs_base}
    assert set(out) == set(geo.EU27) | {"EU27"}, set(geo.EU27) ^ set(out)
    return out


def _check_base(t: dict) -> None:
    """El cambio que publica la Comisión coincide con los muertos de 2019 de Eurostat (margen de 1 punto)."""
    raw = sources.eurostat("sdg_11_40", unit="NR", tra_infr="TOTAL", time=BASE)
    base = {r["geo"]: r["value"] for r in from_eurostat(raw, [])}
    for g, r in t.items():
        calc = (r["deaths"] / base[g] - 1) * 100
        assert abs(calc - r["vs2019"]) <= 1, (g, calc, r["vs2019"])


def carretera_paises():
    t = _table()
    rate = {g: r["rate"] for g, r in t.items()}
    order = sorted(geo.EU27, key=lambda c: -rate[c])
    assert order[0] == "BGR" and order[-1] == "SWE" and (rate["BGR"], rate["SWE"], rate["EU27"]) == (71, 19, 43)
    return chart(
        id="n15-carretera-paises",
        lens="dentro", theme="transporte",
        title={"es": f"En Bulgaria mueren en la carretera {rate['BGR']} personas por millón de habitantes; en Suecia, {rate['SWE']}",
               "en": f"In Bulgaria, {rate['BGR']} people per million inhabitants die on the roads; in Sweden, {rate['SWE']}"},
        subtitle={"es": f"Muertes en accidentes de tráfico por millón de habitantes, {YEAR}. UE: {rate['EU27']}",
                  "en": f"Road deaths per million inhabitants, {YEAR}. EU: {rate['EU27']}"},
        unit={"es": "muertes por millón de habitantes", "en": "deaths per million inhabitants"},
        source=SOURCE,
        notes={"es": COMMON_NOTES["es"] + [
                   "La tasa compara muertos con habitantes, no con kilómetros recorridos: un país donde se conduce más, o por el que pasa mucho tráfico extranjero, puede tener más muertes sin que sus carreteras sean más peligrosas por kilómetro."],
               "en": COMMON_NOTES["en"] + [
                   "The rate compares deaths with inhabitants, not with kilometres travelled: a country where people drive more, or with a lot of foreign through traffic, can have more deaths without its roads being more dangerous per kilometre."]},
        rows=[{"geo": g, "time": YEAR, "value": rate[g]} for g in sorted(rate)],
        geos=geo.geo_table(rate),
    )


def carretera_cambio():
    t = _table()
    _check_base(t)
    ch = {g: r["vs2019"] for g, r in t.items()}
    down = [c for c in geo.EU27 if ch[c] < 0]
    up = [c for c in geo.EU27 if ch[c] > 0]
    assert len(down) == 21 and len(up) == 6 and ch["EU27"] == -15 and min(ch, key=ch.get) == "POL", (down, up)
    return chart(
        id="n15-carretera-cambio",
        lens="dentro", theme="transporte",
        title={"es": f"Las muertes en carretera han bajado en {len(down)} de los 27 países desde {BASE}; en Polonia, un {-ch['POL']} %",
               "en": f"Road deaths have fallen in {len(down)} of the 27 countries since {BASE}; in Poland, by {-ch['POL']}%"},
        subtitle={"es": f"Cambio en el número de muertes en accidentes de tráfico entre {BASE} y {YEAR}, en %. UE: −{-ch['EU27']} %. Objetivo para 2030: −50 %",
                  "en": f"Change in the number of road deaths between {BASE} and {YEAR}, %. EU: −{-ch['EU27']}%. Target for 2030: −50%"},
        unit={"es": f"% de cambio desde {BASE}", "en": f"% change since {BASE}"},
        source=SOURCE,
        notes={"es": COMMON_NOTES["es"] + [
                   "El cambio se calcula sobre el número de muertos, no sobre la tasa por habitante. En países pequeños, pocas muertes mueven mucho el porcentaje: Luxemburgo pasó de 22 en 2019 a 29 en 2025, y Malta, de 16 a 19.",
                   "El objetivo de reducir las muertes a la mitad para 2030 es para el conjunto de la UE. La Comisión toma 2019 como año de referencia."],
               "en": COMMON_NOTES["en"] + [
                   "The change is calculated on the number of deaths, not on the rate per inhabitant. In small countries a few deaths move the percentage a lot: Luxembourg went from 22 in 2019 to 29 in 2025, and Malta from 16 to 19.",
                   "The target of halving deaths by 2030 is for the EU as a whole. The Commission uses 2019 as the baseline year."]},
        rows=[{"geo": g, "time": f"{BASE}-{YEAR}", "value": ch[g]} for g in sorted(ch)],
        geos=geo.geo_table(ch),
        extra={"targets": [{"value": TARGET, "label": {"es": "Objetivo UE 2030", "en": "EU 2030 target"}}]},
    )


BUILDERS = [carretera_paises, carretera_cambio]

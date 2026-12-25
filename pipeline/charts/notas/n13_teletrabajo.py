"""N13. Quién trabaja desde casa, país por país, y cómo ha cambiado desde 2022.

El tema Empleo no publica el trabajo desde casa: esta nota lo enlaza sin repetir su paro juvenil ni su tasa de empleo.
"""

from lib import geo, sources
from lib.output import chart

from ..common import eurostat_source, from_eurostat

START, END = "2022", "2025"

FREQ = {
    "ALM": {"es": "Al menos a veces", "en": "At least sometimes"},
    "USU": {"es": "Habitualmente", "en": "Usually"},
    "SMT": {"es": "A veces", "en": "Sometimes"},
}

COMMON_NOTES = {
    "es": ["Ocupados de 20 a 64 años que trabajan desde casa, en % del total de ocupados, según la encuesta de población activa (EU-LFS). «Habitualmente» es la mitad o más de los días trabajados en las cuatro semanas anteriores a la entrevista; «a veces», menos de la mitad, pero al menos una hora.",
           "Las diferencias entre países no solo dependen de leyes o de empresas: pesa mucho cuánta gente trabaja en oficinas y servicios, donde se puede trabajar desde casa, y cuánta en la industria, el comercio, la agricultura o la hostelería, donde casi no."],
    "en": ["Employed people aged 20 to 64 who work from home, as % of all employed people, from the EU Labour Force Survey (EU-LFS). \"Usually\" means half or more of the days worked in the four weeks before the interview; \"sometimes\" means less than half, but at least one hour.",
           "Differences between countries do not depend only on laws or employers: what matters a lot is how many people work in offices and services, where working from home is possible, and how many in industry, retail, farming or hospitality, where it hardly is."],
}
FLAG_NOTES = {
    "es": "En España y Francia, Eurostat marca la definición como distinta de la común (marca «d»). Dinamarca (2023), Bulgaria y Francia (2024) tienen ruptura de serie (marca «b»).",
    "en": "For Spain and France, Eurostat flags the definition as different from the common one (flag \"d\"). Denmark (2023), Bulgaria and France (2024) have breaks in series (flag \"b\").",
}


def fmt_es(x: float) -> str:
    return f"{x:g}".replace(".", ",")


def _eu(rows):
    return [r for r in rows if r["geo"] in geo.EU27 or r["geo"] == "EU27"]


def _rows(years):
    raw = sources.eurostat("lfsa_ehomp", sex="T", age="Y20-64", wstatus="EMP", unit="PC",
                           frequenc=["USU", "SMT"], time=years)
    return _eu(from_eurostat(raw, ["frequenc"]))


def teletrabajo_paises():
    out = _rows([END])
    v = {(r["geo"], r["frequenc"]): r["value"] for r in out}
    for g in sorted({r["geo"] for r in out}):
        flag = next((r.get("flag") for r in out if r["geo"] == g and r.get("flag")), None)
        out.append({"geo": g, "time": END, "frequenc": "ALM", "value": round(v[(g, "USU")] + v[(g, "SMT")], 1),
                    **({"flag": flag} if flag else {})})
    alm = {r["geo"]: r["value"] for r in out if r["frequenc"] == "ALM"}
    assert len([c for c in geo.EU27 if c in alm]) == 27
    order = sorted(geo.EU27, key=lambda c: -alm[c])
    assert order[0] == "NLD" and order[-1] == "ROU" and order[-2] == "BGR", order
    assert alm["NLD"] == 56.1 and alm["ROU"] == 3.6 and alm["EU27"] == 23.3, (alm["NLD"], alm["ROU"], alm["EU27"])
    return chart(
        id="n13-teletrabajo-paises",
        lens="dentro", theme="empleo",
        title={"es": f"En los Países Bajos, el {fmt_es(alm['NLD'])} % de los ocupados trabaja desde casa al menos a veces; en Rumanía, el {fmt_es(alm['ROU'])} %",
               "en": f"In the Netherlands, {alm['NLD']:g}% of employed people work from home at least sometimes; in Romania, {alm['ROU']:g}%"},
        subtitle={"es": f"Ocupados de 20 a 64 años que trabajan desde casa, en % del total de ocupados, {END}. UE: {fmt_es(v[('EU27', 'USU')])} % habitualmente y {fmt_es(v[('EU27', 'SMT')])} % a veces",
                  "en": f"Employed people aged 20 to 64 working from home, as % of all employed people, {END}. EU: {v[('EU27', 'USU')]:g}% usually and {v[('EU27', 'SMT')]:g}% sometimes"},
        unit={"es": "% de los ocupados", "en": "% of employed people"},
        source=eurostat_source("lfsa_ehomp"),
        notes={"es": COMMON_NOTES["es"] + [
                   "«Al menos a veces» es la suma de «habitualmente» y «a veces», calculada aquí con los valores publicados por Eurostat, redondeados a una décima.",
                   FLAG_NOTES["es"]],
               "en": COMMON_NOTES["en"] + [
                   "\"At least sometimes\" is the sum of \"usually\" and \"sometimes\", calculated here from the values published by Eurostat, rounded to one decimal place.",
                   FLAG_NOTES["en"]]},
        rows=sorted(out, key=lambda r: (r["frequenc"], r["geo"])),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"dimensions": {"frequenc": FREQ}},
    )


def teletrabajo_cambio():
    out = _rows([START, END])
    v = {(r["geo"], r["time"], r["frequenc"]): r["value"] for r in out}
    usu_down = [c for c in geo.EU27 if v[(c, END, "USU")] < v[(c, START, "USU")]]
    smt_up = [c for c in geo.EU27 if v[(c, END, "SMT")] > v[(c, START, "SMT")]]
    assert len(usu_down) == 20 and len(smt_up) == 20, (len(usu_down), len(smt_up))
    assert (v[("EU27", START, "USU")], v[("EU27", END, "USU")], v[("EU27", START, "SMT")], v[("EU27", END, "SMT")]) == (10.2, 8.9, 12.6, 14.4)
    return chart(
        id="n13-teletrabajo-cambio",
        lens="dentro", theme="empleo",
        title={"es": f"Desde {START}, en {len(usu_down)} países de la UE ha bajado el trabajo desde casa habitual y en {len(smt_up)} ha subido el ocasional",
               "en": f"Since {START}, usual home working has fallen in {len(usu_down)} EU countries and occasional home working has risen in {len(smt_up)}"},
        subtitle={"es": f"Ocupados de 20 a 64 años que trabajan desde casa habitualmente o a veces, en % del total de ocupados, {START} y {END}",
                  "en": f"Employed people aged 20 to 64 who usually or sometimes work from home, as % of all employed people, {START} and {END}"},
        unit={"es": "% de los ocupados", "en": "% of employed people"},
        source=eurostat_source("lfsa_ehomp"),
        notes={"es": COMMON_NOTES["es"] + [
                   f"Se empieza en {START} porque en 2021 cambió el reglamento de la encuesta (ruptura de serie en casi todos los países) y porque 2020 y 2021 fueron años de confinamientos.",
                   FLAG_NOTES["es"]],
               "en": COMMON_NOTES["en"] + [
                   f"The chart starts in {START} because the survey regulation changed in 2021 (break in series in almost every country) and because 2020 and 2021 were lockdown years.",
                   FLAG_NOTES["en"]]},
        rows=sorted(out, key=lambda r: (r["frequenc"], r["geo"], r["time"])),
        geos=geo.geo_table(r["geo"] for r in out),
        extra={"dimensions": {"frequenc": {k: FREQ[k] for k in ("USU", "SMT")}}},
    )


BUILDERS = [teletrabajo_paises, teletrabajo_cambio]

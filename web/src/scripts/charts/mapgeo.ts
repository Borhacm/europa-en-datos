// Geometría de la pestaña «Mapa» de los rankings (ver choropleth.ts): países de la UE, con GISCO NUTS 0.
import { geoAzimuthalEqualArea } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { MapGeo } from "./choropleth";
import type { Chart } from "./core";

export type MapKind = "countries";

/** Qué mapa admite un ranking: países de la UE, si hay al menos 15 en los datos. */
export function mapKind(chart: Pick<Chart, "geos" | "rows">): MapKind | null {
  const geos = new Set(chart.rows.map((r) => r.geo));
  const eu = [...geos].filter((g) => chart.geos[g]?.eu && !chart.geos[g]?.aggregate).length;
  return eu >= 15 ? "countries" : null;
}

// Marco de Europa (el mismo que el mapa regional): Canarias, Madeira y Azores quedan fuera
const FRAME: GeoJSON.MultiPoint = { type: "MultiPoint", coordinates: [[-10.5, 35], [34.5, 34.5], [31, 70.5], [-9, 64]] };

let countries: Promise<GeoJSON.Feature[]> | null = null;

export async function loadMapGeo(_kind: MapKind): Promise<MapGeo> {
  countries ??= fetch("/data/geo/nuts0.json").then((r) => r.json()).then((topo: Topology) => {
    const obj = Object.values(topo.objects)[0] as GeometryCollection;
    return (feature(topo, obj) as unknown as GeoJSON.FeatureCollection).features;
  });
  const feats = await countries;
  return {
    shapes: feats.map((f) => ({ key: (f.properties as { ISO3_CODE?: string }).ISO3_CODE, feature: f })),
    projection: (box) => geoAzimuthalEqualArea().rotate([-10, -52]).fitExtent(box, FRAME).clipExtent(box),
    aspect: 0.82,
    ref: "EU27",
    source: { es: "Eurostat GISCO, NUTS 2024", en: "Eurostat GISCO, NUTS 2024" },
  };
}

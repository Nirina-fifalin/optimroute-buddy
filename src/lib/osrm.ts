import type { Point } from "@/types";
import { distance as haversine } from "./distance";

const OSRM = "https://router.project-osrm.org";

export type DistMatrix = number[][]; // km, [i][j]

/**
 * Récupère une matrice de distances réelles (km) en suivant les routes via OSRM /table.
 * Fallback Haversine si l'appel échoue.
 */
export async function fetchDistanceMatrix(points: Point[]): Promise<DistMatrix> {
  const coords = points.map((p) => `${p.lng},${p.lat}`).join(";");
  const url = `${OSRM}/table/v1/driving/${coords}?annotations=distance`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("OSRM table failed");
    const json = (await res.json()) as { distances?: number[][] };
    if (!json.distances) throw new Error("no distances");
    // mètres -> km
    return json.distances.map((row) => row.map((m) => (m ?? 0) / 1000));
  } catch {
    // fallback Haversine
    return points.map((a) => points.map((b) => haversine(a, b)));
  }
}

/**
 * Récupère la géométrie réelle (suite de [lat,lng]) d'un trajet ordonné via OSRM /route.
 * Fallback : ligne droite entre les points.
 */
export async function fetchRouteGeometry(
  ordered: Point[],
): Promise<[number, number][]> {
  if (ordered.length < 2) return ordered.map((p) => [p.lat, p.lng]);
  const coords = ordered.map((p) => `${p.lng},${p.lat}`).join(";");
  const url = `${OSRM}/route/v1/driving/${coords}?overview=full&geometries=geojson`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("OSRM route failed");
    const json = (await res.json()) as {
      routes?: { geometry: { coordinates: [number, number][] } }[];
    };
    const coordsOut = json.routes?.[0]?.geometry?.coordinates;
    if (!coordsOut) throw new Error("no geometry");
    // GeoJSON = [lng,lat] -> [lat,lng]
    return coordsOut.map(([lng, lat]) => [lat, lng]);
  } catch {
    return ordered.map((p) => [p.lat, p.lng]);
  }
}

import { useState, useCallback } from "react";
import type { AlgoResult, Point } from "@/types";
import { bruteForce } from "@/components/algorithms/BruteForce";
import { nearestNeighbor } from "@/components/algorithms/NearestNeighbor";
import { aStar } from "@/components/algorithms/AStar";
import { fetchDistanceMatrix, fetchRouteGeometry } from "@/lib/osrm";

export function useAlgorithms() {
  const [results, setResults] = useState<AlgoResult[] | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState<string>("");

  const run = useCallback(async (points: Point[]) => {
    setIsRunning(true);
    setResults(null);
    setStatus("Calcul des distances routières (OSRM)…");
    const matrix = await fetchDistanceMatrix(points);

    setStatus("Exécution des 3 algorithmes…");
    const r = [
      bruteForce(points, matrix),
      nearestNeighbor(points, matrix),
      aStar(points, matrix),
    ];
    setResults(r);

    setStatus("Tracé des itinéraires sur la carte…");
    const withGeo = await Promise.all(
      r.map(async (algo) => ({
        ...algo,
        geometry: await fetchRouteGeometry(algo.path),
      })),
    );
    setResults(withGeo);
    setStatus("");
    setIsRunning(false);
  }, []);

  return {
    results,
    isRunning,
    status,
    run,
    reset: () => setResults(null),
  };
}

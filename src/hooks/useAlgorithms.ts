import { useState, useCallback } from "react";
import type { AlgoResult, Point } from "@/types";
import { bruteForce } from "@/components/algorithms/BruteForce";
import { nearestNeighbor } from "@/components/algorithms/NearestNeighbor";
import { aStar } from "@/components/algorithms/AStar";

export function useAlgorithms() {
  const [results, setResults] = useState<AlgoResult[] | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const run = useCallback(async (points: Point[]) => {
    setIsRunning(true);
    setResults(null);
    await new Promise((r) => setTimeout(r, 500));
    const r = [bruteForce(points), nearestNeighbor(points), aStar(points)];
    setResults(r);
    setIsRunning(false);
  }, []);

  return { results, isRunning, run, reset: () => setResults(null) };
}

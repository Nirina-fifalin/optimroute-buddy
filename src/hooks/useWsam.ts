import { useMemo } from "react";
import type { AlgoResult, Weights } from "@/types";

// Fixed normalized notes (1-5) per algo per criterion
// Order: speed, quality, scalability, simplicity
const NOTES: Record<string, [number, number, number, number]> = {
  brute: [1, 5, 1, 5],
  nn: [4, 3, 3, 4],
  astar: [3, 4, 5, 2],
};

export function useWsam(results: AlgoResult[] | null, weights: Weights) {
  return useMemo(() => {
    const total =
      weights.speed + weights.quality + weights.scalability + weights.simplicity;
    const w = [
      weights.speed / 100,
      weights.quality / 100,
      weights.scalability / 100,
      weights.simplicity / 100,
    ];
    const rows = (results ?? []).map((r) => {
      const notes = NOTES[r.key];
      const score = notes.reduce((acc, n, i) => acc + n * w[i], 0);
      return { algo: r, notes, score };
    });
    const winner = rows.length
      ? rows.reduce((a, b) => (b.score > a.score ? b : a))
      : null;
    return { rows, winner, total };
  }, [results, weights]);
}

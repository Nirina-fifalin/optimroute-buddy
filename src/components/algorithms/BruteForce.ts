import type { AlgoResult, Point } from "@/types";
import { pathDistance } from "@/lib/distance";

function* permutations<T>(arr: T[]): Generator<T[]> {
  if (arr.length <= 1) {
    yield arr.slice();
    return;
  }
  for (let i = 0; i < arr.length; i++) {
    const rest = arr.slice(0, i).concat(arr.slice(i + 1));
    for (const p of permutations(rest)) yield [arr[i], ...p];
  }
}

export function bruteForce(points: Point[]): AlgoResult {
  const start = performance.now();
  const home = points[0];
  const shops = points.slice(1);
  let best: Point[] = [];
  let bestD = Infinity;
  for (const perm of permutations(shops)) {
    const full = [home, ...perm, home];
    const d = pathDistance(full);
    if (d < bestD) {
      bestD = d;
      best = full;
    }
  }
  return {
    name: "Force brute",
    key: "brute",
    path: best,
    distance: bestD,
    timeMs: performance.now() - start,
    complexity: "O(n!)",
    isOptimal: "Exact (solution garantie optimale)",
    color: "#f06060",
  };
}

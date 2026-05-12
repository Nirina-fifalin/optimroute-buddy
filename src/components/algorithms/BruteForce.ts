import type { AlgoResult, Point } from "@/types";
import type { DistMatrix } from "@/lib/osrm";

function* permutations(arr: number[]): Generator<number[]> {
  if (arr.length <= 1) {
    yield arr.slice();
    return;
  }
  for (let i = 0; i < arr.length; i++) {
    const rest = arr.slice(0, i).concat(arr.slice(i + 1));
    for (const p of permutations(rest)) yield [arr[i], ...p];
  }
}

function pathDist(idx: number[], m: DistMatrix): number {
  let d = 0;
  for (let i = 0; i < idx.length - 1; i++) d += m[idx[i]][idx[i + 1]];
  return d;
}

export function bruteForce(points: Point[], m: DistMatrix): AlgoResult {
  const start = performance.now();
  const n = points.length;
  const shops = Array.from({ length: n - 1 }, (_, i) => i + 1);
  let bestIdx: number[] = [0, 0];
  let bestD = Infinity;
  for (const perm of permutations(shops)) {
    const full = [0, ...perm, 0];
    const d = pathDist(full, m);
    if (d < bestD) {
      bestD = d;
      bestIdx = full;
    }
  }
  return {
    name: "Force brute",
    key: "brute",
    path: bestIdx.map((i) => points[i]),
    distance: bestD,
    timeMs: performance.now() - start,
    complexity: "O(n!)",
    isOptimal: "Exact (solution garantie optimale)",
    color: "#f06060",
  };
}

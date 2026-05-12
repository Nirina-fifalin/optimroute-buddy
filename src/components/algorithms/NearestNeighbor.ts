import type { AlgoResult, Point } from "@/types";
import type { DistMatrix } from "@/lib/osrm";

export function nearestNeighbor(points: Point[], m: DistMatrix): AlgoResult {
  const start = performance.now();
  const n = points.length;
  const visited = new Array(n).fill(false);
  visited[0] = true;
  const idx = [0];
  let cur = 0;
  let total = 0;
  for (let step = 1; step < n; step++) {
    let bestI = -1;
    let bestD = Infinity;
    for (let i = 1; i < n; i++) {
      if (!visited[i] && m[cur][i] < bestD) {
        bestD = m[cur][i];
        bestI = i;
      }
    }
    visited[bestI] = true;
    idx.push(bestI);
    total += bestD;
    cur = bestI;
  }
  total += m[cur][0];
  idx.push(0);
  return {
    name: "Plus proche voisin",
    key: "nn",
    path: idx.map((i) => points[i]),
    distance: total,
    timeMs: performance.now() - start,
    complexity: "O(n²)",
    isOptimal: "Approché (peut ne pas être optimal)",
    color: "#f5a623",
  };
}

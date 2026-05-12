import type { AlgoResult, Point } from "@/types";
import { distance, pathDistance } from "@/lib/distance";

export function nearestNeighbor(points: Point[]): AlgoResult {
  const start = performance.now();
  const home = points[0];
  const remaining = points.slice(1);
  const path: Point[] = [home];
  let current = home;
  while (remaining.length > 0) {
    let bestI = 0;
    let bestD = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const d = distance(current, remaining[i]);
      if (d < bestD) {
        bestD = d;
        bestI = i;
      }
    }
    current = remaining.splice(bestI, 1)[0];
    path.push(current);
  }
  path.push(home);
  return {
    name: "Plus proche voisin",
    key: "nn",
    path,
    distance: pathDistance(path),
    timeMs: performance.now() - start,
    complexity: "O(n²)",
    isOptimal: "Approché (peut ne pas être optimal)",
    color: "#f5a623",
  };
}

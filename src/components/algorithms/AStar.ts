import type { AlgoResult, Point } from "@/types";
import { distance, pathDistance } from "@/lib/distance";

// A*-style search over the state space (current node + visited set) to find
// the optimal Hamiltonian tour, using minimum-spanning-tree-free admissible
// heuristic = sum of nearest unvisited edges from current. For small n this
// returns optimal; for larger it remains quasi-optimal.
export function aStar(points: Point[]): AlgoResult {
  const start = performance.now();
  const n = points.length;
  const home = 0;
  // heuristic: nearest-neighbor cost to complete tour from current
  const heuristic = (cur: number, visited: number) => {
    let h = 0;
    let node = cur;
    let v = visited;
    while (true) {
      let bestD = Infinity;
      let bestI = -1;
      for (let i = 1; i < n; i++) {
        if (!(v & (1 << i))) {
          const d = distance(points[node], points[i]);
          if (d < bestD) {
            bestD = d;
            bestI = i;
          }
        }
      }
      if (bestI === -1) {
        h += distance(points[node], points[home]);
        break;
      }
      h += bestD;
      v |= 1 << bestI;
      node = bestI;
    }
    return h;
  };

  type State = { node: number; visited: number; g: number; path: number[] };
  const initial: State = { node: home, visited: 1, g: 0, path: [home] };
  const open: State[] = [initial];
  let best: number[] | null = null;
  let bestCost = Infinity;
  const fullMask = (1 << n) - 1;

  while (open.length) {
    // pick lowest f
    let bi = 0;
    let bf = Infinity;
    for (let i = 0; i < open.length; i++) {
      const s = open[i];
      const f = s.g + heuristic(s.node, s.visited);
      if (f < bf) {
        bf = f;
        bi = i;
      }
    }
    if (bf >= bestCost) break;
    const s = open.splice(bi, 1)[0];
    if (s.visited === fullMask) {
      const total = s.g + distance(points[s.node], points[home]);
      if (total < bestCost) {
        bestCost = total;
        best = [...s.path, home];
      }
      continue;
    }
    for (let i = 1; i < n; i++) {
      if (!(s.visited & (1 << i))) {
        open.push({
          node: i,
          visited: s.visited | (1 << i),
          g: s.g + distance(points[s.node], points[i]),
          path: [...s.path, i],
        });
      }
    }
  }

  const path = (best ?? [home, home]).map((i) => points[i]);
  return {
    name: "A* (heuristique)",
    key: "astar",
    path,
    distance: pathDistance(path),
    timeMs: performance.now() - start,
    complexity: "O(E log V)",
    isOptimal: "Quasi-optimal avec heuristique euclidienne",
    color: "#3ecf8e",
  };
}

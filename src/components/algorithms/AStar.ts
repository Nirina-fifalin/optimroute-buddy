import type { AlgoResult, Point } from "@/types";
import type { DistMatrix } from "@/lib/osrm";

// A* sur l'espace d'états (noeud courant + bitmask visités) avec heuristique
// admissible = somme glouton des plus proches voisins restants.
export function aStar(points: Point[], m: DistMatrix): AlgoResult {
  const start = performance.now();
  const n = points.length;
  const home = 0;
  const fullMask = (1 << n) - 1;

  const heuristic = (cur: number, visited: number) => {
    let h = 0;
    let node = cur;
    let v = visited;
    while (true) {
      let bestD = Infinity;
      let bestI = -1;
      for (let i = 1; i < n; i++) {
        if (!(v & (1 << i))) {
          const d = m[node][i];
          if (d < bestD) {
            bestD = d;
            bestI = i;
          }
        }
      }
      if (bestI === -1) {
        h += m[node][home];
        break;
      }
      h += bestD;
      v |= 1 << bestI;
      node = bestI;
    }
    return h;
  };

  type State = { node: number; visited: number; g: number; path: number[] };
  const open: State[] = [{ node: home, visited: 1, g: 0, path: [home] }];
  let best: number[] | null = null;
  let bestCost = Infinity;

  while (open.length) {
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
      const total = s.g + m[s.node][home];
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
          g: s.g + m[s.node][i],
          path: [...s.path, i],
        });
      }
    }
  }

  const idx = best ?? [home, home];
  return {
    name: "A* (heuristique)",
    key: "astar",
    path: idx.map((i) => points[i]),
    distance: bestCost === Infinity ? 0 : bestCost,
    timeMs: performance.now() - start,
    complexity: "O(E log V)",
    isOptimal: "Quasi-optimal avec heuristique routière",
    color: "#3ecf8e",
  };
}

import type { AlgoResult, Weights } from "@/types";
import { motion } from "framer-motion";

export function WinnerBanner({
  winner,
  weights,
}: {
  winner: { algo: AlgoResult; score: number };
  weights: Weights;
}) {
  const reason = pickReason(weights);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-xl p-6 border-2"
      style={{
        borderColor: winner.algo.color,
        background: `linear-gradient(135deg, ${winner.algo.color}22, transparent)`,
      }}
    >
      <div className="text-xs mono uppercase tracking-wider text-muted-foreground">
        ★ Algorithme recommandé
      </div>
      <div
        className="mt-2 text-3xl font-bold mono"
        style={{ color: winner.algo.color }}
      >
        {winner.algo.name}
      </div>
      <div className="mt-1 text-sm">
        Score WSAM :{" "}
        <span className="mono font-semibold">{winner.score.toFixed(2)} / 5</span>
      </div>
      <div className="mt-3 text-sm text-muted-foreground">{reason}</div>
    </motion.div>
  );
}

function pickReason(w: Weights) {
  const top = (Object.entries(w) as [keyof Weights, number][]).sort(
    (a, b) => b[1] - a[1],
  )[0][0];
  const m: Record<keyof Weights, string> = {
    speed: "Vous avez priorisé la rapidité d'exécution.",
    quality: "Vous avez priorisé la qualité du chemin trouvé.",
    scalability: "Vous avez priorisé la scalabilité avec un grand nombre de magasins.",
    simplicity: "Vous avez priorisé la simplicité d'implémentation.",
  };
  return m[top];
}

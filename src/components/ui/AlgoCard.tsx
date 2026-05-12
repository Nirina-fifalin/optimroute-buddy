import type { AlgoResult } from "@/types";
import { motion } from "framer-motion";

export function AlgoCard({ r, rank }: { r: AlgoResult; rank?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl bg-card p-5 border border-border"
      style={{ borderTop: `3px solid ${r.color}` }}
    >
      <div className="flex items-baseline justify-between">
        <h3 className="text-lg font-semibold">{r.name}</h3>
        <span
          className="mono text-sm px-2 py-0.5 rounded"
          style={{ background: `${r.color}22`, color: r.color }}
        >
          {r.complexity}
        </span>
      </div>
      <dl className="mt-4 space-y-2 text-sm">
        <Row label="Temps exec." value={`${r.timeMs.toFixed(2)} ms`} />
        <Row label="Distance" value={`${r.distance.toFixed(2)} km`} />
        <Row label="Étapes" value={`${r.path.length - 1} segments`} />
      </dl>
      <div className="mt-3 text-xs text-muted-foreground">{r.isOptimal}</div>
      <div className="mt-3 text-xs mono text-muted-foreground break-words">
        {r.path.map((p) => p.name).join(" → ")}
      </div>
      {rank !== undefined && (
        <div className="mt-3 text-xs mono">Rang : #{rank}</div>
      )}
    </motion.div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-border/50 pb-1">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mono">{value}</dd>
    </div>
  );
}

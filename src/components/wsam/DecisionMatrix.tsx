import type { AlgoResult, Weights } from "@/types";

const CRITS = ["Rapidité", "Qualité chemin", "Scalabilité", "Simplicité"];

export function DecisionMatrix({
  rows,
  weights,
  winnerKey,
}: {
  rows: { algo: AlgoResult; notes: number[]; score: number }[];
  weights: Weights;
  winnerKey?: string;
}) {
  const w = [weights.speed, weights.quality, weights.scalability, weights.simplicity];
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted/40">
          <tr>
            <th className="text-left p-3 font-medium">Critère</th>
            <th className="text-center p-3 font-medium">Poids</th>
            {rows.map((r) => (
              <th
                key={r.algo.key}
                className="text-center p-3 font-medium"
                style={{ color: r.algo.color }}
              >
                {r.algo.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CRITS.map((c, i) => (
            <tr key={c} className="border-t border-border">
              <td className="p-3">{c}</td>
              <td className="p-3 text-center mono">{w[i]}%</td>
              {rows.map((r) => (
                <td key={r.algo.key} className="p-3 text-center mono">
                  {r.notes[i]}/5
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-border bg-muted/30 font-semibold">
            <td className="p-3">Score WSAM</td>
            <td className="p-3 text-center mono">—</td>
            {rows.map((r) => (
              <td
                key={r.algo.key}
                className="p-3 text-center mono"
                style={{
                  color: winnerKey === r.algo.key ? r.algo.color : undefined,
                }}
              >
                {r.score.toFixed(2)} {winnerKey === r.algo.key && "★"}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

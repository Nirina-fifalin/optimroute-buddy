import type { Weights } from "@/types";

const labels: { key: keyof Weights; label: string }[] = [
  { key: "speed", label: "Rapidité d'exécution" },
  { key: "quality", label: "Qualité du chemin" },
  { key: "scalability", label: "Scalabilité" },
  { key: "simplicity", label: "Simplicité du code" },
];

export function WeightSliders({
  weights,
  onChange,
}: {
  weights: Weights;
  onChange: (w: Weights) => void;
}) {
  const total =
    weights.speed + weights.quality + weights.scalability + weights.simplicity;
  return (
    <div className="space-y-5">
      {labels.map(({ key, label }) => (
        <div key={key}>
          <div className="flex justify-between text-sm mb-1">
            <span>{label}</span>
            <span className="mono">{weights[key]}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={weights[key]}
            onChange={(e) =>
              onChange({ ...weights, [key]: Number(e.target.value) })
            }
            className="w-full accent-[var(--astar)]"
          />
        </div>
      ))}
      <div
        className={`text-sm mono flex justify-between p-2 rounded ${
          total === 100 ? "bg-[var(--astar)]/10 text-[var(--astar)]" : "bg-red-500/10 text-red-400"
        }`}
      >
        <span>Total</span>
        <span>{total}% {total === 100 ? "✓" : "⚠ doit valoir 100%"}</span>
      </div>
      <button
        onClick={() => onChange({ speed: 25, quality: 25, scalability: 25, simplicity: 25 })}
        className="text-xs underline text-muted-foreground hover:text-foreground"
      >
        Reset · poids égaux (25%)
      </button>
    </div>
  );
}

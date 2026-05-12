import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { Point, Weights } from "@/types";
import { MapCanvas } from "@/components/map/MapCanvas";
import { StepIndicator } from "@/components/ui/StepIndicator";
import { AlgoCard } from "@/components/ui/AlgoCard";
import { WeightSliders } from "@/components/wsam/WeightSliders";
import { DecisionMatrix } from "@/components/wsam/DecisionMatrix";
import { WsamChart } from "@/components/wsam/WsamChart";
import { WinnerBanner } from "@/components/ui/WinnerBanner";
import { useAlgorithms } from "@/hooks/useAlgorithms";
import { useWsam } from "@/hooks/useWsam";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "RouteOptim — Application" },
      { name: "description", content: "Comparez 3 algorithmes en direct sur la carte." },
    ],
  }),
  component: AppPage,
});

const defaultPoints: Point[] = [
  { id: "home", name: "Domicile", lat: -18.91, lng: 47.5362 },
  { id: "s1", name: "Supermarché", lat: -18.905, lng: 47.528 },
  { id: "s2", name: "Boulangerie", lat: -18.92, lng: 47.54 },
  { id: "s3", name: "Pharmacie", lat: -18.915, lng: 47.545 },
  { id: "s4", name: "Marché", lat: -18.9, lng: 47.55 },
  { id: "s5", name: "Épicerie", lat: -18.925, lng: 47.532 },
];

function AppPage() {
  const [points, setPoints] = useState<Point[]>([]);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedAlgo, setSelectedAlgo] = useState<"all" | "brute" | "nn" | "astar">("all");
  const [animationSpeed, setAnimationSpeed] = useState<number>(200);
  const [animationResetKey, setAnimationResetKey] = useState<number>(0);
  const [weights, setWeights] = useState<Weights>({
    speed: 40,
    quality: 30,
    scalability: 20,
    simplicity: 10,
  });
  const { results, isRunning, status, run, reset } = useAlgorithms();
  const selectedResults =
    selectedAlgo === "all" ? results : results?.filter((r) => r.key === selectedAlgo);
  const { rows, winner, total } = useWsam(results, weights);

  const addPoint = (lat: number, lng: number) => {
    if (points.length >= 9) return;
    const isHome = points.length === 0;
    setPoints([
      ...points,
      {
        id: crypto.randomUUID(),
        lat,
        lng,
        name: isHome ? "Domicile" : `Magasin ${points.length}`,
      },
    ]);
  };
  const removePoint = (id: string) => setPoints(points.filter((p) => p.id !== id));
  const loadDefault = () => setPoints(defaultPoints);
  const clearAll = () => {
    setPoints([]);
    reset();
    setSelectedAlgo("all");
    setStep(1);
  };
  const resetAnimation = () => {
    // This will be passed to MapCanvas to reset animation indices
  };

  const canRun = points.length >= 4; // domicile + min 3 magasins
  const sorted = rows.length ? [...rows].sort((a, b) => b.score - a.score) : [];

  return (
    <main className="min-h-screen flex flex-col">
      <header className="px-6 py-4 border-b border-border flex flex-wrap gap-4 items-center justify-between">
        <a href="/" className="font-mono">
          <span style={{ color: "var(--astar)" }}>{">"}</span> RouteOptim
        </a>
        <StepIndicator step={step} />
        <button
          onClick={clearAll}
          className="text-xs text-muted-foreground hover:text-foreground underline"
        >
          réinitialiser
        </button>
      </header>

      {step === 1 && (
        <section className="flex-1 grid lg:grid-cols-[1fr_320px] gap-4 p-4">
          <div className="h-[70vh] lg:h-auto min-h-[500px]">
            <MapCanvas points={points} onAdd={addPoint} onRemove={removePoint} />
          </div>
          <aside className="rounded-xl bg-card border border-border p-4 flex flex-col">
            <h2 className="text-lg font-semibold mb-2">Points placés</h2>
            <p className="text-xs text-muted-foreground mb-3">
              Cliquez sur la carte pour placer le 1er point (Domicile) puis vos
              magasins (min 3, max 8).
            </p>
            <div className="flex-1 overflow-y-auto space-y-1.5">
              {points.length === 0 && (
                <div className="text-sm text-muted-foreground italic">
                  Aucun point. Cliquez sur la carte ou utilisez l'exemple.
                </div>
              )}
              {points.map((p, i) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between text-sm bg-muted/30 px-3 py-1.5 rounded"
                >
                  <span>
                    <span className="mono text-muted-foreground mr-2">
                      {i === 0 ? "⌂" : i}
                    </span>
                    {p.name}
                  </span>
                  <button
                    onClick={() => removePoint(p.id)}
                    className="text-red-400 text-xs"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-3 text-xs mono text-muted-foreground">
              {Math.max(0, points.length - 1)} magasins (min. 3, max. 8)
            </div>
            <button
              onClick={loadDefault}
              className="mt-3 text-sm border border-border rounded px-3 py-2 hover:bg-muted"
            >
              Utiliser exemple prédéfini
            </button>
            <button
              disabled={!canRun}
              onClick={async () => {
                setStep(2);
                await run(points);
              }}
              className="mt-2 rounded px-3 py-2 font-medium disabled:opacity-40"
              style={{ background: "var(--astar)", color: "#0d0f14" }}
            >
              Lancer les algorithmes →
            </button>
          </aside>
        </section>
      )}

      {step === 2 && (
        <section className="flex-1 p-4 space-y-4">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="mono text-xs text-muted-foreground">Visualiser :</span>
            {([
              { key: "all", label: "Tous" },
              { key: "brute", label: "Force brute" },
              { key: "nn", label: "Plus proche voisin" },
              { key: "astar", label: "A*" },
            ] as const).map((algo) => (
              <button
                key={algo.key}
                onClick={() => setSelectedAlgo(algo.key)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  selectedAlgo === algo.key
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:bg-muted"
                }`}
              >
                {algo.label}
              </button>
            ))}
          </div>

          {selectedResults && selectedResults.length > 0 && (
            <div className="flex flex-wrap gap-4 items-center p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="mono text-xs text-muted-foreground">Vitesse animation:</span>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="50"
                  value={animationSpeed}
                  onChange={(e) => setAnimationSpeed(Number(e.target.value))}
                  className="w-20"
                />
                <span className="mono text-xs text-muted-foreground">{animationSpeed}ms</span>
              </div>
              <button
                onClick={() => setAnimationResetKey(prev => prev + 1)}
                className="rounded border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted transition"
              >
                Réinitialiser animation
              </button>
            </div>
          )}

          <div className="h-[55vh] min-h-[400px]">
            <MapCanvas points={points} onAdd={() => {}} results={selectedResults} animationSpeed={animationSpeed} animationResetKey={animationResetKey} />
          </div>

          <div className="flex flex-wrap gap-3 text-xs mono">
            {(selectedResults ?? results ?? []).map((r) => (
              <Legend key={r.key} color={r.color} label={r.name} />
            ))}
          </div>

          {isRunning && (
            <div className="text-center py-8 text-muted-foreground mono">
              {status || "exécution…"}
            </div>
          )}
          {results && (
            <>
              <div className="grid md:grid-cols-3 gap-4">
                {(selectedResults ?? []).map((r) => (
                  <AlgoCard key={r.key} r={r} />
                ))}
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => setStep(3)}
                  className="rounded px-5 py-2.5 font-medium"
                  style={{ background: "var(--astar)", color: "#0d0f14" }}
                >
                  Comparer avec WSAM →
                </button>
              </div>
            </>
          )}
        </section>
      )}

      {step === 3 && results && (
        <section className="flex-1 grid lg:grid-cols-[340px_1fr] gap-4 p-4">
          <div className="rounded-xl bg-card border border-border p-5">
            <h2 className="text-lg font-semibold mb-4">Paramètres WSAM</h2>
            <WeightSliders weights={weights} onChange={setWeights} />
            <button
              onClick={() => setStep(2)}
              className="mt-6 text-xs underline text-muted-foreground"
            >
              ← Retour aux résultats
            </button>
          </div>
          <div className="space-y-4">
            <DecisionMatrix
              rows={rows}
              weights={weights}
              winnerKey={total === 100 ? winner?.algo.key : undefined}
            />
            <WsamChart
              rows={sorted}
              winnerKey={total === 100 ? winner?.algo.key : undefined}
            />
            {winner && total === 100 && (
              <WinnerBanner winner={winner} weights={weights} />
            )}
          </div>
        </section>
      )}
    </main>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="inline-block w-4 h-1 rounded"
        style={{ background: color }}
      />
      <span style={{ color }}>{label}</span>
    </div>
  );
}

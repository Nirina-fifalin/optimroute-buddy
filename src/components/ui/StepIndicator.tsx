export function StepIndicator({ step }: { step: 1 | 2 | 3 }) {
  const steps = [
    { n: 1, label: "Placer les magasins" },
    { n: 2, label: "Exécuter les algorithmes" },
    { n: 3, label: "Comparer avec WSAM" },
  ];
  return (
    <div className="flex items-center gap-2 md:gap-4">
      {steps.map((s, i) => {
        const active = step === s.n;
        const done = step > s.n;
        return (
          <div key={s.n} className="flex items-center gap-2 md:gap-4">
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${
                active
                  ? "border-[var(--astar)] text-[var(--astar)]"
                  : done
                    ? "border-border text-muted-foreground"
                    : "border-border text-muted-foreground/60"
              }`}
            >
              <span className="mono text-sm">{done ? "✓" : s.n}</span>
              <span className="text-sm hidden md:inline">{s.label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className="w-6 md:w-10 h-px bg-border" />
            )}
          </div>
        );
      })}
    </div>
  );
}

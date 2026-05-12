import { useEffect, useState } from "react";
import type { AlgoResult, Point } from "@/types";

export function MapCanvas({
  points,
  onAdd,
  onRemove,
  results,
  animationSpeed,
  animationResetKey,
}: {
  points: Point[];
  onAdd: (lat: number, lng: number) => void;
  onRemove?: (id: string) => void;
  results?: AlgoResult[] | null;
  animationSpeed?: number;
  animationResetKey?: number;
}) {
  const [mounted, setMounted] = useState(false);
  const [Comp, setComp] = useState<React.ComponentType<any> | null>(null);

  useEffect(() => {
    setMounted(true);
    import("./MapInner").then((m) => setComp(() => m.MapInner));
  }, []);

  if (!mounted || !Comp) {
    return (
      <div className="h-full w-full rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground mono text-sm">
        chargement carte…
      </div>
    );
  }
  return <Comp points={points} onAdd={onAdd} onRemove={onRemove} results={results} animationSpeed={animationSpeed} animationResetKey={animationResetKey} />;
}

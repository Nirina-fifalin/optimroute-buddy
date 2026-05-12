import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import type { AlgoResult, Point } from "@/types";

const homeIcon = L.divIcon({
  className: "",
  html: `<div style="background:#3ecf8e;color:#0d0f14;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;border:2px solid #0d0f14;box-shadow:0 0 0 2px #3ecf8e">⌂</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const shopIcon = (n: number) =>
  L.divIcon({
    className: "",
    html: `<div style="background:#1a1d24;color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;border:2px solid #f5a623;font-family:'Space Mono',monospace;font-size:12px">${n}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });

const movingPointIcon = (color: string) =>
  L.divIcon({
    className: "moving-point",
    html: `<div style="background:${color};width:16px;height:16px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 8px ${color};animation:pulse 1s ease-in-out infinite"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

const dashByKey: Record<string, string | undefined> = {
  brute: "2 6",
  nn: "10 6",
  astar: undefined,
};

function ClickHandler({ onAdd }: { onAdd: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onAdd(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export function MapInner({
  points,
  onAdd,
  onRemove,
  results,
  animationSpeed = 200,
  animationResetKey,
}: {
  points: Point[];
  onAdd: (lat: number, lng: number) => void;
  onRemove?: (id: string) => void;
  results?: AlgoResult[] | null;
  animationSpeed?: number;
  animationResetKey?: number;
}) {
  const [animationIndices, setAnimationIndices] = useState<Record<string, number>>({});

  useEffect(() => {
    setAnimationIndices({});
  }, [animationResetKey]);

  useEffect(() => {
    if (!results) return;

    const interval = setInterval(() => {
      setAnimationIndices((prev) => {
        const newIndices: Record<string, number> = {};
        results.forEach((r) => {
          const positions =
            r.geometry && r.geometry.length > 1
              ? r.geometry
              : r.path.map((p) => [p.lat, p.lng] as [number, number]);
          const currentIndex = prev[r.key] ?? 0;
          newIndices[r.key] = (currentIndex + 1) % positions.length;
        });
        return newIndices;
      });
    }, animationSpeed);

    return () => clearInterval(interval);
  }, [results, animationSpeed, animationResetKey]);

  return (
    <MapContainer
      center={[-18.91, 47.5362]}
      zoom={14}
      style={{ height: "100%", width: "100%", borderRadius: 12 }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler onAdd={onAdd} />
      {points.map((p, i) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={i === 0 ? homeIcon : shopIcon(i)}
        >
          <Popup>
            <div className="font-semibold">{p.name}</div>
            {onRemove && i !== 0 && (
              <button
                onClick={() => onRemove(p.id)}
                className="mt-1 text-red-500 text-xs underline"
              >
                Supprimer
              </button>
            )}
          </Popup>
        </Marker>
      ))}
      {results?.map((r) => {
        const positions =
          r.geometry && r.geometry.length > 1
            ? r.geometry
            : r.path.map((p) => [p.lat, p.lng] as [number, number]);

        const currentIndex = animationIndices[r.key] ?? 0;
        const currentPosition = positions[currentIndex];

        return (
          <div key={r.key}>
            <Polyline
              positions={positions}
              pathOptions={{
                color: r.color,
                weight: r.key === "astar" ? 5 : 3,
                opacity: 0.9,
                dashArray: dashByKey[r.key],
              }}
            />
            {currentPosition && (
              <Marker
                position={currentPosition}
                icon={movingPointIcon(r.color)}
                interactive={false}
              />
            )}
          </div>
        );
      })}
    </MapContainer>
  );
}

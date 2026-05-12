import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import type { AlgoResult } from "@/types";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export function WsamChart({
  rows,
  winnerKey,
}: {
  rows: { algo: AlgoResult; score: number }[];
  winnerKey?: string;
}) {
  const data = {
    labels: rows.map((r) => r.algo.name),
    datasets: [
      {
        label: "Score WSAM",
        data: rows.map((r) => r.score),
        backgroundColor: rows.map((r) => r.algo.color),
        borderColor: rows.map((r) =>
          r.algo.key === winnerKey ? "#fff" : r.algo.color,
        ),
        borderWidth: rows.map((r) => (r.algo.key === winnerKey ? 2 : 0)),
      },
    ],
  };
  return (
    <div className="bg-card p-4 rounded-lg border border-border">
      <Bar
        data={data}
        options={{
          indexAxis: "y" as const,
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            x: {
              min: 0,
              max: 5,
              ticks: { color: "#aaa" },
              grid: { color: "rgba(255,255,255,0.05)" },
            },
            y: {
              ticks: { color: "#ddd" },
              grid: { display: false },
            },
          },
        }}
      />
    </div>
  );
}

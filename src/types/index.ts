export type Point = { id: string; lat: number; lng: number; name: string };

export type AlgoResult = {
  name: string;
  key: "brute" | "nn" | "astar";
  path: Point[];
  geometry?: [number, number][];
  distance: number;
  timeMs: number;
  complexity: string;
  isOptimal: string;
  color: string;
};

export type Weights = {
  speed: number;
  quality: number;
  scalability: number;
  simplicity: number;
};

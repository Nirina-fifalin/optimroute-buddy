import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RouteOptim — Complexité Algorithmique" },
      {
        name: "description",
        content:
          "Comparez 3 algorithmes de recherche de chemin optimal avec la méthode WSAM.",
      },
    ],
  }),
  component: Landing,
});

const algos = [
  {
    name: "Force brute",
    big: "O(n!)",
    desc: "Explore toutes les permutations possibles. Garantie d'optimalité, mais explose avec n.",
    color: "var(--brute)",
  },
  {
    name: "Plus proche voisin",
    big: "O(n²)",
    desc: "Glouton : choisit toujours le voisin non visité le plus proche. Rapide, approché.",
    color: "var(--nn)",
  },
  {
    name: "A*",
    big: "O(E log V)",
    desc: "Recherche guidée par une heuristique euclidienne. Bon compromis vitesse/qualité.",
    color: "var(--astar)",
  },
];

function Landing() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="px-8 py-6 flex justify-between items-center border-b border-border">
        <div className="font-mono text-lg">
          <span style={{ color: "var(--astar)" }}>{">"}</span> RouteOptim
        </div>
        <div className="text-xs text-muted-foreground mono">
          complexité · algorithmique · WSAM
        </div>
      </header>

      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          Route<span style={{ color: "var(--astar)" }}>Optim</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          Comparez 3 algorithmes de chemin optimal pour faire ses courses, puis
          départagez-les avec la méthode WSAM d'aide à la décision multicritère.
        </motion.p>

        <div className="mt-14 grid md:grid-cols-3 gap-6 max-w-5xl w-full">
          {algos.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 text-left"
              style={{ borderTop: `3px solid ${a.color}` }}
            >
              <div className="mono text-3xl font-bold" style={{ color: a.color }}>
                {a.big}
              </div>
              <div className="mt-3 text-xl font-semibold">{a.name}</div>
              <p className="mt-2 text-sm text-muted-foreground">{a.desc}</p>
            </motion.div>
          ))}
        </div>

        <Link
          to="/app"
          className="mt-14 inline-flex items-center gap-2 rounded-lg px-7 py-4 font-mono text-base"
          style={{ background: "var(--astar)", color: "#0d0f14" }}
        >
          Lancer l'application →
        </Link>
      </section>
    </main>
  );
}

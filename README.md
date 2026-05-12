# OptimRoute Buddy

OptimRoute Buddy est une application React/Tailwind conçue pour comparer en temps réel plusieurs algorithmes d’optimisation de trajets sur une carte interactive. Le projet met en avant la comparaison visuelle de routes, l’évaluation de la qualité des algorithmes et la simulation du déplacement sur chaque itinéraire.

## Fonctionnalités principales

- Carte interactive basée sur `react-leaflet` et `leaflet`
- Placement dynamique de points sur la carte par clic utilisateur
- Trois algorithmes de calcul de trajet intégrés :
  - `Force brute` (`brute force`)
  - `Plus proche voisin` (`Nearest Neighbor`)
  - `A*`
- Calcul des routes routières avec OSRM pour géométrie précise
- Visualisation sélective des résultats par algorithme
- Simulation du déplacement d’un point le long du trajet
- Contrôle de la vitesse de déplacement via un slider
- Réinitialisation de l’animation de déplacement
- Comparaison des résultats via une pondération WSAM (Weighted Sum Model)

## Architecture du projet

- `src/routes/app.tsx` : page principale de l’application, gestion des étapes et de l’interface utilisateur
- `src/components/map/MapCanvas.tsx` : wrapper de chargement dynamique de la carte
- `src/components/map/MapInner.tsx` : rendu de la carte, des points, des routes et du point animé
- `src/hooks/useAlgorithms.ts` : exécution des algorithmes et récupération des données OSRM
- `src/components/algorithms/BruteForce.ts` : implémentation brute-force du TSP
- `src/components/algorithms/NearestNeighbor.ts` : implémentation du plus proche voisin
- `src/components/algorithms/AStar.ts` : implémentation A*
- `src/components/ui` : composants UI personnalisés (cards, boutons, sliders, indicateurs, etc.)
- `src/components/wsam` : visualisation WSAM et contrôles de pondération
- `src/types/index.ts` : types partagés `Point`, `AlgoResult`, `Weights`

## Installation

```bash
npm install
```

## Exécution en développement

```bash
npm run dev
```

## Construction pour la production

```bash
npm run build
```

## Scripts disponibles

- `npm run dev` : démarre le serveur de développement Vite
- `npm run build` : construit l’application en production
- `npm run build:dev` : construit en mode développement
- `npm run preview` : prévisualise la version buildée
- `npm run lint` : lance ESLint sur le projet
- `npm run format` : formate le projet avec Prettier

## Utilisation

1. Ouvrez l’application dans votre navigateur via `npm run dev`
2. Dans l’onglet `app`, placez le premier point `Domicile` puis ajoutez vos magasins
3. Appuyez sur `Lancer les algorithmes` lorsque vous avez au moins 3 magasins
4. Sur l’écran de comparaison, basculez entre les algorithmes disponibles
5. Ajustez la vitesse du point animé avec le slider
6. Réinitialisez l’animation avec le bouton `Réinitialiser animation`

## Détails techniques

- Le calcul des distances utilise une matrice de distances routières renvoyée par OSRM
- Chaque résultat d’algorithme contient :
  - `name` : nom affiché de l’algorithme
  - `key` : identifiant interne (`brute`, `nn`, `astar`)
  - `path` : liste de points visités
  - `geometry` : trace routière calculée
  - `distance`, `timeMs`, `complexity`, `isOptimal`, `color`
- La carte affiche :
  - marqueurs de points d’intérêt
  - itinéraires colorés
  - un point de déplacement animé simulant la progression sur la route

## Notes

- Le projet utilise `TypeScript`, `React 19`, `Vite`, `Tailwind CSS`, `Radix UI`, `Framer Motion` et `React Leaflet`
- Le design est orienté vers une expérience utilisateur claire et moderne avec un focus sur l’analyse comparative
- Les algorithmes sont exécutés côté client à partir des points placés

## Contribution

Pour contribuer :

1. Forkez le projet
2. Créez une branche dédiée
3. Testez les modifications localement
4. Ouvrez une pull request avec une description claire des changements

---

OptimRoute Buddy est une base solide pour explorer les stratégies de routing, comparer les performances des algorithmes et visualiser les différences directement sur une carte interactive.

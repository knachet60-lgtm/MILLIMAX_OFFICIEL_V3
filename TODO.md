# TODO - Perfectionnement MILLIMAX (performance/stabilité)

## Étape 1 — Audit/Nettoyage (problème : HTML/CSS corrompus)
- [ ] Remplacer `index.html` par une version HTML propre (suppression des fragments collés)
- [ ] Nettoyer `styles.css` (suppression des fragments collés au début)

## Étape 2 — Nettoyage code front
- [ ] Assainir `script.js` (dédupliquer fonctions, retirer blocs collés, réduire handlers redondants)
- [ ] Désactiver/limiter effets “always-on” (mousemove/particles) selon `prefers-reduced-motion` et mobile

## Étape 3 — Vérification
- [ ] Démarrer serveur local et charger /app.html + pages marketing
- [ ] Tester intro, navbar, scroll, drag&drop (simulateMilli), MAX (simulateMax)
- [ ] Vérifier console (pas d’erreurs)


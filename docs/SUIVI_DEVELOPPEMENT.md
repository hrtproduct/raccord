# Suivi du développement
Branche `refonte-pedagogique`. **Rien n'est en ligne** : le site public reste en 0.6.0 tant que le propriétaire n'a pas dit oui.

| Lot | Contenu | État |
|---|---|---|
| 1 | erreur de sécurité, moteur de calcul, notes des 97 fiches | Testé |
| 2 | 22 fiches, 20 calculateurs, 14 pannes, 6 schémas, examens, niveaux, favoris, notes | Testé |
| 3 | « Pour aller plus loin » dans les 97 fiches, prérequis, gestes, oral, copie de la progression | Testé |
| 4 | règles 2026 (TVA, fluides), documents, nouvelles notes | Testé |
| 5 | relecture professionnelle | À faire valider par un professionnel |

## Prochaine tâche précise
1. Après accord : fusionner la branche dans `main` (cela met le site à jour), puis ouvrir le site en ligne et vérifier une ancienne progression.
2. Reprendre les sept fiches sous 70, dans l'ordre de `INVENTAIRE_DES_COURS.md`, en commençant par `pac-types` et `clim-types`.
3. Ajouter les fiches de composants manquantes, sur le modèle de `vase-expansion`.

Pour ajouter : étapes et questions dans `src/content/fr/complements.ts`, **toujours à la fin** ; puis `npm test` et `node scripts/inventaire.mjs`.

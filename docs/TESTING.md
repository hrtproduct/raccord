> Version 0.7.0 : voir `TESTS_ET_VALIDATIONS.md`. Cette page garde les résultats de la 0.2.1.

# Tests et audit (2026-12-30, version 0.2.1)
| Test | Résultat |
|---|---|
| Unitaires et contenus (`npm test`) | 127 réussis sur 127, dont les calculs enseignés |
| Parcours dans Chromium (`npm run e2e`) | 9 réussis sur 9, dont les 92 fiches du début à la fin |
| Vraie mise à jour (`node e2e/update.mjs`) | réussie : annonce, progression gardée, hors connexion |
| Site en ligne, téléphone simulé (Chromium) | accueil, recherche, reprise et hors connexion réussis |
| Accessibilité automatique axe (WCAG A et AA) | 0 défaut sur 15 écrans et la recherche, 5 tailles d'écran, clair ou sombre |
| Débordement de 320 à 1920 px, portrait et paysage | aucun |
| Téléphone lent simulé (`node e2e/perf.mjs`, médiane de 5) | LCP 1020 ms, interaction la plus longue 56 ms, CLS 0 |
| Failles connues (`npm audit`) | 0 |

**Non exécutés** : Safari, Firefox, vrais téléphones, lecteur d'écran, lecture à voix haute (pas de voix dans l'environnement), essai avec de vrais utilisateurs, mesures terrain.

## Défauts trouvés et corrigés
Hors connexion inopérant (en-tête `Vary`) ; étiquettes lues différemment de l'affichage ; menu ordinateur mal aligné ; « ? » seul à la ligne ; message d'aide jamais affiché.

## Ouverts
| Niveau | Problème | Solution |
|---|---|---|
| P1 avant le public | 92 fiches non relues par un professionnel | relecture, en commençant par gaz et électricité |
| P1 avant le public | Pas de mentions légales | à écrire avec le nom de l'éditeur |
| P2 | Safari, Firefox et vrais téléphones non testés | bêta |
| P2 | Progression perdue si le navigateur est effacé | export ou compte facultatif |
| P2 | Quelques points du programme non traités | voir PROGRESS |
| P3 | Fiches non référencées une par une | vraies adresses par fiche |

## Note provisoire : 81/100
Fonctions 17/20 (tout marche, contenu non relu), UX 12/15 (aucun essai utilisateur), sécurité 14/15, code 9/10, performance 9/10 (simulée), accessibilité 7/10 (pas de lecteur d'écran), responsive 4/5, multilingue 2/5 (prêt, une langue), tests 3/5 (un navigateur), documentation 4/5. **Bon pour une bêta privée, pas pour le grand public.**

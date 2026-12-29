# Tests et audit (2026-12-29, version 0.1.0)
| Test | Résultat |
|---|---|
| Unitaires et contenus (`npm test`) | 44 réussis sur 44 |
| Parcours dans Chromium (`npm run e2e`) | 8 réussis sur 8 |
| Accessibilité automatique axe (WCAG A et AA) | 0 défaut sur 13 écrans, 5 tailles d'écran, clair ou sombre |
| Débordement de 320 à 1920 px, portrait et paysage | aucun |
| Téléphone lent simulé (`node e2e/perf.mjs`, médiane de 5) | LCP 776 ms, interaction la plus longue 56 ms, CLS 0 |
| Failles connues (`npm audit`) | 0 |

**Non exécutés** : Safari, Firefox, vrais téléphones, lecteur d'écran, lecture à voix haute (pas de voix dans l'environnement), essai avec de vrais utilisateurs, mesures terrain.

## Défauts trouvés et corrigés
Hors connexion inopérant (en-tête `Vary`) ; étiquettes lues différemment de l'affichage ; menu ordinateur mal aligné ; « ? » seul à la ligne ; message d'aide jamais affiché.

## Ouverts
| Niveau | Problème | Solution |
|---|---|---|
| P1 avant le public | Contenus non relus par un professionnel | relecture, en commençant par gaz et électricité |
| P1 avant le public | Pas de mentions légales | à écrire avec le nom de l'éditeur |
| P2 | Safari, Firefox et vrais téléphones non testés | bêta |
| P2 | Progression perdue si le navigateur est effacé | export ou compte facultatif |
| P2 | Couverture du programme encore partielle | voir PROGRESS |
| P3 | Fiches non référencées une par une | vraies adresses par fiche |

## Note provisoire : 81/100
Fonctions 17/20 (tout marche, contenu non relu), UX 12/15 (aucun essai utilisateur), sécurité 14/15, code 9/10, performance 9/10 (simulée), accessibilité 7/10 (pas de lecteur d'écran), responsive 4/5, multilingue 2/5 (prêt, une langue), tests 3/5 (un navigateur), documentation 4/5. **Bon pour une bêta privée, pas pour le grand public.**

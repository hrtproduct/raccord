# Tests et validations (version 0.7.0, 2027-01-01)
| Test | Résultat |
|---|---|
| `npm test` : contenus, calculs, notation des pannes, sauvegarde | 346 réussis sur 346 |
| `node e2e/run.mjs` dans Chromium, dont les 119 fiches du début à la fin | 13 réussis sur 13 |
| `node e2e/update.mjs` : mise à jour, progression gardée, hors connexion | réussi |
| Accessibilité automatique (axe) et débordement, 320 à 1920 px, clair et sombre | 0 défaut |
| `npm audit` | 0 faille connue |
| Téléphone lent simulé, médiane de 5 | affichage 1,7 s (1,0 s avant), réaction 56 ms, aucun saut |

## Échecs rencontrés pendant le travail, puis corrigés
Boutons choisis invisibles dans les schémas ; bouton caché en très petit écran ; journal de dépannage qui couvrait des boutons ; deux tests qui comptaient un nombre d'étapes devenu faux.

## Jamais testé
Vrais téléphones, iPhone et Safari, Firefox, lecteur d'écran, lecture à voix haute, apprentis réels, site en ligne en version 0.7.0.

## Validations humaines nécessaires
| Qui | Quoi |
|---|---|
| Plombier-chauffagiste confirmé | toutes les fiches, les 14 pannes, les gestes |
| Professionnel du gaz | chaudières, réseau gaz, combustion |
| Électricien habilité | électricité, salle de bains |
| Frigoriste attesté | froid, PAC, fluides |
| Formateur de CFA | progression, difficulté, matrice |
| Cinq apprentis | compréhension, ennui, envie de revenir |

## Sept profils imaginés (simulations, pas de vraies personnes)
| Profil | Ce que Claude a vérifié | Conclusion |
|---|---|---|
| Débutant de 16 ans qui lit peu | étapes courtes, dessin, écoute, test de départ | bon départ ; 119 fiches peuvent impressionner |
| Apprenti en CAP | fiche, questions, examen blanc | utile en révision ; l'examen n'est pas officiel |
| Adulte en reconversion | prérequis, calculs expliqués | bon ; manque l'administratif |
| Élève dyslexique | police, taille, peu de texte, écoute | bon en théorie ; voix jamais testée |
| Technicien confirmé | simulateur, calculateurs | trouvera certaines fiches trop simples |
| Personne au clavier ou à faible vue | clavier, contraste, texte très grand | réussi aux tests automatiques ; lecteur d'écran non testé |
| Apprenti sans réseau au sous-sol | coupure d'internet | réussi après une première ouverture |

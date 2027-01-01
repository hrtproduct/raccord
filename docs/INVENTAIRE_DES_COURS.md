# Inventaire des cours
Écrit par `node scripts/inventaire.mjs`. Ne pas modifier à la main.

**Ces notes sont une auto-évaluation de Claude.** Aucun professionnel n’a relu les fiches. La note après refonte suit des règles fixes, écrites dans le script : une erreur corrigée, un approfondissement, un calcul, un schéma à manipuler ou un geste relié rapportent des points. Plafonds tant que personne n’a relu ni testé : exactitude 22 sur 25, pertinence 18 sur 20, pédagogie 13 sur 15, pratique 8 sur 10, dessins 9, exercices 9. Le maximum possible aujourd’hui est donc 89 : aucune fiche ne peut être « Très bon ».

| | Avant | Après |
|---|---|---|
| Fiches | 97 | 119 |
| Moyenne des 97 fiches d’origine | 73,2 | 77,4 |
| Moyenne des 22 fiches créées | | 77,0 |
| Moyenne générale | 73,2 | 77,3 |
| La plus basse | 63 | 65 |
| La plus haute | 87 | 86 |

- À améliorer : 8 avant, 40 après
- Réécriture importante : 86 avant, 79 après
- Insuffisant : 3 avant, 0 après

Ordre des sept notes : exactitude, pertinence, pédagogie, pratique, dessins, exercices, sécurité.

## Plomberie (moyenne 79,1)
| Fiche | Avant | Après | Détail après | Étapes / questions | Défaut trouvé | Ajouté | Reste à faire |
|---|---|---|---|---|---|---|---|
| Lire les tailles de tubes et de raccords `tubes-raccords` | 74 | 79 | 21 16 13 5 7 9 8 | 7 / 8 | Filetage appris par cœur, sans méthode de mesure | Mesurer un filetage inconnu | Au départ il manquait : Mesurer un filetage inconnu, tubes acier et inox, PN. Contrôler avec un professionnel |
| Assembler deux tubes de cuivre `cuivre-assembler` | 78 | 83 | 21 18 13 7 8 8 8 | 8 / 8 | Brasure forte citée en une ligne | Soudure tendre ou brasure forte ; Reconnaître une mauvaise soudure | Au départ il manquait : Brasure forte, métaux d’apport, défauts d’une brasure ratée. Contrôler avec un professionnel |
| Poser du PER et du multicouche `per-multicouche` | 74 | 79 | 21 18 13 6 7 7 7 | 8 / 7 | Rien sur la profondeur d’emboîture ni les profils de mâchoire | La bonne mâchoire ; Voir que le tube est au fond | Au départ il manquait : Profils de sertissage, température maximale, lumière du jour. Contrôler avec un professionnel |
| Cintrer un tube de cuivre `cintrer` | 74 | 78 | 21 16 12 7 8 7 7 | 6 / 5 | Rayon donné sans dire où on le mesure | Où se mesure le rayon ? | Au départ il manquait : Longueur développée, lien avec le calcul. Contrôler avec un professionnel |
| Les formes : coude à 90°, baïonnette, chapeau de gendarme `cintrage-formes` | 79 | 82 | 21 17 13 6 9 9 7 | 7 / 7 | Juste mais descriptif | Choisir la forme | Au départ il manquait : Choisir la forme selon le chantier. Contrôler avec un professionnel |
| Ressort, pince, arbalète : les outils pour cintrer `cintrage-outils` | 76 | 80 | 20 17 13 7 8 8 7 | 7 / 5 | Retour élastique non chiffré | Le retour élastique | Au départ il manquait : Réglage et contrôle de l’outil. Contrôler avec un professionnel |
| Réussir un coude à 90° `cintrer-90` | 84 | 86 | 22 18 13 8 9 9 7 | 8 / 7 | Bonne fiche, aucune donnée variable | Contrôler avant de couper | Au départ il manquait : Exercices à valeurs tirées au hasard. Contrôler avec un professionnel |
| Faire une baïonnette `cintrer-baionnette` | 84 | 86 | 22 18 13 8 9 9 7 | 8 / 7 | Angles 22,5° et 60° absents | Pourquoi 1,41 ? | Au départ il manquait : Trigonométrie derrière 1,41 et 2. Contrôler avec un professionnel |
| Faire un chapeau de gendarme `chapeau-gendarme` | 82 | 85 | 21 18 13 8 9 9 7 | 8 / 6 | Écart entre coudes laissé au dessin | Contrôler le dessin par le calcul | Au départ il manquait : Calcul de l’écart pour contrôler le dessin. Contrôler avec un professionnel |
| Filasse, téflon, joints : l’étanchéité `etancheite` | 76 | 80 | 21 18 13 7 7 7 7 | 7 / 5 | Pas de limites des produits | Chaque produit a ses limites ; Filet ou joint plat ? | Au départ il manquait : Choix selon fluide, température et pression. Contrôler avec un professionnel |
| Du compteur au robinet `arrivee-eau` | 74 | 78 | 21 17 13 4 7 8 8 | 8 / 6 | Réducteur survolé | Pression fermée, pression ouverte ; Régler un réducteur | Au départ il manquait : Pression statique et dynamique, réglage du réducteur. Contrôler avec un professionnel |
| Fixer et isoler les tuyaux `calorifuge` | 71 | 74 | 21 17 12 4 6 7 7 | 8 / 5 | Couple cuivre et acier donné sans mécanisme | Pourquoi cuivre puis acier, c’est risqué ; L’épaisseur compte | Au départ il manquait : Corrosion, classes d’isolation. Contrôler avec un professionnel |
| Protéger l’eau potable `protection-eau` | 74 | 78 | 20 18 13 4 6 8 9 | 8 / 6 | Disconnecteur en deux phrases | Les trois chambres du disconnecteur ; Il coule un peu : que penser ? | Au départ il manquait : Trois chambres du disconnecteur, essai, niveaux de risque. Contrôler avec un professionnel |
| Eau de pluie, forage et autres réseaux `autres-reseaux` | 66 | 69 | 19 15 12 3 6 6 8 | 8 / 5 | Survol de quatre sujets | Ne jamais relier ; Repérer | Au départ il manquait : Une fiche par sujet, à terme. Contrôler avec un professionnel |
| Le coup de bélier `coup-belier` | créée | 74 | 20 16 12 5 7 7 7 | 5 / 5 | Sujet absent | Fiche entière | Calcul de la surpression absent |
| Évacuer l’eau : PVC, pente et siphon `evacuations` | 77 | 83 | 21 18 13 7 8 9 7 | 7 / 7 | Diamètres sans unités de débit | Trop de pente aussi, c’est un défaut ; Le siphon aspiré | Au départ il manquait : Dimensionnement, pente maximale, dépression des siphons. Contrôler avec un professionnel |
| Où part l’eau sale ? `assainissement` | 66 | 69 | 20 15 12 3 6 6 7 | 7 / 5 | Survol | Lire un regard ; Le clapet contre les refoulements | Au départ il manquait : Regard, clapet anti-reflux, lecture du réseau. Contrôler avec un professionnel |
| Quand l’eau doit remonter : le relevage `relevage` | 71 | 78 | 21 16 12 5 7 9 8 | 8 / 6 | Pas de hauteur de refoulement | Calculer la hauteur à vaincre ; L’air de la cuve | Au départ il manquait : Calcul de hauteur, choix de pompe. Contrôler avec un professionnel |
| Poser un lavabo `lavabo-pose` | 81 | 83 | 21 17 13 8 8 9 7 | 7 / 6 | Correct | Le contrôle final | Au départ il manquait : Hauteurs usuelles, contrôle final chiffré. Contrôler avec un professionnel |
| Poser un receveur de douche `receveur-pose` | 78 | 82 | 20 18 13 7 8 8 8 | 7 / 7 | Étanchéité citée sans méthode | L’étanchéité sous le carrelage ; L’essai | Au départ il manquait : Receveur à carreler, bandes et angles. Contrôler avec un professionnel |
| Poser un WC au sol `wc-poser` | 77 | 80 | 21 17 13 8 7 7 7 | 7 / 5 | Correct | Fuite au pied du WC | Au départ il manquait : Pipe, décalage, fuite au joint. Contrôler avec un professionnel |
| Poser un WC suspendu `wc-suspendu` | 77 | 80 | 21 18 13 7 8 6 7 | 8 / 5 | Correct | Le poids passe par le cadre ; Régler la chasse | Au départ il manquait : Réglage du bâti et de la chasse. Contrôler avec un professionnel |
| Poser une baignoire `baignoire` | 75 | 80 | 21 16 13 8 7 8 7 | 7 / 6 | Correct | Le joint se fait baignoire pleine | Au départ il manquait : Baignoire balnéo, liaison électrique. Contrôler avec un professionnel |
| Évier, lave-vaisselle et lave-linge `cuisine` | 72 | 74 | 21 16 12 6 6 6 7 | 6 / 5 | Correct | Le lave-vaisselle qui reprend l’eau sale | Au départ il manquait : Hauteurs et débits. Contrôler avec un professionnel |
| Mélangeur, mitigeur, thermostatique `robinetterie` | 75 | 78 | 21 18 13 6 7 6 7 | 8 / 5 | Cartouche sans fonctionnement interne | Dans une cartouche ; Le mitigeur thermostatique | Au départ il manquait : Coupe d’une cartouche, clapets du thermostatique. Contrôler avec un professionnel |
| Une salle de bains pour tous (PMR) `pmr` | 69 | 71 | 20 15 12 4 6 6 8 | 6 / 5 | Cotes vues par extrait seulement | Mesurer l’espace, pas l’appareil | Au départ il manquait : Lecture du texte réglementaire. Contrôler avec un professionnel |
| Fabriquer l’eau chaude : instantané ou ballon `ecs-types` | 71 | 77 | 20 17 12 5 7 8 8 | 8 / 6 | Volume par règle du pouce | Combien d’eau à 40 °C ? ; Petit ballon ou gros ballon ? | Au départ il manquait : Calcul V40, puissance, bouclage. Contrôler avec un professionnel |
| Température, brûlure et légionelles `legionelles` | 75 | 80 | 21 18 13 4 6 9 9 | 8 / 6 | Correct | Où sont les endroits à risque ? ; Brûlure contre bactéries | Au départ il manquait : Montée en température, points d’usage à risque. Contrôler avec un professionnel |
| Installer un chauffe-eau électrique `chauffe-eau-pose` | 81 | 86 | 21 18 13 8 8 9 9 | 7 / 7 | Correct | Calculer le temps de chauffe | Au départ il manquait : Calcul du temps de chauffe. Contrôler avec un professionnel |
| Le groupe de sécurité `groupe-securite` | 78 | 83 | 21 18 13 6 7 9 9 | 7 / 6 | Correct | Combien d’eau sort à chaque chauffe ? ; Il coule même sans chauffe | Au départ il manquait : Volume d’eau rejeté, vase sanitaire. Contrôler avec un professionnel |
| Le bouclage de l’eau chaude `bouclage-ecs` | créée | 75 | 20 16 12 5 7 7 8 | 6 / 5 | Sujet absent | Fiche entière | Dimensionnement absent |
| Le calcaire et l’adoucisseur `adoucisseur` | 72 | 78 | 20 17 13 5 7 9 7 | 8 / 6 | Régénération en une phrase | La régénération, étape par étape ; Régler le mélange | Au départ il manquait : Cycle complet, réglage, essai de dureté. Contrôler avec un professionnel |
| Pompes et surpresseurs `pompage` | 70 | 76 | 20 16 12 5 7 9 7 | 7 / 6 | Pas de hauteur manométrique | Calculer la hauteur totale ; On n’aspire pas à l’infini | Au départ il manquait : Calcul de HMT, NPSH simplifié. Contrôler avec un professionnel |
| Déboucher une évacuation `deboucher` | 74 | 77 | 20 17 13 6 6 7 8 | 8 / 5 | Correct | Trouver l’endroit avant d’agir ; S’il revient, il y a une cause | Au départ il manquait : Caméra, causes de récidive. Contrôler avec un professionnel |
| Trouver et réparer une fuite `fuites` | 70 | 83 | 21 18 13 7 6 9 9 | 9 / 7 | ERREUR DE SÉCURITÉ : fait fermer l’eau avant le courant même si l’eau touche des prises | Trouver une fuite cachée ; Arrivée, évacuation ou chauffage ? | Au départ il manquait : Ordre à corriger, méthodes de recherche. Contrôler avec un professionnel |
| Plus d’eau chaude : que faire ? `panne-chauffe-eau` | 79 | 84 | 21 18 13 7 7 9 9 | 8 / 6 | Ordre de contrôle sans mesure attendue | La valeur à trouver ; Défaut de terre | Au départ il manquait : Valeurs d’ohmmètre, arbre de décision. Contrôler avec un professionnel |
| Mettre une installation en service `mise-en-eau` | 73 | 78 | 20 18 12 7 6 8 7 | 8 / 6 | Pression d’essai non chiffrée | L’essai dure ; Chasser l’air avant | Au départ il manquait : Procès-verbal, durée, effet de la température. Contrôler avec un professionnel |

## Chauffage (moyenne 77,4)
| Fiche | Avant | Après | Détail après | Étapes / questions | Défaut trouvé | Ajouté | Reste à faire |
|---|---|---|---|---|---|---|---|
| Le circuit de chauffage, pièce par pièce `circuit-chauffage` | 73 | 82 | 20 18 13 5 9 9 8 | 8 / 6 | Vase en une phrase : exactement le défaut signalé | Quelle pression à froid ? ; Le vase, en détail | Au départ il manquait : Fiche complète sur le vase, pression, hauteur. Contrôler avec un professionnel |
| Monotube, bitube, pieuvre `reseaux-chauffage` | 72 | 75 | 21 17 13 4 7 6 7 | 7 / 5 | Correct | La boucle de Tichelmann ; Monotube | Au départ il manquait : Tichelmann, série et parallèle. Contrôler avec un professionnel |
| Le vase d’expansion en entier `vase-expansion` | créée | 85 | 22 18 13 6 9 9 8 | 11 / 8 | Sujet absent | Fiche entière | Pas de photo réelle ; vase sanitaire peu traité |
| Choisir et régler un circulateur `hmt-circulateur` | créée | 81 | 22 17 13 5 9 8 7 | 8 / 6 | Sujet absent | Fiche entière | Courbes de principe, pas celles d’un fabricant |
| Combien de chaleur perd une maison ? `deperditions` | créée | 77 | 21 16 13 6 7 8 6 | 7 / 5 | Sujet absent | Fiche entière | Méthode rapide, pas l’étude par pièce |
| Remplacer un radiateur à eau `radiateur-remplacer` | 87 | 85 | 21 18 13 8 8 9 8 | 10 / 8 | Meilleure fiche | Comparer les puissances | Au départ il manquait : Puissance à ΔT réel. Contrôler avec un professionnel |
| Radiateurs, sèche-serviettes, planchers : les émetteurs `emetteurs` | 69 | 74 | 20 16 12 5 6 8 7 | 7 / 6 | Pas de ΔT 50 | La puissance à ΔT 50 | Au départ il manquait : Puissance selon la température d’eau. Contrôler avec un professionnel |
| Poser un radiateur neuf au bon endroit `radiateur-implanter` | 73 | 75 | 20 16 13 6 7 6 7 | 7 / 5 | Correct | Choisir la puissance | Au départ il manquait : Puissance selon ΔT. Contrôler avec un professionnel |
| Le plancher chauffant à eau `plancher-chauffant` | 76 | 82 | 21 17 13 7 8 9 7 | 8 / 7 | Pas de pas de pose | Le pas de pose ; Couper en boucles | Au départ il manquait : Débit par boucle, longueur maximale, pas. Contrôler avec un professionnel |
| Le robinet thermostatique `thermostatique` | 74 | 77 | 21 18 13 5 7 6 7 | 7 / 5 | Correct | Quand tout se ferme ; Tête et thermostat : pas dans la même pièce | Au départ il manquait : Autorité, soupape différentielle. Contrôler avec un professionnel |
| Équilibrer les radiateurs `equilibrage` | 75 | 82 | 20 18 13 8 7 9 7 | 8 / 6 | Méthode qualitative | Calculer le débit de chaque radiateur ; Mesurer sans débitmètre | Au départ il manquait : Débit cible par radiateur, pertes de charge. Contrôler avec un professionnel |
| Thermostat, sonde et loi d’eau `regulation` | 72 | 78 | 20 18 13 5 7 8 7 | 8 / 6 | Loi d’eau sans calcul | Lire une loi d’eau ; Pente ou parallèle ? | Au départ il manquait : Interpoler la courbe, influence ambiante. Contrôler avec un professionnel |
| La vanne trois voies mélangeuse `melange-trois-voies` | créée | 79 | 21 17 13 5 9 7 7 | 6 / 5 | Sujet absent | Fiche entière | Autorité de vanne absente |
| Chaudière murale 1 : préparer et accrocher `chaudiere-1` | 79 | 82 | 21 17 13 6 8 8 9 | 7 / 6 | Correct | Lire la plaque | Au départ il manquait : Types de conduits. Contrôler avec un professionnel |
| Chaudière murale 2 : raccorder `chaudiere-2` | 80 | 83 | 21 17 13 6 8 9 9 | 8 / 7 | Correct | L’eau des condensats | Au départ il manquait : Section gaz réservée au qualifié. Contrôler avec un professionnel |
| Chaudière murale 3 : mettre en service `chaudiere-3` | 78 | 81 | 21 17 13 6 7 8 9 | 7 / 6 | Correct | Ce que dit l’analyse des fumées | Au départ il manquait : Contrôle de combustion expliqué. Contrôler avec un professionnel |
| Découvrir une chaufferie `chaufferie` | 63 | 71 | 19 15 11 3 8 7 8 | 7 / 6 | Très court pour un sujet majeur | Pourquoi plusieurs chaudières ? ; Séparer les débits ; Entrer en sécurité | Au départ il manquait : Découplage, cascade, retour. Contrôler avec un professionnel |
| La bouteille de découplage `bouteille-decouplage` | créée | 79 | 21 17 13 5 9 7 7 | 7 / 5 | Sujet absent | Fiche entière | Dimensionnement absent |
| Gaz, fioul, bois, électricité : choisir l’énergie `generateurs` | 66 | 71 | 20 15 12 3 6 8 7 | 7 / 6 | Survol | Plus de 100 % de rendement ? | Au départ il manquait : Rendement PCI et PCS. Contrôler avec un professionnel |
| Brûleurs, flamme et fumées `combustion` | 69 | 73 | 20 16 12 3 6 7 9 | 8 / 6 | Excès d’air absent | L’air en plus ; Le point de rosée des fumées | Au départ il manquait : Excès d’air, CO₂, point de rosée des fumées. Contrôler avec un professionnel |
| Le gaz dans la maison `reseau-gaz` | 68 | 74 | 20 16 12 3 6 8 9 | 8 / 6 | Correct mais court | Combien de gaz ? ; L’essai d’étanchéité | Au départ il manquait : Essai d’étanchéité, VASO, sections. Contrôler avec un professionnel |
| Poêles et chaudières à bois `poele-granules` | 66 | 69 | 19 15 12 3 6 6 8 | 8 / 5 | Distances renvoyées à la plaque, c’est juste | Le tirage ; L’air du poêle et la hotte | Au départ il manquait : Tirage, modérateur. Contrôler avec un professionnel |
| Le solaire thermique `solaire` | 67 | 71 | 19 15 12 3 7 7 8 | 8 / 6 | Survol | La stagnation ; L’antigel vieillit | Au départ il manquait : Stagnation, débit, pression. Contrôler avec un professionnel |
| L’entretien annuel d’une chaudière `entretien-chaudiere` | 74 | 76 | 21 17 12 5 6 6 9 | 7 / 5 | Correct | Comparer d’une année à l’autre | Au départ il manquait : Relevé de mesures à interpréter. Contrôler avec un professionnel |
| Le chauffage ne marche plus : la méthode `panne-chauffage` | 75 | 77 | 20 18 13 4 6 7 9 | 8 / 5 | Liste de causes, pas de raisonnement | Entraîne-toi sur de vrais cas ; Séparer production et distribution | Au départ il manquait : Mises en situation. Contrôler avec un professionnel |
| Boues et désembouage `desembouage` | 69 | 73 | 20 17 12 5 6 6 7 | 7 / 5 | Cause réduite à l’oxygène | Chercher d’où vient l’oxygène ; Analyser l’eau | Au départ il manquait : pH, arrivées d’oxygène, analyse d’eau. Contrôler avec un professionnel |

## Électricité (moyenne 79,4)
| Fiche | Avant | Après | Détail après | Étapes / questions | Défaut trouvé | Ajouté | Reste à faire |
|---|---|---|---|---|---|---|---|
| Travailler hors tension : la consignation `elec-couper` | 81 | 84 | 22 18 13 6 7 8 10 | 6 / 6 | Correct | Ce qui reste dangereux après | Au départ il manquait : Énergies résiduelles (condensateur). Contrôler avec un professionnel |
| La terre et la liaison équipotentielle `terre` | 73 | 79 | 21 17 13 4 7 8 9 | 7 / 6 | Correct | Terre et différentiel travaillent ensemble ; La valeur de la terre | Au départ il manquait : Valeur de la terre, schéma TT. Contrôler avec un professionnel |
| Fils, sections et disjoncteurs `elec-circuits` | 78 | 83 | 21 18 13 5 8 9 9 | 7 / 7 | Correct | La longueur compte aussi ; Le disjoncteur protège le fil | Au départ il manquait : Courbes de disjoncteur, chute de tension. Contrôler avec un professionnel |
| Volt, ampère, watt `elec-grandeurs` | 72 | 81 | 21 17 13 5 8 9 8 | 8 / 5 | Dit que l’intensité choisit le disjoncteur : ambigu, il protège le fil | Série et parallèle ; L’énergie | Au départ il manquait : Série, parallèle, puissance active. Contrôler avec un professionnel |
| Série ou parallèle ? `serie-parallele` | créée | 80 | 22 16 13 5 9 7 8 | 5 / 5 | Sujet absent | Fiche entière | Relecture |
| Triphasé, moteurs et condensateurs `triphase-moteurs` | créée | 76 | 21 15 12 5 7 7 9 | 7 / 5 | Sujet absent | Fiche entière | Démarrages de moteur survolés |
| Les volumes de la salle de bains `elec-sdb` | 73 | 78 | 20 17 13 3 8 8 9 | 6 / 6 | Édition de la norme non précisée, or elle a changé | La norme a changé | Au départ il manquait : Vérifier l’édition en vigueur. Contrôler avec un professionnel |
| Le contacteur heures creuses `contacteur` | 76 | 79 | 21 17 13 5 7 7 9 | 6 / 5 | Correct | Le tester sans se tromper | Au départ il manquait : Lecture du schéma. Contrôler avec un professionnel |
| Raccorder chaudière, thermostat et pompe `raccorder-chaudiere` | 72 | 74 | 20 16 12 5 6 6 9 | 6 / 5 | Correct | Contact sec ou bus ? | Au départ il manquait : Bus, contact sec, relais. Contrôler avec un professionnel |
| Relais, contacteurs et lecture de schéma `relais-schema` | créée | 74 | 20 16 12 6 6 6 8 | 6 / 5 | Sujet absent | Fiche entière | Un vrai schéma à lire manque |
| Se servir d’un multimètre `multimetre` | 76 | 83 | 21 18 13 7 6 9 9 | 8 / 6 | Pas de valeurs attendues | Savoir quoi attendre ; Le choix de la position | Au départ il manquait : Calcul R = U² ÷ P et comparaison. Contrôler avec un professionnel |
| Ça disjoncte : trouver le coupable `panne-elec` | 76 | 82 | 21 18 13 6 6 9 9 | 8 / 6 | Correct | Disjoncteur ou différentiel ? ; Diviser par deux | Au départ il manquait : Mesure d’isolement. Contrôler avec un professionnel |

## Pompe à chaleur (moyenne 73,5)
| Fiche | Avant | Après | Détail après | Étapes / questions | Défaut trouvé | Ajouté | Reste à faire |
|---|---|---|---|---|---|---|---|
| Comment une pompe à chaleur prend la chaleur dehors `pac-cycle` | 73 | 77 | 20 16 13 3 9 9 7 | 8 / 7 | Pas de pressions ni de températures | Les pressions du cycle ; Pourquoi l’eau tiède économise | Au départ il manquait : Relation pression et température. Contrôler avec un professionnel |
| Les familles de pompes à chaleur `pac-types` | 66 | 68 | 20 15 12 2 6 6 7 | 7 / 5 | Survol | Choisir avec des critères | Au départ il manquait : Critères de choix. Contrôler avec un professionnel |
| Poser une pompe à chaleur air/eau `pac-pose` | 73 | 80 | 20 17 12 8 6 9 8 | 8 / 7 | Correct | Le bruit ; Le débit d’eau | Au départ il manquait : Dégagements, acoustique, hydraulique. Contrôler avec un professionnel |
| Le chauffe-eau thermodynamique `cet` | 68 | 72 | 20 15 12 5 6 7 7 | 7 / 5 | Correct | Lire une étiquette | Au départ il manquait : Volume soutiré, COP et conditions. Contrôler avec un professionnel |
| Bien choisir et régler une PAC `pac-dimension` | 67 | 73 | 19 17 12 4 6 8 7 | 8 / 6 | Aucun calcul de déperditions | Calculer le besoin ; Lire la puissance au froid | Au départ il manquait : G·V·ΔT, bivalence, tampon. Contrôler avec un professionnel |
| Dégivrage, entretien et pannes de PAC `pac-entretien` | 69 | 71 | 20 16 12 4 6 6 7 | 7 / 5 | Correct | Lire les mesures | Au départ il manquait : Mesures à interpréter. Contrôler avec un professionnel |

## Climatisation (moyenne 77,4)
| Fiche | Avant | Après | Détail après | Étapes / questions | Défaut trouvé | Ajouté | Reste à faire |
|---|---|---|---|---|---|---|---|
| Mural, console, cassette, gainable `clim-types` | 65 | 67 | 20 14 12 2 7 6 6 | 7 / 5 | Descriptif | Estimer une puissance de froid | Au départ il manquait : Choix, puissance, bruit. Contrôler avec un professionnel |
| Les fluides frigorigènes et la loi `fluides` | 66 | 75 | 21 16 12 3 6 8 9 | 10 / 7 | Règles européennes 2024 non citées | Calculer l’effet sur le climat ; Les classes de sécurité ; Les règles bougent ; Trois dates à connaître | Au départ il manquait : Classes A1, A2L, A3 ; règlement 2024/573. Contrôler avec un professionnel |
| Pression et température : le même langage `pression-temperature` | créée | 79 | 22 16 13 5 8 8 7 | 7 / 5 | Sujet absent | Fiche entière | Relecture |
| Le climatiseur split, du mur au premier froid `clim-split` | 77 | 84 | 20 18 13 8 8 9 8 | 8 / 7 | Correct | Le tirage au vide ; Liaison plus longue que prévu | Au départ il manquait : Contrôle de surchauffe, charge. Contrôler avec un professionnel |
| Les liaisons frigorifiques et le dudgeon `dudgeon` | 75 | 81 | 20 17 13 8 8 6 9 | 7 / 5 | Azote sans mention du détendeur : risque de surpression | L’azote, sans se blesser | Au départ il manquait : Mano-détendeur, pression de la plaque. Contrôler avec un professionnel |
| Entretenir et dépanner une clim `clim-panne` | 69 | 73 | 20 16 12 4 8 6 7 | 7 / 5 | Liste de causes | Mesurer avant de conclure | Au départ il manquait : Mesures, surchauffe. Contrôler avec un professionnel |
| Surchauffe et sous-refroidissement `surchauffe` | créée | 83 | 22 17 13 6 9 8 8 | 7 / 6 | Sujet absent | Fiche entière | Valeurs cibles à prendre dans la notice |

## Ventilation (moyenne 74,3)
| Fiche | Avant | Après | Détail après | Étapes / questions | Défaut trouvé | Ajouté | Reste à faire |
|---|---|---|---|---|---|---|---|
| Pourquoi une maison doit respirer `air-interieur` | 70 | 72 | 20 15 13 3 7 6 8 | 6 / 5 | Correct | Le point de rosée | Au départ il manquait : Point de rosée. Contrôler avec un professionnel |
| Humidité et point de rosée `point-rosee` | créée | 77 | 22 15 13 5 7 8 7 | 6 / 5 | Sujet absent | Fiche entière | Relecture |
| La VMC simple flux `vmc-simple` | 72 | 76 | 20 17 13 5 7 7 7 | 8 / 5 | Correct | Mesurer un débit ; L’air doit entrer quelque part | Au départ il manquait : Mesure de débit. Contrôler avec un professionnel |
| La VMC double flux `vmc-double` | 68 | 73 | 20 16 12 4 7 7 7 | 7 / 5 | Correct | Le calcul de l’échangeur ; Équilibrer les deux flux | Au départ il manquait : Équilibrage des deux flux. Contrôler avec un professionnel |
| Poser une VMC simple flux `vmc-pose` | 72 | 76 | 20 16 12 7 7 7 7 | 7 / 5 | Correct | La vitesse de l’air | Au départ il manquait : Vitesse d’air, pertes de charge. Contrôler avec un professionnel |
| La centrale de traitement d’air `cta` | créée | 71 | 20 15 12 4 7 6 7 | 6 / 5 | Sujet absent | Fiche entière | Survol : réglages et filtration à approfondir |
| Entretenir et dépanner une VMC `vmc-panne` | 71 | 73 | 20 16 12 5 6 6 8 | 7 / 5 | Correct | Séparer le moteur du réseau | Au départ il manquait : Mesure et interprétation. Contrôler avec un professionnel |
| Ventilation et appareils à combustion `ventilation-gaz` | 73 | 76 | 21 16 13 3 6 7 10 | 6 / 5 | Correct | Quand le conduit se retourne | Au départ il manquait : Tirage, refoulement. Contrôler avec un professionnel |

## Bases du métier (moyenne 75,3)
| Fiche | Avant | Après | Détail après | Étapes / questions | Défaut trouvé | Ajouté | Reste à faire |
|---|---|---|---|---|---|---|---|
| Les risques du métier et tes protections `risques-epi` | 77 | 80 | 21 17 13 5 7 8 9 | 6 / 6 | Correct | Analyser une tâche | Au départ il manquait : Analyse de risque d’une tâche. Contrôler avec un professionnel |
| Porter lourd et travailler en hauteur `porter-hauteur` | 75 | 79 | 20 16 13 6 7 8 9 | 6 / 5 | Correct | Connaître les poids | Au départ il manquait : Poids réels du métier. Contrôler avec un professionnel |
| Amiante et plomb : savoir s’arrêter `amiante-plomb` | 75 | 77 | 21 16 13 4 6 7 10 | 6 / 5 | Correct | Deux types de travaux | Au départ il manquait : Niveaux SS3 et SS4. Contrôler avec un professionnel |
| Départ de feu et premiers secours `feu-secours` | 73 | 76 | 20 16 13 4 6 8 9 | 6 / 6 | Correct | Choisir l’extincteur | Au départ il manquait : Extincteurs et classes de feu. Contrôler avec un professionnel |
| Pression et débit : les deux chiffres de l’eau `pression-debit` | 72 | 77 | 21 16 13 5 7 9 6 | 6 / 7 | Vitesse absente | La vitesse | Au départ il manquait : Vitesse, statique et dynamique. Contrôler avec un professionnel |
| Calculer une puissance de chauffage `puissance-chaleur` | 74 | 79 | 22 17 13 5 7 9 6 | 6 / 6 | Correct | Température ou chaleur ? | Au départ il manquait : Chaleur sensible et latente, données variables. Contrôler avec un professionnel |
| La dilatation : tout bouge quand ça chauffe `dilatation` | 72 | 78 | 21 16 13 5 9 7 7 | 6 / 5 | Correct | L’eau aussi, en litres | Au départ il manquait : Volume d’eau dilaté. Contrôler avec un professionnel |
| Chauffer ou changer d’état `changement-etat` | créée | 75 | 22 15 13 4 8 7 6 | 6 / 5 | Sujet absent | Fiche entière | Théorie |
| Trois façons de faire passer la chaleur `transferts-chaleur` | créée | 74 | 22 15 13 4 7 7 6 | 6 / 5 | Sujet absent | Fiche entière | Théorie |
| Fractions, pourcentages et règle de trois `proportions` | créée | 77 | 22 15 13 6 7 8 6 | 6 / 5 | Sujet absent | Fiche entière | Peu de cas de chantier |
| Pythagore et les angles `pythagore-trigo` | créée | 80 | 22 16 13 7 8 8 6 | 6 / 5 | Sujet absent | Fiche entière | Peu de cas de chantier |
| Lire un plan et une échelle `lire-plan` | 71 | 77 | 21 15 13 6 7 9 6 | 6 / 6 | Correct | Du plan au réel | Au départ il manquait : Perspectives, isométrie. Contrôler avec un professionnel |
| Les symboles des schémas hydrauliques `symboles` | 68 | 70 | 20 15 13 3 7 6 6 | 7 / 5 | Peu de symboles | Lire un schéma entier | Au départ il manquait : Symboles électriques et frigorifiques. Contrôler avec un professionnel |
| Préparer son chantier `preparer-chantier` | 73 | 77 | 20 17 13 7 6 7 7 | 7 / 5 | Correct | Une liste qui évite l’aller-retour | Au départ il manquait : Métré. Contrôler avec un professionnel |
| La caisse à outils du plombier-chauffagiste `outillage` | 70 | 72 | 20 16 12 4 7 6 7 | 7 / 5 | Liste | Un outil qui mesure se contrôle | Au départ il manquait : Entretien et étalonnage. Contrôler avec un professionnel |
| Reconnaître un mur et choisir la fixation `murs-fixations` | 75 | 77 | 20 17 13 5 7 7 8 | 6 / 5 | Correct | Calculer la charge | Au départ il manquait : Charge admissible. Contrôler avec un professionnel |
| Dessiner un réseau en perspective `perspective` | créée | 70 | 20 15 12 5 6 6 6 | 6 / 5 | Sujet absent | Fiche entière | Il faudrait dessiner soi-même |
| Parler au client, comprendre un devis `client-devis` | 71 | 75 | 20 16 13 6 6 8 6 | 7 / 5 | Correct | Le compte rendu | Au départ il manquait : Compte rendu d’intervention. Contrôler avec un professionnel |
| Normes, DTU et organismes : qui fait les règles ? `regles-acteurs` | 64 | 68 | 19 15 12 2 5 7 8 | 8 / 6 | Sigles | Qui commande ? ; Deux textes ne disent pas pareil ? | Au départ il manquait : Différence loi, norme, DTU, notice. Contrôler avec un professionnel |
| L’anglais des notices `anglais-notice` | 63 | 65 | 21 13 12 3 5 6 5 | 6 / 5 | Correct | Une vraie phrase de notice | Au départ il manquait : Phrases réelles de notice. Contrôler avec un professionnel |
| La méthode pour dépanner `methode-depannage` | créée | 81 | 21 18 13 7 7 7 8 | 8 / 5 | Sujet absent | Fiche entière | S’apprend surtout dans le simulateur |
| Métré, prix et TVA `metre-tva` | créée | 76 | 21 16 12 6 6 8 7 | 8 / 6 | Sujet absent | Fiche entière | Règles fiscales qui changent chaque année |
| Chantier propre et déchets `dechets-environnement` | créée | 72 | 20 14 12 5 7 6 8 | 5 / 4 | Sujet absent | Fiche entière | Règles de reprise survolées |

# Audit initial (version 0.6.0, 97 fiches)
**Comment c'est fait.** Claude a relu toute l'application en prenant tour à tour dix points de vue. Ce sont des rôles simulés : **aucun vrai expert n'a été consulté.** Notes par fiche : `INVENTAIRE_DES_COURS.md`.

## Note de départ : 60 sur 100
| Critère | Note | Pourquoi |
|---|---|---|
| Exactitude | 14/20 | une erreur dangereuse, sept formulations fausses ou ambiguës, rien de relu par un professionnel |
| Profondeur | 7/15 | « quoi faire », rarement « pourquoi » ni « combien » |
| Terrain | 6/15 | pannes en listes, aucune mise en situation |
| Pédagogie | 10/15 | claire et courte, mais pas de niveaux, de prérequis ni de test de départ |
| Illustrations | 6/10 | un dessin par étape, aucun à manipuler |
| Exercices | 6/10 | surtout des choix simples, aucun calcul à valeurs variables |
| Écrans | 4/5 | lisibles, testés de 320 à 1920 px |
| Sécurité | 3/5 | bonnes alertes, mais l'erreur de la fiche « fuites » |
| Fiabilité | 4/5 | hors connexion et sauvegarde testés, un seul navigateur |

## Les dix points de vue
| Rôle simulé | Constat principal | Demande prioritaire |
|---|---|---|
| Plombier (MOF) | gestes justes ; réducteur, brasure ratée et dimensionnement survolés | mesurer, contrôler, reconnaître un défaut |
| Chauffagiste | vase d'expansion en une phrase, pas de bouteille de découplage ni de vanne 3 voies | fiches de fond et schémas vivants |
| Ingénieur thermicien | pas de déperditions, pas de ΔT 50, pas de hauteur manométrique | calculs faits devant l'élève |
| Frigoriste | cycle sans pression ni température, ni surchauffe ; azote sans détendeur | pression-température, surchauffe, sécurité azote |
| Spécialiste PAC | dimensionnement sans calcul, puissance au froid absente | bilan, débit, température d'eau |
| Formateur CFA | on ne sait pas par où commencer ; le geste semble acquis par un quiz | test de départ, prérequis, liste de gestes |
| Technicien de dépannage | listes de causes, pas de raisonnement | pannes à résoudre où la chance ne suffit pas |
| Réglementation et sécurité | **« fuites » faisait fermer l'eau avant le courant** ; norme électrique non datée ; règlement de 2024 sur les fluides absent | corriger tout de suite, dater les règles |
| Sciences de l'apprentissage | bonnes révisions espacées ; exercices trop semblables | valeurs variables, rappel, niveau « retenu » |
| Écrans éducatifs | simple et clair ; aucune interaction avec les schémas | manipuler, puis voir la conséquence |

**Synthèse.** Bonne base, sûre à l'usage, mais trop mince : elle faisait reconnaître, pas comprendre ni chercher.

## Questions critiques
- *Peut-on apprendre le métier avec elle ?* Non. Elle prépare et fait réviser. Le geste s'apprend en atelier.
- *Peut-on tromper l'application ?* Oui, en devinant les choix simples. Les calculs variables et les pannes réduisent ce défaut.
- *Peut-elle blesser quelqu'un ?* Oui, si une règle est fausse ou périmée. C'est la raison de la relecture obligatoire avant le grand public.

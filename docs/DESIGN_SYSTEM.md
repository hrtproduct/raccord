# Design system
Idée : un réseau d'eau. Bleu = froid, rouge = chaud, cuivre = le métier. Le tuyau qui se remplit est la barre de progression partout.

- **Police** : Lexend, dessinée pour faciliter la lecture. Texte 16 px, réglable à 112 % et 131 %.
- **Jetons** : en tête de `src/styles.css` (couleurs clair/sombre avec `light-dark()`, espacements `--s1` à `--s6`, rayon `--r`, zone tactile `--tap` = 48 px). Une couleur `--t` par thème.
- **Composants** : `.btn` (`ghost`, `danger`), `.choice` (sélection, juste, faux), `.panel`, `.chip`, `.topbar`, `.feedback`, `.fig`.
- **Couleur jamais seule** : juste et faux ont aussi une icône et un texte.
- **Schémas** : un élément mis en avant à la fois (`hl`), avec son étiquette.

## Choix ergonomiques
| Choix | Raison |
|---|---|
| Accueil avec une seule grande action | loi de Hick, reprise en un geste |
| Une étape par écran | charge cognitive |
| Bouton « Vérifier » | évite une réponse par erreur de doigt |
| Toucher au lieu de glisser | plus fiable au doigt, utilisable au clavier |
| Menu en bas sur téléphone, masqué pendant une fiche | loi de Fitts, concentration |
| Une erreur revient à la fin, sans vie perdue | encourager, ne pas punir |
| Pas de série de jours à « ne pas casser » | pas de pression ni de culpabilité |

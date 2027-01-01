# Architecture
Application web statique installable (PWA) : Vite, TypeScript strict, Preact. Pas de serveur, pas de base de données.

| Dossier | Rôle |
|---|---|
| `src/lib` | logique pure : séries, révision espacée, sauvegarde, progression |
| `src/content/fr` | fiches, exercices, lexique, légendes des schémas |
| `src/i18n` | textes d'interface, choix de langue, pluriels, typographie |
| `src/ui` | composants : exercices, 77 schémas SVG (`figures.tsx`), bandes dessinées (`strip.tsx`, petits dessins dans `pictos.ts`, écriture expliquée dans `lib/scene.ts`), tuyau de progression, lecture à voix haute |
| `src/pages` | écrans ; `src/main.tsx` gère les adresses en `#` |
| `scripts` | service worker, version en une page, icônes |

**Données.** `localStorage`, clé `raccord.v1` : fiches (étape, série en cours, meilleur score), erreurs (niveau, date), jours actifs, préférences. `parseState` ignore tout ce qui est invalide.
**Ajouter une fiche.** Une ligne `fiche(...)` (voir `src/content/build.ts`) dans `src/content/fr`, dans une rubrique déclarée par le thème (`families`). Un encadré qui n'est pas une raison commence par « + » : il s'affiche « Bon à savoir ». Les tests vérifient identifiants, sources, schémas et longueur.
**Compléter une fiche.** Dans `complements.ts`, à la fin : les questions y sont numérotées `-p1`, `-p2`… Un schéma à manipuler s'écrit « ~nom » à la place du dessin (`ui/live.tsx`).
**Outils.** Calculs purs et testés dans `lib/calc.ts`, affichés par `content/fr/calculs.ts`. Pannes : règles dans `lib/diag.ts`, histoires dans `content/fr/pannes.ts`. Prérequis, gestes et oral : `content/fr/parcours.ts`.
**Ajouter une langue.**  `src/i18n/xx.ts`, `src/content/xx/`, une ligne dans `LOCALES`. Le contenu doit être adapté aux règles du pays, pas seulement traduit.
**Limite.** Les adresses en `#` ne sont pas référencées une par une par les moteurs. À revoir avant un lancement grand public.

# Raccord : instructions permanentes
Application web de révision du métier de plombier-chauffagiste (plomberie, chauffage, électricité, PAC, clim, ventilation, bases du métier). Public : 16-30 ans, souvent en difficulté avec l'école.

Avant d'agir, lire `docs/PROGRESS.md`, puis selon le sujet `docs/PROJECT_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/DECISIONS.md`. Le référentiel du propriétaire est résumé dans `docs/REFERENTIEL.md`.

- Parler français au propriétaire, sans jargon. Ne jamais masquer une limite ni annoncer un test non exécuté.
- Un seul type d'utilisateur, pas de compte, aucune donnée envoyée. Ne pas ajouter de rôle ni de compte sans validation.
- Tout texte affiché vient de `src/i18n/` ou `src/content/`. Étapes de moins de 260 caractères, tutoiement, phrases courtes.
- Contenu : textes originaux, jamais recopiés d'un livre ou d'une norme. Chaque fiche cite ses sources. `reviewed: true` seulement après relecture par un professionnel nommé dans `docs/DECISIONS.md`.
- Nouvelles fiches : utiliser `src/content/build.ts`. Les questions y sont numérotées dans l'ordre : ajouter à la fin, ne jamais intercaler ni supprimer.
- Ne jamais changer l'identifiant d'une fiche ou d'une question : la progression des utilisateurs en dépend.
- Mise en ligne publique, coût ou suppression : demander l'accord d'abord.
- Le site est utilisé : tout envoi sur `main` le met à jour pour tous. Ne jamais casser le format de sauvegarde `raccord.v1`.
- Avant de livrer : `npm test`, `npm run build`, `npm run e2e`. Puis mettre à jour PROGRESS et CHANGELOG.

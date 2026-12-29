# Raccord (nom provisoire)
Réviser la théorie du métier de plombier-chauffagiste : fiches illustrées, QCM, devinettes, étapes à remettre en ordre. Gratuit, sans compte, utilisable hors connexion.

```
npm install
npm run dev            # développement
npm test               # logique et contenus
npm run build          # version à mettre en ligne, dans dist/
npm run e2e            # parcours complets (après npm test et npm run build ; demande Playwright)
npm run build:single   # toute l'application dans une seule page : dist-single/index.html
```
Mise en ligne : déposer `dist/` sur n'importe quel hébergeur de fichiers en HTTPS. Aucune variable d'environnement, aucun secret.

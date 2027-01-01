# Sécurité et données
- Pas de serveur, compte, formulaire envoyé, cookie ni suivi. Aucun secret.
- Politique de contenu stricte dans `index.html` : scripts de la même origine seulement.
- Pas d'insertion de HTML brut : Preact échappe tout, la recherche comprise (testé).
- Sauvegarde locale relue avec validation (testé avec des données abîmées).
- 2 dépendances livrées : Preact et la police Lexend, hébergée avec l'application. `npm audit` : 0 faille connue au 2026-12-29.
- Essai en ligne : `noindex`, mais pas de mot de passe. Toute personne qui a l'adresse peut ouvrir l'application. Le code et l'adresse IP des visiteurs sont visibles de GitHub.
- Avant le public : mentions légales (éditeur, hébergeur), en-têtes de sécurité de l'hébergeur, avis juridique sur les mineurs si un compte est ajouté.

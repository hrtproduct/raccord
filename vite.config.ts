import { defineConfig } from 'vite';
// Chemins relatifs : l'application marche à la racine d'un domaine comme dans un sous-dossier.
export default defineConfig({ base: './', build: { target: 'es2022' } });

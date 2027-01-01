// Écrit dist/sw.js : met toute l'application en réserve pour l'utiliser sans internet.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const files = readdirSync('dist', { recursive: true, withFileTypes: true }).filter(f => f.isFile() && !/^(sw\.js|robots\.txt)$/.test(f.name))
  .map(f => `${f.parentPath}/${f.name}`.replace(/^dist\//, '')).sort();
const h = createHash('sha256');
for (const f of files) h.update(f).update(readFileSync(`dist/${f}`));
const list = ['./', ...files.map(f => `./${f}`)];
writeFileSync('dist/sw.js', `const CACHE = 'raccord-${h.digest('hex').slice(0, 12)}';
const FILES = ${JSON.stringify(list)};
// « reload » : ne jamais ranger une ancienne page gardée par le navigateur ou l'hébergeur.
const fill = () => caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))));
self.addEventListener('install', e => e.waitUntil(fill().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('raccord-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const { request: r } = e;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // Une autre application du même compte GitHub Pages peut effacer notre réserve : on la refait.
  if (r.mode === 'navigate') e.waitUntil(caches.has(CACHE).then(ok => ok || fill()).catch(() => {}));
  // La page : le réseau d'abord, pour avoir la dernière version. Le reste : la réserve d'abord.
  if (r.mode === 'navigate') e.respondWith(fetch(r, { cache: 'no-cache' }).catch(() => caches.match('./', { ignoreVary: true })));
  else e.respondWith(caches.match(r, { ignoreVary: true }).then(x => x || fetch(r)));
});
`);
console.log(`sw.js : ${list.length} fichiers en réserve`);

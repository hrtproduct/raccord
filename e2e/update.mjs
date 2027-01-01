// Vraie mise à jour, dans un sous-dossier et avec le cache de 10 minutes de GitHub Pages.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = mkdtempSync(join(tmpdir(), 'raccord-')); const [v1, v2] = ['v1', 'v2'].map(x => join(root, x));
cpSync('dist', v1, { recursive: true }); cpSync('dist', v2, { recursive: true });
// La version 2 change de titre et de nom de fichier, comme une vraie construction.
const js = readdirSync(join(v2, 'assets')).find(f => f.endsWith('.js')); const js2 = js.replace('.js', '2.js');
writeFileSync(join(v2, 'assets', js2), readFileSync(join(v2, 'assets', js), 'utf8').replace(/Tu révises quoi/, 'Version deux, tu révises quoi')); rmSync(join(v2, 'assets', js));
for (const f of ['index.html', 'sw.js']) writeFileSync(join(v2, f), readFileSync(join(v2, f), 'utf8').replaceAll(js, js2).replace(/raccord-[0-9a-f]{12}/, 'raccord-222222222222'));
let dir = v1; const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webmanifest: 'application/manifest+json' };
const server = createServer((q, r) => {
  const p = new URL(q.url, 'http://x').pathname; const f = join(dir, p.replace(/^\/raccord\//, '') || 'index.html');
  if (!p.startsWith('/raccord/') || !existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] ?? 'application/octet-stream', 'cache-control': 'max-age=600' }); r.end(readFileSync(f));
});
await new Promise(ok => server.listen(4174, ok));
const browser = await chromium.launch(); const must = (c, m) => { if (!c) throw new Error(m); }; let code = 0;
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage(); p.setDefaultTimeout(8000);
  const home = 'http://localhost:4174/raccord/';
  await p.goto(`${home}#lecon-evacuations`); await p.waitForFunction(() => navigator.serviceWorker.controller);
  must(await p.getByText('Une nouvelle version est prête').count() === 0, 'annonce une mise à jour au premier passage');
  await p.locator('.stack .btn').first().click(); await p.getByRole('button', { name: 'Suivant', exact: true }).click();
  const before = await p.evaluate(() => localStorage['raccord.v1']);
  dir = v2;
  await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); // retour sur l'application restée ouverte
  await p.getByRole('button', { name: 'Mettre à jour' }).click();
  await p.waitForSelector('.step h1'); must(await p.evaluate(() => localStorage['raccord.v1']) === before, 'progression perdue');
  await p.goto(`${home}#accueil`); await p.waitForSelector('text=Version deux');
  await ctx.setOffline(true); await p.reload(); await p.waitForSelector('text=Version deux'); must((await p.locator('.cta').innerText()).includes('Étape 2'), 'reprise perdue');
  must((await p.evaluate(() => caches.keys())).length === 1, 'ancienne réserve gardée');
  await ctx.setOffline(false); await p.evaluate(async () => { for (const k of await caches.keys()) await caches.delete(k); }); await p.reload(); await p.waitForSelector('text=Version deux');
  await p.waitForFunction(async () => !!(await caches.match('./')) && (await (await caches.open((await caches.keys())[0])).keys()).length > 10);
  await ctx.setOffline(true); await p.reload(); await p.waitForSelector('text=Version deux');
  console.log('✓ mise à jour annoncée, appliquée, progression gardée, nouvelle version hors connexion, réserve refaite si effacée');
} catch (e) { code = 1; console.log(`✗ mise à jour\n   ${e.message.slice(0, 600)}`); }
await browser.close(); server.close(); rmSync(root, { recursive: true }); process.exit(code);

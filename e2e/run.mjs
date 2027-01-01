// Tests de bout en bout sur la version construite : npm run build, puis npm run e2e
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const axe = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const URL_ = 'http://localhost:4173/'; const SHOTS = 'test-results'; mkdirSync(SHOTS, { recursive: true });
const server = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], { stdio: 'ignore', detached: true });
for (let i = 0; i < 50; i++) { try { await fetch(URL_); break; } catch { await new Promise(r => setTimeout(r, 100)); } }
const content = JSON.parse(readFileSync('test-results/content.json', 'utf8'));
// Les calculs sont des fonctions : on les recharge depuis les fiches compilées pour les tests.
const { nombres } = await import('../test-results/nombres.mjs');
for (const e of content.lessons.flatMap(l => l.exercises)) if (e.type === 'nombre') e.calc = (x, q) => { const keys = [...x.q.matchAll(/\{(\w+)\}/g)].map(m => m[1]), re = new RegExp(`^${x.q.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\w+\}/g, '([\\d\\s,]+?)')}$`), m = q.match(re); return nombres[x.id](Object.fromEntries(keys.map((k, i) => [k, Number(m[i + 1].replace(/\s/g, '').replace(',', '.'))]))); };
const browser = await chromium.launch();
const nb = id => content.lessons.find(l => l.id === id);
const must = (c, m) => { if (!c) throw new Error(m); };

async function open(opts = {}, hash = '') {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'fr-FR', serviceWorkers: 'block', ...opts });
  const page = await ctx.newPage(); page.errors = []; page.setDefaultTimeout(8000);
  page.on('pageerror', e => page.errors.push(String(e))); page.on('console', m => m.type() === 'error' && page.errors.push(m.text()));
  await page.goto(URL_ + hash); await page.waitForSelector('main h1'); return page;
}
const btn = (p, name) => p.getByRole('button', { name, exact: true });
/** Répond à la question affichée, juste ou faux. */
async function reply(p, right = true) {
  const q = await p.locator('.question').innerText();
  const texts = await p.locator('.choice span, .clues li').allInnerTexts();
  const same = x => x.q === q || (x.type === 'nombre' && new RegExp(`^${x.q.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\w+\}/g, '[\\d\\s,.]+')}$`).test(q));
  const e = content.lessons.flatMap(l => l.exercises).find(x => same(x) && texts.every(t => JSON.stringify(x).includes(JSON.stringify(t).slice(1, -1)) || ['Vrai', 'Faux'].includes(t)) );
  must(e, `question inconnue : ${q}`);
  must(await btn(p, 'Vérifier').isDisabled(), 'Vérifier doit être bloqué sans réponse');
  const pick = t => p.locator('.choice', { has: p.locator(`span:text-is(${JSON.stringify(t)})`) }).first().click();
  if (e.type === 'vf') await pick(e.good === right ? 'Vrai' : 'Faux');
  else if (e.type === 'ordre') for (const i of right ? e.items : [...e.items].reverse()) await p.locator('.choices .choice', { has: p.locator(`span:text-is(${JSON.stringify(i)})`) }).first().click();
  else if (e.type === 'paires') { const r = p.locator('.pairs > div').nth(1); const v = e.pairs.map(x => x[1]); for (const b of right ? v : [...v.slice(1), v[0]]) await r.locator('.choice', { has: p.locator(`span:text-is(${JSON.stringify(b)})`) }).click(); }
  else if (e.type === 'multi') for (const g of right ? e.good : [e.bad[0]]) await pick(g);
  else if (e.type === 'nombre') await p.fill('#rep', right ? String(e.calc(e, q)) : '999999');
  else await pick(right ? e.good : e.bad[0]);
  await btn(p, 'Vérifier').click();
  const v = await p.locator('.verdict').innerText();
  must(v.includes(right ? 'Bien vu' : 'Pas tout à fait'), `verdict inattendu (${e.id}) : ${v}`);
  await p.locator('.actions .btn').click(); return e.id;
}
async function a11y(p, where) {
  await p.evaluate(axe);
  const r = await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
  must(!r.violations.length, `${where} : ${r.violations.map(v => `${v.id} (${v.nodes[0].target} ${v.nodes[0].failureSummary?.slice(0, 200)})`).join(' ; ')}`);
}
const overflow = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const finish = async (p) => { must(!p.errors.length, `erreurs console : ${p.errors.join(' | ')}`); await p.context().close(); };

const tests = {
  async 'toutes les fiches se suivent de la première étape au résultat'() {
    await Promise.all([0, 1, 2, 3, 4, 5].map(async w => {
      const p = await open();
      for (const l of content.lessons.filter((_, i) => i % 6 === w)) {
        await p.goto(`${URL_}#lecon-${l.id}`); await p.waitForFunction(t => document.querySelector('.intro h1')?.textContent === t, l.title);
        await p.locator('.stack .btn').first().click();
        for (let i = 0; i < l.steps.length; i++) { must(await p.locator('.step h1').innerText() === l.steps[i].title, `${l.id} étape ${i}`); await p.locator('.actions .btn:not(.ghost)').click(); }
        for (let i = 0; i < l.exercises.length; i++) must(await reply(p) === l.exercises[i].id, `ordre des questions ${l.id}`);
        must((await p.locator('.score').innerText()).startsWith(`${l.exercises.length} sur ${l.exercises.length}`), `score ${l.id}`);
      }
      await finish(p);
    }));
  },
  async 'une fiche se reprend après fermeture, étape puis question'() {
    const p = await open({}, '#lecon-radiateur-remplacer');
    await p.locator('.stack .btn').first().click(); for (let i = 0; i < 3; i++) await btn(p, 'Suivant').click();
    await p.reload(); must(await p.locator('.step h1').innerText() === 'Vider le radiateur', 'étape perdue');
    await p.goto(`${URL_}#accueil`); must((await p.locator('.cta').innerText()).includes(`Étape 4 sur ${nb('radiateur-remplacer').steps.length}`), 'accueil : pas de reprise');
    await p.goto(`${URL_}#lecon-radiateur-remplacer`); await p.waitForSelector('.step'); for (let i = 0; i < nb('radiateur-remplacer').steps.length - 4; i++) await btn(p, 'Suivant').click(); await btn(p, 'Passer aux questions').click();
    await reply(p); await reply(p); const q = await p.locator('.question').innerText();
    await p.reload(); must(await p.locator('.question').innerText() === q, 'question perdue'); await finish(p);
  },
  async 'une erreur revient à la fin, puis dans Réviser, puis le lendemain'() {
    const p = await open(); await p.clock.install({ time: new Date('2026-03-10T10:00:00') }); await p.goto(`${URL_}?x#lecon-elec-couper`); await p.waitForSelector('.intro');
    await btn(p, 'Aller aux questions').click();
    const n = nb('elec-couper').exercises.length, missed = await reply(p, false); for (let i = 1; i < n; i++) await reply(p);
    must(await p.locator('.retry').isVisible(), 'pas de deuxième essai'); must(await reply(p) === missed, 'mauvaise question');
    must((await p.locator('.score').innerText()).startsWith(`${n - 1} sur ${n}`), 'score');
    await p.goto(`${URL_}?x#reviser`); await btn(p, 'Revoir mes erreurs').click(); must(await reply(p) === missed, 'révision');
    await p.goto(`${URL_}?x#accueil`); await p.goto(`${URL_}?x#reviser`); await p.waitForSelector('text=1 question reviendra');
    await p.clock.setSystemTime(new Date('2026-03-11T07:00:00')); await p.reload(); await btn(p, 'Revoir mes erreurs').waitFor(); await finish(p);
  },
  async 'série mélangée, lexique, réglages et effacement'() {
    const p = await open({}, '#reviser');
    for (const c of await p.locator('.chip').all()) await c.click(); must(await btn(p, 'Lancer la série').isDisabled(), 'série sans thème');
    await p.locator('.chip').first().click(); await btn(p, 'Lancer la série').click(); for (let i = 0; i < 10; i++) await reply(p); await p.waitForSelector('text=10 sur 10');
    await p.goto(`${URL_}#lexique`); await p.fill('#q', 'equilibrage'); must((await p.locator('dt').allInnerTexts()).some(x => x.startsWith('Équilibrage')), 'recherche sans accent');
    await p.fill('#q', '<b>zzz'); await p.waitForSelector('text=Aucun mot trouvé pour « <b>zzz »');
    await p.goto(`${URL_}#progres`); must((await p.locator('.stats').innerText()).includes('10'), 'compteur');
    await p.goto(`${URL_}#reglages`); await p.getByLabel('Sombre').check(); await p.getByLabel('Très grande').check(); await p.reload(); must(await p.evaluate(() => document.documentElement.dataset.mode + document.documentElement.dataset.size) === 'darktres-grand', 'préférences');
    await btn(p, 'Tout effacer').click(); await btn(p, 'Annuler').click(); await btn(p, 'Tout effacer').click(); await btn(p, 'Oui, tout effacer').click();
    await p.goto(`${URL_}#progres`); await p.waitForSelector('text=Finis une première fiche'); await finish(p);
  },
  async 'recherche générale et aide-mémoire'() {
    const p = await open(); await p.fill('#tout', 'legionelle douche'); must(await p.locator('.found a[href="#lecon-legionelles"]').count() === 1, 'fiche introuvable');
    await p.fill('#tout', 'wc suspendu'); must((await p.locator('.found b').first().innerText()).includes('suspendu'), 'le titre doit passer en premier'); await a11y(p, 'recherche');
    await p.fill('#tout', '<i>zzz'); await p.waitForSelector('text=Rien trouvé pour « <i>zzz »'); await p.fill('#tout', 'filetages'); await p.locator('.found a[href="#memo-plomberie"]').click();
    await p.waitForSelector('caption:has-text("Filetages")'); must(await p.locator('caption:has-text("Formules")').count() === 0, 'filtre par thème'); await p.getByText('Tout l’aide-mémoire').click(); await p.waitForSelector('caption:has-text("Formules")'); await finish(p);
  },
  async 'fonctionne sans internet'() {
    const p = await open({ serviceWorkers: 'allow' }); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller);
    await p.context().setOffline(true); await p.goto(`${URL_}#lecon-chaudiere-1`); await p.reload(); await p.waitForSelector('.intro'); await p.waitForSelector('text=Tu es hors connexion');
    await p.locator('.stack .btn').first().click(); await p.waitForSelector('.fig'); must(await p.evaluate(() => document.fonts.load('16px "Lexend Variable"').then(f => f.length > 0 && f.every(x => x.status === 'loaded'))), 'police'); await p.context().close();
  },
  async 'supporte lien cassé, sauvegarde abîmée et stockage bloqué'() {
    const p = await open({}, '#lecon-nexiste-pas'); must((await p.locator('h1').innerText()).includes('n’existe pas'), 'page inconnue');
    await p.evaluate(() => localStorage.setItem('raccord.v1', '{"v":1,"lessons":{"evacuations":{"step":99,"phase":"quiz","session":{"queue":["zzz"],"missed":[],"ok":0,"total":1}}}}'));
    await p.goto(`${URL_}?a#lecon-evacuations`); await p.waitForSelector('.step h1'); await finish(p);
    const c = await browser.newContext(); const q = await c.newPage(); await q.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error('plein'); }; });
    await q.goto(`${URL_}#lecon-evacuations`); await q.locator('.stack .btn').first().click(); await q.waitForSelector('[role=alert]:has-text("refuse d’enregistrer")'); await c.close();
  },
  async 'se pilote au clavier'() {
    const p = await open({}, '#lecon-tubes-raccords'); await btn(p, 'Aller aux questions').click(); await reply(p);
    must(await p.evaluate(() => document.activeElement?.className) === 'question', 'focus sur la question');
    for (let i = 0; i < 6 && await p.evaluate(() => !document.activeElement?.classList.contains('choice')); i++) await p.keyboard.press('Tab');
    await p.keyboard.press('Space'); must(await p.locator('.choice[aria-pressed=true]').count() === 1, 'choix au clavier');
    for (let i = 0; i < 5 && await p.evaluate(() => document.activeElement?.textContent !== 'Vérifier'); i++) await p.keyboard.press('Tab');
    await p.keyboard.press('Enter'); await p.waitForSelector('.verdict'); must(await p.evaluate(() => document.activeElement?.classList.contains('btn')), 'focus perdu après Vérifier'); await finish(p);
  },
  async 'accessibilité axe et absence de débordement, clair et sombre, 320 à 1920 px'() {
    const pages = ['accueil', 'theme-chauffage', 'theme-bases', 'memo', 'lecon-chaudiere-2', 'reviser', 'lexique', 'progres', 'reglages', 'apropos', 'pannes', 'panne-clim-froid', 'calculs', 'calcul-vase', 'calcul-surchauffe', 'depart', 'examen', 'oral', 'atelier', 'lecon-clim-split'];
    await Promise.all([['light', 320, 640, 'tres-grand'], ['dark', 390, 844, 'normal'], ['light', 820, 1180, 'normal'], ['dark', 1920, 1080, 'grand'], ['light', 740, 360, 'normal']].map(async ([colorScheme, width, height, size]) => {
      const p = await open({ colorScheme, viewport: { width, height }, reducedMotion: 'reduce' });
      await p.evaluate(s => localStorage.setItem('raccord.v1', JSON.stringify({ v: 1, lessons: { evacuations: { step: 0, phase: 'steps', at: 1, best: 4, total: 5 }, 'lavabo-pose': { step: 2, phase: 'steps', at: 2 } }, cards: { 'ev-1': { box: 0, due: 1 } }, days: ['2026-01-01'], answered: 5, prefs: { mode: 'auto', size: s } })), size);
      const look = async n => { const o = await overflow(p); must(o <= 0, `${n} déborde de ${o}px à ${width}px`); await a11y(p, `${n} ${colorScheme} ${width}px`); await p.screenshot({ path: `${SHOTS}/${n}-${width}.png` }); };
      for (const n of pages) { await p.goto(`${URL_}?${n}#${n}`); await p.waitForSelector('main h1'); await look(n); }
      await p.goto(`${URL_}?s#lecon-radiateur-remplacer`); await p.locator('.stack .btn').first().click(); await look('etape');
      for (const [id, k] of [['tubes-raccords', 0], ['cuivre-assembler', 0], ['tubes-raccords', 3]]) {
        await p.goto(`${URL_}?${id}${k}#lecon-${id}`); await btn(p, 'Aller aux questions').click(); for (let i = 0; i < k; i++) await reply(p); await look(`question-${id}-${k}`);
        const nx = p.locator('.actions .btn'); if (k === 0 && id === 'tubes-raccords') { for (const c of await p.locator('.pairs > div').nth(1).locator('.choice').all()) await c.click(); await nx.click(); await look('correction'); }
        await p.evaluate(() => { const s = JSON.parse(localStorage['raccord.v1']); delete s.lessons['tubes-raccords']; localStorage['raccord.v1'] = JSON.stringify(s); });
      }
      // Les six schémas à manipuler
      for (const l of content.lessons) { const i = l.steps.findIndex(x => x.live); if (i < 0 || seenLive.has(`${width}${l.steps[i].live}`)) continue; seenLive.add(`${width}${l.steps[i].live}`);
        await p.evaluate(([id, step]) => { const s = JSON.parse(localStorage['raccord.v1']); s.lessons[id] = { step, phase: 'steps', at: 9 }; localStorage['raccord.v1'] = JSON.stringify(s); }, [l.id, i]);
        await p.goto(`${URL_}?live${l.id}#lecon-${l.id}`); if (i === 0) await p.locator('.stack .btn').first().click(); await p.waitForSelector('.live'); await p.locator('.live .chip').last().click(); { const c = await p.locator('.live .chip[aria-pressed=true]').last().evaluate(e => [getComputedStyle(e).backgroundColor, getComputedStyle(document.body).backgroundColor]); must(c[0] !== c[1] && !c[0].endsWith(', 0)'), `bouton choisi invisible : ${c}`); } await p.evaluate(() => scrollTo(0, 0)); await look(`live-${l.steps[i].live}`); }
      must([...seenLive].filter(x => x.startsWith(String(width))).length === 6, 'six schémas à manipuler');
      await finish(p);
    }));
  },
  async 'dépannage : la méthode, puis la chance, puis le risque'() {
    const p = await open({}, '#panne-chauffe-eau'); const press = x => p.locator('.choices .choice, .checks .choice', { has: p.locator(`span:text-is(${JSON.stringify(x)})`) }).click();
    const causes = { 'infinie': 'La résistance est coupée', 'restent ouverts': 'Le contacteur heures creuses ne colle plus', 'sorti': 'La sécurité du thermostat a sauté' };
    await press('Demander ce qui s’est passé'); await press('Mettre le contacteur en marche forcée'); await press('Couper, condamner et vérifier l’absence de tension');
    let all = ''; for (const x of ['Ouvrir le capot et regarder le thermostat', 'Mesurer la résistance à l’ohmmètre', 'Contrôler les contacts du contacteur']) { await press(x); all += await p.locator('.finding.now').innerText(); }
    must(!all.includes('Danger'), 'faux danger'); const cause = causes[Object.keys(causes).find(k => all.includes(k))]; must(cause, 'mesures sans cause');
    await btn(p, 'J’ai trouvé la cause').click(); await press(cause);
    const fix = { 'La résistance est coupée': 'Changer la résistance', 'Le contacteur heures creuses ne colle plus': 'Changer le contacteur', 'La sécurité du thermostat a sauté': 'Changer le thermostat' }[cause];
    await p.locator('.choice', { hasText: fix }).click(); await press('Remplir, remettre le courant et contrôler qu’il chauffe');
    const good = parseInt(await p.locator('h1').innerText()); must(good >= 90, `méthode : ${good}`); await a11y(p, 'bilan'); await p.screenshot({ path: `${SHOTS}/bilan.png`, fullPage: true });
    await p.getByRole('button', { name: /Recommencer/ }).click(); await press('Mesurer la résistance à l’ohmmètre'); must((await p.locator('.finding.now').innerText()).includes('Danger'), 'danger non signalé');
    await btn(p, 'J’ai trouvé la cause').click(); await p.locator('.choice').first().click(); await p.locator('.choice').first().click(); await p.locator('.choice').first().click();
    const luck = parseInt(await p.locator('h1').innerText()); must(luck < 60, `chance et risque : ${luck}`);
    await p.goto(`${URL_}#pannes`); await p.waitForSelector(`text=Meilleure note : ${good} sur 100`); await finish(p);
  },
  async 'calculateurs : résultat, virgule, valeur vide ou impossible'() {
    const p = await open({}, '#calcul-vase'); await p.waitForSelector('.big:has-text("4,7 litres")');
    await p.fill('#f-volume', '200'); await p.waitForSelector('.big:has-text("9,4 litres")'); await p.fill('#f-height', '2,5'); await p.waitForSelector('.big');
    await p.fill('#f-volume', ''); await p.waitForSelector('text=Il manque un nombre'); await p.fill('#f-volume', 'abc'); must(await p.locator('.big').count() === 0, 'résultat sur un texte');
    await p.fill('#f-volume', '100'); await p.fill('#f-height', '40'); await p.waitForSelector('text=ne vont pas ensemble'); await p.fill('#f-height', '400'); await p.waitForSelector('text=choisis entre'); await finish(p);
  },
  async 'test de départ, favoris, notes et objectif'() {
    const p = await open({}, '#depart'); await btn(p, 'Commencer').click(); await reply(p, false); for (let i = 0; i < 13; i++) await reply(p);
    must((await p.locator('.score').innerText()).startsWith('13 sur 14'), 'note du test'); must(await p.locator('.bars li').count() === 7, 'bilan par thème');
    await p.goto(`${URL_}#lecon-vase-expansion`); await p.getByRole('button', { name: 'Ajouter aux favoris' }).click(); await p.locator('summary', { hasText: 'Mes notes' }).click(); await p.fill('#note', 'Voir avec mon tuteur'); await p.locator('#note').blur();
    await p.goto(`${URL_}#accueil`); await p.waitForSelector('text=Mes favoris'); await p.waitForSelector('.advice'); await p.goto(`${URL_}?n#lecon-vase-expansion`); must(await p.inputValue('#note') === 'Voir avec mon tuteur', 'note perdue');
    await p.goto(`${URL_}#progres`); await btn(p, '20 questions').click(); await p.waitForSelector('text=14 sur 20 questions'); await finish(p);
  },
  async 'copie de la progression, gestes, oral et prérequis'() {
    const p = await open({}, '#atelier'); await p.getByLabel('Faire un dudgeon lisse').check(); await p.waitForSelector('text=1 sur 23 gestes');
    await p.goto(`${URL_}#reglages`); const [d] = await Promise.all([p.waitForEvent('download'), btn(p, 'Enregistrer une copie').click()]); const file = await d.path();
    await btn(p, 'Tout effacer').click(); await btn(p, 'Oui, tout effacer').click(); await p.setInputFiles('#copie', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"v":9}') }); await p.waitForSelector('text=Rien n’a changé');
    await p.setInputFiles('#copie', { name: 'copie.json', mimeType: 'application/json', buffer: readFileSync(file) }); await btn(p, 'Oui, remplacer').click(); await p.waitForSelector('text=Ta progression est reprise');
    await p.goto(`${URL_}#atelier`); must(await p.getByLabel('Faire un dudgeon lisse').isChecked(), 'copie non reprise');
    await p.goto(`${URL_}#oral`); await btn(p, 'Voir les points attendus').click(); must(await p.locator('.panel li').count() > 2, 'points'); await btn(p, 'Question suivante').click(); await btn(p, 'Voir les points attendus').waitFor();
    await p.goto(`${URL_}#lecon-clim-split`); await p.locator('.why a', { hasText: 'dudgeon' }).click(); await p.waitForFunction(() => document.querySelector('.intro h1')?.textContent.includes('dudgeon')); await finish(p);
  },
};
const seenLive = new Set();
let bad = 0;
const only = process.argv[2];
try {
  await Promise.all(Object.entries(tests).filter(([n]) => !only || n.includes(only)).map(async ([n, f]) => { const s = Date.now(); try { await f(); console.log(`✓ ${n} (${((Date.now() - s) / 1000).toFixed(1)} s)`); } catch (e) { bad++; console.log(`✗ ${n}\n   ${String(e.message).slice(0, 900)}`); } }));
} finally { await browser.close(); process.kill(-server.pid); }
process.exit(bad ? 1 : 0);

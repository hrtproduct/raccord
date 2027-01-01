import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { all, content } from '../src/content/fr';
import { avant, gestes, oral } from '../src/content/fr/parcours';
import { complements } from '../src/content/fr/complements';
import { ui } from '../src/i18n/fr';
import { layout, parseScene } from '../src/lib/scene';
import { pictos } from '../src/ui/pictos';

const { lessons, themes, sources, figs, terms, memos } = content;
const exercises = lessons.flatMap(l => l.exercises);
const dup = (a: string[]) => a.filter((x, i) => a.indexOf(x) !== i);

describe('contenus', () => {
  it('a des identifiants uniques et sûrs pour les liens', () => {
    expect(dup(lessons.map(l => l.id))).toEqual([]); expect(dup(exercises.map(e => e.id))).toEqual([]); expect(dup(terms.map(x => x.term))).toEqual([]);
    for (const x of [...lessons, ...exercises]) expect(x.id).toMatch(/^[a-z0-9-]+$/);
  });
  it('a au moins une fiche par thème', () => { for (const x of themes) expect(lessons.some(l => l.theme === x.id), x.id).toBe(true); });
  it.each(lessons.map(l => [l.id, l] as const))('%s est complète', (_, l) => {
    expect(l.steps.length).toBeGreaterThanOrEqual(4); expect(l.exercises.length).toBeGreaterThanOrEqual(4);
    expect(l.sources.length).toBeGreaterThan(0); for (const s of l.sources) expect(sources[s], s).toBeDefined();
    for (const s of l.steps) {
      expect([s.fig, s.scene, s.live].filter(Boolean).length, `${s.title} : un dessin, et un seul`).toBe(1);
      expect(s.text.length, s.title).toBeLessThan(260); // étapes courtes : c'est une règle du produit
      if (s.fig) for (const h of s.hl ?? []) expect(figs[s.fig].labels[h], `${s.fig}.${h}`).toBeDefined();
    }
  });
  it('donne des prérequis qui existent, sans boucle', () => {
    const ids = new Set(lessons.map(l => l.id));
    const walk = (id: string, path: string[]): void => { expect(path, id).not.toContain(id); for (const p of avant[id] ?? []) { expect(ids.has(p), `${id} → ${p}`).toBe(true); walk(p, [...path, id]); } };
    for (const id of Object.keys(avant)) { expect(ids.has(id), id).toBe(true); expect(avant[id]!.length).toBeLessThan(4); walk(id, []); }
  });
  it('relie les oraux et les gestes à des fiches et thèmes connus', () => {
    for (const o of oral) { expect(lessons.some(l => l.id === o.lesson), o.lesson).toBe(true); expect(o.points.length).toBeGreaterThan(2); }
    expect(new Set(gestes.map(g => g.id)).size).toBe(gestes.length); for (const x of content.themes) expect(gestes.some(g => g.theme === x.id), x.id).toBe(true);
  });
  it('complète des fiches qui existent', () => { for (const [id, s, e] of complements) { expect(lessons.some(l => l.id === id), id).toBe(true); expect(s.length, id).toBeGreaterThan(0); expect(e.length, id).toBeGreaterThan(0); } });
  it('range chaque fiche dans une rubrique de son thème, sans rubrique vide', () => {
    expect(lessons.length).toBe(all.length);
    for (const x of themes) for (const f of x.families) expect(lessons.some(l => l.theme === x.id && l.family === f), `${x.id} ${f}`).toBe(true);
  });
  it('a des tableaux d’aide-mémoire réguliers', () => {
    expect(dup(memos.map(m => m.id))).toEqual([]);
    for (const m of memos) for (const r of m.rows) expect(r.length, m.id).toBe(m.head.length);
  });
  it('a des exercices sans ambiguïté', () => {
    for (const e of exercises) {
      expect(e.explain.length, e.id).toBeGreaterThan(10);
      if (e.type === 'qcm' || e.type === 'devinette') { expect(e.bad.length, e.id).toBeGreaterThanOrEqual(2); expect(dup([e.good, ...e.bad]), e.id).toEqual([]); }
      if (e.type === 'ordre') expect(dup(e.items), e.id).toEqual([]);
      if (e.type === 'paires') { expect(dup(e.pairs.map(p => p[0])), e.id).toEqual([]); expect(dup(e.pairs.map(p => p[1])), e.id).toEqual([]); }
    }
  });
  it('sépare les raisons des conseils', () => { for (const s of lessons.flatMap(l => l.steps)) { expect(s.why && s.tip, s.title).toBeFalsy(); expect(s.why ?? s.tip ?? '').not.toMatch(/^\+/); } });
  it('met un avertissement sur le gaz, l’électricité et les fluides', () => {
    for (const l of lessons) if (l.theme === 'electricite' || /^chaudiere|^pac-(pose|entretien)|^clim|^cet$|^dudgeon|^fluides|^combustion|^reseau-gaz|^entretien-chaudiere|^panne-chauff|^chauffe-eau-pose|^ventilation-gaz|^amiante|^poele/.test(l.id)) expect(l.safety, l.id).toBeTruthy();
  });
  it('lit l’écriture des bandes', () => {
    expect(parseScene('!gant:Gants > #6*8:Total')).toEqual({ cells: [{ icon: 'gant', label: 'Gants', mark: 'no' }, { icon: '', text: '6 × 8', label: 'Total', mark: undefined }], ops: ['>'] });
  });
  it('compose des bandes lisibles, avec des dessins qui existent', () => {
    for (const s of lessons.flatMap(l => l.steps)) {
      if (!s.scene) continue;
      const scene = parseScene(s.scene), { w, boxes } = layout(scene);
      expect(scene.cells.length, s.scene).toBeLessThanOrEqual(4);
      for (const c of scene.cells) { expect(c.label, s.scene).not.toBe(''); if (!c.text) expect(pictos[c.icon], `${s.scene} → ${c.icon}`).toBeDefined(); }
      for (const b of boxes) { expect(b.lines.length, s.scene).toBeLessThanOrEqual(4); for (const x of b.lines) expect(x.length, `${s.scene} → ${x}`).toBeLessThanOrEqual(Math.ceil(w / 7.4)); }
    }
  });
  it('dessine chaque repère mis en avant', () => {
    const src = readFileSync('src/ui/figures.tsx', 'utf8');
    for (const s of lessons.flatMap(l => l.steps)) for (const h of s.hl ?? []) expect(src, h).toContain(`'${h}'`);
  });
});

describe('calculs enseignés', () => {
  const ex = (id: string) => { const e = exercises.find(x => x.id === id)!; if (e.type !== 'qcm') throw new Error(id); return e.good; };
  it('diamètre intérieur = extérieur − 2 × paroi', () => expect(ex('tr-2')).toBe(`${16 - 2 * 1} mm`));
  it('pente de 1 cm/m sur 3 m', () => expect(ex('ev-2')).toBe(`${3 * 1} cm`));
  it('COP = chaleur ÷ électricité', () => expect(ex('pc-3')).toBe(String(8 / 2)));
  it('remplissage = vase + 0,2 bar', () => expect(ex('pp-4')).toBe(`${(1 + 0.2).toLocaleString('fr')} bar`));
  const n = (id: string) => Number(ex(id).replace(/[^\d,]/g, '').replace(',', '.'));
  it('pression, débit et volume', () => { expect(n('pression-debit-1')).toBe(20 / 10); expect(n('pression-debit-2')).toBe(10 / 0.5); expect(0.6 * 1000 / 60).toBeCloseTo(10); });
  it('puissance = 1,16 × débit × ΔT', () => { expect(n('puissance-chaleur-1')).toBeCloseTo(1.16 * 1 * 10); expect(n('puissance-chaleur-2')).toBe(55 - 40); expect(n('puissance-chaleur-3')).toBe(1.5 * 4); expect(1.16 * 0.5 * 20).toBeCloseTo(11.6); expect(5.8 / (1.16 * 5)).toBeCloseTo(1); });
  it('dilatation', () => { expect(n('dilatation-1')).toBeCloseTo(0.017 * 10 * 50); expect(0.15 * 10 * 35).toBeCloseTo(52.5); });
  it('échelles de plan', () => { expect(n('lire-plan-1')).toBe(4 * 50 / 100); expect(n('lire-plan-2')).toBe(500 / 100); });
  it('électricité : P = U × I', () => { expect(n('elec-grandeurs-2')).toBe(4600 / 230); expect(n('elec-grandeurs-3')).toBe(230 * 16); });
  it('dureté, cintrage, essai du plancher, devis, COP', () => { expect(n('adoucisseur-2')).toBe(30 * 10); expect(n('cintrer-1')).toBe(7 * 14); expect(n('plancher-chauffant-4')).toBe(Math.max(2 * 2, 6)); expect(n('client-devis-1')).toBe(4 * 250); expect(n('cet-3')).toBe(6 / 2); expect(n('reseau-gaz-4')).toBe(0.02 * 1000); });
  it('cintrage : début du coude, longueur, écart de la baïonnette, hauteur du chapeau', () => {
    expect(n('cintrer-90-2')).toBe(250 - 60); expect(n('cintrer-90-4')).toBe(Math.round(Math.PI / 2 * 100)); expect(150 + 1.57 * 50 + 250).toBeCloseTo(478.5);
    expect(n('cintrer-baionnette-1')).toBe(Math.round(100 / Math.sin(Math.PI / 4))); expect(n('cintrer-baionnette-5')).toBe(Math.round(40 / Math.sin(Math.PI / 6))); expect(Math.round(60 * 1.41)).toBe(85); expect(n('chapeau-gendarme-3')).toBe(8 + 10 + 8);
  });
  it('le PER s’allonge près de 9 fois plus que le cuivre', () => expect(Math.round(0.15 / 0.017)).toBe(9));
});

describe('traductions', () => {
  it('n’a aucune clé inutilisée ni texte vide', () => {
    const code = ['main.tsx', 'pages/home.tsx', 'pages/lesson.tsx', 'pages/others.tsx', 'pages/tools.tsx', 'pages/cases.tsx', 'pages/exam.tsx', 'pages/practice.tsx', 'ui/exercise.tsx', 'ui/listen.tsx', 'ui/strip.tsx', 'ui/live.tsx'].map(f => readFileSync(`src/${f}`, 'utf8')).join();
    const parVariable = ['todo', 'doing', 'done']; // appelées par t(état)
    for (const [k, v] of Object.entries(ui)) { if (parVariable.includes(k)) continue; expect(JSON.stringify(v).length, k).toBeGreaterThan(3); expect(code.includes(`'${k}'`), `clé inutilisée : ${k}`).toBe(true); }
  });
});

// Copie des contenus pour les tests de bout en bout, qui ne lisent pas le TypeScript.
it('exporte les contenus pour les tests de parcours', async () => {
  const { mkdirSync, writeFileSync } = await import('node:fs');
  mkdirSync('test-results', { recursive: true }); writeFileSync('test-results/content.json', JSON.stringify(content));
  // Toutes les valeurs possibles de chaque calcul, avec leur résultat.
  const table: Record<string, Record<string, number>> = {};
  for (const e of exercises) if (e.type === 'nombre') { let list: Record<string, number>[] = [{}]; for (const [k, xs] of Object.entries(e.vars)) list = list.flatMap(o => xs.map(x => ({ ...o, [k]: x }))); table[e.id] = Object.fromEntries(list.map(v => [JSON.stringify(v), e.calc(v)])); }
  writeFileSync('test-results/nombres.mjs', `const t = ${JSON.stringify(table)};\nexport const nombres = Object.fromEntries(Object.entries(t).map(([id, x]) => [id, v => Object.entries(x).find(([k]) => { const o = JSON.parse(k); return Object.keys(v).every(y => o[y] === v[y]); })[1]]));\n`);
});

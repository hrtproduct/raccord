import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { content } from '../src/content/fr';
import { ui } from '../src/i18n/fr';

const { lessons, themes, sources, figs, terms } = content;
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
      expect(s.text.length, s.title).toBeLessThan(260); // étapes courtes : c'est une règle du produit
      if (s.fig) for (const h of s.hl ?? []) expect(figs[s.fig].labels[h], `${s.fig}.${h}`).toBeDefined();
    }
  });
  it('a des exercices sans ambiguïté', () => {
    for (const e of exercises) {
      expect(e.explain.length, e.id).toBeGreaterThan(10);
      if (e.type === 'qcm' || e.type === 'devinette') { expect(e.bad.length, e.id).toBeGreaterThanOrEqual(2); expect(dup([e.good, ...e.bad]), e.id).toEqual([]); }
      if (e.type === 'ordre') expect(dup(e.items), e.id).toEqual([]);
      if (e.type === 'paires') { expect(dup(e.pairs.map(p => p[0])), e.id).toEqual([]); expect(dup(e.pairs.map(p => p[1])), e.id).toEqual([]); }
    }
  });
  it('met un avertissement sur le gaz, l’électricité et les fluides', () => {
    for (const l of lessons) if (l.theme === 'electricite' || /^chaudiere|^pac-pose|^clim/.test(l.id)) expect(l.safety, l.id).toBeTruthy();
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
  it('le PER s’allonge près de 9 fois plus que le cuivre', () => expect(Math.round(0.15 / 0.017)).toBe(9));
});

describe('traductions', () => {
  it('n’a aucune clé inutilisée ni texte vide', () => {
    const code = ['main.tsx', 'pages/home.tsx', 'pages/lesson.tsx', 'pages/others.tsx', 'ui/exercise.tsx', 'ui/listen.tsx'].map(f => readFileSync(`src/${f}`, 'utf8')).join();
    const parVariable = ['todo', 'doing', 'done']; // appelées par t(état)
    for (const [k, v] of Object.entries(ui)) { if (parVariable.includes(k)) continue; expect(JSON.stringify(v).length, k).toBeGreaterThan(3); expect(code.includes(`'${k}'`), `clé inutilisée : ${k}`).toBe(true); }
  });
});

// Copie des contenus pour les tests de bout en bout, qui ne lisent pas le TypeScript.
it('exporte les contenus pour les tests de parcours', async () => {
  const { mkdirSync, writeFileSync } = await import('node:fs');
  mkdirSync('test-results', { recursive: true }); writeFileSync('test-results/content.json', JSON.stringify(content));
});

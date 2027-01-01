import { describe, expect, it } from 'vitest';
import { calculs } from '../src/content/fr/calculs';
import { pannes } from '../src/content/fr/pannes';
import { content } from '../src/content/fr';
import { act, findingOf, MAX, proofsFor, realCauses, repair, score, startRun, type Case, type Run } from '../src/lib/diag';
import { subcooling, superheat } from '../src/lib/calc';

const play = (c: Case, cause: string, ids: string[], guess = cause, fix = cause, after = c.after.good): Run => {
  let r: Run = { cause, done: [], faults: [] };
  for (const i of ids) r = act(c, r, i);
  return { ...repair(c, { ...r, guess }, fix), after };
};
const every = pannes.flatMap(c => realCauses(c).map(k => [`${c.id} / ${k}`, c, k] as const));

describe('simulateur de dépannage', () => {
  it('a 14 situations, chacune avec plusieurs causes et un piège', () => {
    expect(pannes.length).toBe(14); expect(MAX && Object.values(MAX).reduce((a, b) => a + b, 0)).toBe(100);
    for (const c of pannes) { expect(realCauses(c).length, c.id).toBeGreaterThanOrEqual(2); expect(Object.values(c.causes).some(x => x.decoy), c.id).toBe(true); expect(c.actions.some(a => a.kind === 'x'), c.id).toBe(true); if (c.fixRisky || c.actions.some(a => a.risky)) expect(c.actions.some(a => a.kind === 's'), c.id).toBe(true); }
  });
  it.each(every)('%s : une constatation partout, et des preuves', (_, c, k) => {
    for (const a of c.actions) { expect(findingOf(a, k), a.label).not.toBe(''); if (typeof a.found === 'object') expect(Object.keys(a.found).sort(), a.label).toEqual(realCauses(c).sort()); for (const p of a.proof) expect(realCauses(c), a.label).toContain(p); }
    expect(proofsFor(c, k).length).toBeGreaterThanOrEqual(2);
  });
  it.each(every)('%s : les preuves distinguent cette cause des autres', (_, c, k) => {
    for (const other of realCauses(c)) if (other !== k) expect(proofsFor(c, k).some(a => findingOf(a, k) !== findingOf(a, other)), `${k} et ${other}`).toBe(true);
  });
  it.each(every)('%s : la méthode vaut plus que la chance', (_, c, k) => {
    const secure = c.actions.filter(a => a.kind === 's').map(a => a.id), good = score(c, play(c, k, [...secure, ...proofsFor(c, k).map(a => a.id)]));
    const lucky = score(c, play(c, k, [])), wrong = score(c, play(c, k, [...secure, ...proofsFor(c, k).map(a => a.id)], realCauses(c).find(x => x !== k)!, realCauses(c).find(x => x !== k)!));
    expect(good.total).toBe(100); expect(lucky.lucky).toBe(true); expect(lucky.total).toBeLessThan(45); expect(wrong.total).toBeGreaterThan(lucky.total); expect(wrong.total).toBeLessThan(80);
  });
  it('punit un contrôle dangereux et un travail inutile', () => {
    const c = pannes.find(x => x.id === 'chauffe-eau')!, risky = c.actions.find(a => a.risky)!.id, sec = c.actions.find(a => a.kind === 's')!.id, x = c.actions.find(a => a.kind === 'x')!.id;
    expect(act(c, startRun(c), risky).faults).toEqual([risky]); expect(act(c, act(c, startRun(c), sec), risky).faults).toEqual([]);
    expect(score(c, play(c, 'resistance', [x])).cost).toBe(0);
  });
  it('ne redonne pas la même cause deux fois de suite', () => { for (const c of pannes) for (const k of realCauses(c)) expect(startRun(c, () => 0, k).cause).not.toBe(k); });
  it('climatisation : les mesures annoncées tiennent avec la table du R32', () => {
    // Évaporation et condensation déduites des pressions : des températures possibles, et cohérentes avec la panne.
    expect(superheat('R32', 4.9, 0).sat).toBeCloseTo(-9.4, 0); expect(superheat('R32', 9.5, 0).sat).toBeCloseTo(8, 0); expect(subcooling('R32', 37, 0).sat).toBeCloseTo(58, 0); expect(subcooling('R32', 19, 0).sat).toBeCloseTo(31, 0);
  });
});

describe('calculateurs affichés', () => {
  it('en a 20, avec des identifiants uniques et de vraies fiches', () => { expect(calculs.length).toBe(20); expect(new Set(calculs.map(c => c.id)).size).toBe(20); });
  it.each(calculs.map(c => [c.id, c] as const))('%s : calcule, explique, et tient aux limites', (_, c) => {
    const base = Object.fromEntries(c.fields.map(f => [f.key, f.value]));
    for (const f of c.fields) expect(f.value >= f.min && f.value <= f.max && (!f.options || f.options.some(o => o[0] === f.value)), f.key).toBe(true);
    const out = c.run(base); expect(out.steps.length).toBeGreaterThan(0); expect(JSON.stringify(out)).not.toMatch(/NaN|undefined|∞|Infinity/);
    for (const f of c.fields) for (const x of f.options ? f.options.map(o => o[0]) : [f.min, f.max]) { try { expect(JSON.stringify(c.run({ ...base, [f.key]: x })), `${f.key}=${x}`).not.toMatch(/NaN|undefined|∞|Infinity/); } catch (e) { if (!(e instanceof RangeError)) throw e; } }
  });
  it('signale les fiches encore à écrire', () => {
    const known = new Set(content.lessons.map(l => l.id)), missing = [...new Set([...calculs.map(c => c.lesson), ...pannes.map(p => p.lesson)])].filter(x => x && !known.has(x));
    expect(missing).toEqual([]);
  });
});

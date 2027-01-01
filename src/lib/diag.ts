import type { ThemeId } from './types';

/** Simulateur de dépannage : règles et notation, sans texte affiché. Les cas sont dans src/content. */
export type Kind = 'q' | 'o' | 'm' | 's' | 'x'; // question, observation, mesure, mise en sécurité, travail inutile
export interface Action {
  id: string; kind: Kind; label: string; min: number; cost: number;
  /** Ce qu'on trouve : le même texte pour toutes les causes, ou un texte par cause. */
  found: string | Record<string, string>;
  /** Causes pour lesquelles ce contrôle est une preuve. */
  proof: string[];
  /** Dangereux si la mise en sécurité n'est pas faite avant. */
  risky: boolean;
}
export interface Cause { label: string; why: string; fix: string; cost: number; decoy?: boolean }
export interface Case {
  id: string; theme: ThemeId; title: string; call: string; lesson: string;
  causes: Record<string, Cause>; actions: Action[];
  /** Réparer demande d'abord la mise en sécurité. */
  fixRisky: boolean;
  after: { good: string; bad: string[]; why: string };
}
export interface Run { cause: string; done: string[]; faults: string[]; guess?: string; fix?: string; after?: string }

export const realCauses = (c: Case) => Object.keys(c.causes).filter(k => !c.causes[k]!.decoy);
export const startRun = (c: Case, random: () => number = Math.random, not?: string): Run => {
  const all = realCauses(c), list = all.length > 1 ? all.filter(x => x !== not) : all;
  return { cause: list[Math.floor(random() * list.length)]!, done: [], faults: [] };
};
export const findingOf = (a: Action, cause: string) => typeof a.found === 'string' ? a.found : a.found[cause] ?? '';
const secured = (c: Case, r: Run) => c.actions.some(a => a.kind === 's' && r.done.includes(a.id));

export function act(c: Case, r: Run, id: string): Run {
  const a = c.actions.find(x => x.id === id);
  if (!a || r.done.includes(id) || r.guess) return r;
  return { ...r, done: [...r.done, id], faults: a.risky && !secured(c, r) ? [...r.faults, id] : r.faults };
}
export const repair = (c: Case, r: Run, fix: string): Run => ({ ...r, fix, faults: c.fixRisky && !secured(c, r) ? [...r.faults, 'fix'] : r.faults });

export const proofsFor = (c: Case, cause: string) => c.actions.filter(a => a.proof.includes(cause));
export interface Score { safety: number; reasoning: number; relevance: number; speed: number; cost: number; quality: number; total: number; minutes: number; wasted: number; lucky: boolean }
export const MAX = { safety: 20, reasoning: 25, relevance: 10, speed: 10, cost: 10, quality: 25 } as const;

/** Note sur 100. Trouver par chance, sans preuve, rapporte toujours moins qu'une vraie méthode. */
export function score(c: Case, r: Run): Score {
  const done = c.actions.filter(a => r.done.includes(a.id)), proofs = proofsFor(c, r.cause), got = proofs.filter(a => r.done.includes(a.id)).length;
  const share = proofs.length ? got / proofs.length : 0, lucky = share < 0.5;
  const minutes = done.reduce((s, a) => s + a.min, 0), useful = done.filter(a => a.kind !== 'x');
  const ideal = [...proofs, ...c.actions.filter(a => a.kind === 's')].reduce((s, a) => s + a.min, 0);
  const wasted = done.filter(a => a.kind === 'x').reduce((s, a) => s + a.cost, 0) + (r.fix && r.fix !== r.cause ? c.causes[r.fix]!.cost : 0);
  const quality = (r.guess === r.cause ? 10 : 0) + (r.fix === r.cause ? 10 : 0) + (r.after === c.after.good ? 5 : 0);
  const s = {
    safety: Math.max(0, MAX.safety - 10 * r.faults.length),
    reasoning: Math.round(MAX.reasoning * share),
    relevance: done.length ? Math.round((MAX.relevance * useful.length) / done.length) : 0,
    speed: lucky ? 0 : Math.round(MAX.speed * Math.min(1, (1.6 * ideal) / Math.max(1, minutes))),
    cost: Math.round(MAX.cost * Math.max(0, 1 - wasted / 150)),
    quality: lucky ? Math.min(10, quality) : quality,
  };
  return { ...s, total: Object.values(s).reduce((a, b) => a + b, 0), minutes, wasted, lucky };
}

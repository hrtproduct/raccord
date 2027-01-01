import type { Exercise, FigName, Lesson, LiveName, ThemeId } from '../lib/types';

/** Écriture courte des fiches. Les questions sont numérotées dans l'ordre : en ajouter à la fin seulement, ne jamais en intercaler. */
export type Draft = Exercise extends infer E ? (E extends Exercise ? Omit<E, 'id'> : never) : never;
export type StepRow = [title: string, text: string, why?: string, fig?: FigName | `=${string}` | `~${LiveName}`, hl?: string[]];

export const q = (text: string, good: string, bad: string[], explain: string): Draft => ({ type: 'qcm', q: text, good, bad, explain });
export const vf = (text: string, good: boolean, explain: string): Draft => ({ type: 'vf', q: text, good, explain });
export const qui = (clues: string[], good: string, bad: string[], explain: string): Draft => ({ type: 'devinette', q: 'Qui suis-je ?', clues, good, bad, explain });
export const ordre = (text: string, items: string[], explain: string): Draft => ({ type: 'ordre', q: text, items, explain });
export const paires = (text: string, pairs: [string, string][], explain: string): Draft => ({ type: 'paires', q: text, pairs, explain });
/** Plusieurs bonnes réponses. */
export const multi = (text: string, good: string[], bad: string[], explain: string): Draft => ({ type: 'multi', q: text, good, bad, explain });
/** Calcul à valeurs variables : `vars` liste les valeurs possibles de chaque donnée. */
export const nombre = (text: string, vars: Record<string, number[]>, unit: string, calc: (v: Record<string, number>) => number, explain: string, digits = 0, tol = 0.03): Draft => ({ type: 'nombre', q: text, vars, unit, calc, explain, digits, tol });

/** Ajoute des étapes et des questions à la fin d'une fiche existante, sans toucher aux anciens numéros. */
export const completer = (l: Lesson, steps: StepRow[], exercises: Draft[]): Lesson => {
  const p = fiche(l.id, l.theme, l.family, l.title, l.intro, l.sources, steps, exercises);
  const all = { steps: [...l.steps, ...p.steps.map(s => ({ ...s, more: true }))], exercises: [...l.exercises, ...p.exercises.map((e, i) => ({ ...e, id: `${l.id}-p${i + 1}` }))] };
  return { ...l, ...all, sources: l.sources.includes('calculs') ? l.sources : [...l.sources, 'calculs'], minutes: l.minutes + Math.round((steps.length * 25 + exercises.length * 25) / 60) };
};

export const fiche = (id: string, theme: ThemeId, family: string, title: string, intro: string, sources: string[], steps: StepRow[], exercises: Draft[], safety?: string): Lesson => ({
  id, theme, family, title, intro, sources, safety, reviewed: false,
  minutes: Math.round((steps.length * 25 + exercises.length * 25) / 60) + 1,
  steps: steps.map(([t, text, why, fig, hl]) => ({ title: t, text, why, ...(fig?.startsWith('~') ? { live: fig.slice(1) as LiveName } : fig?.startsWith('=') ? { scene: fig.slice(1) } : { fig: fig as FigName | undefined, hl }) })),
  exercises: exercises.map((e, i) => ({ ...e, id: `${id}-${i + 1}` }) as Exercise),
});

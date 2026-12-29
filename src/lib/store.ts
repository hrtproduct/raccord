import { useEffect, useState } from 'preact/hooks';
import type { Card } from './review';
import { grade } from './review';
import type { Session } from './session';

export interface LessonState { step: number; phase: 'steps' | 'quiz'; session?: Session; best?: number; total?: number; at: number }
export type Mode = 'auto' | 'light' | 'dark';
export type Size = 'normal' | 'grand' | 'tres-grand';
export interface State {
  v: 1;
  lessons: Record<string, LessonState>;
  cards: Record<string, Card>;
  days: string[];
  answered: number;
  prefs: { mode: Mode; size: Size; locale?: string };
}

const KEY = 'raccord.v1';
export const emptyState = (): State => ({ v: 1, lessons: {}, cards: {}, days: [], answered: 0, prefs: { mode: 'auto', size: 'normal' } });

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const isNum = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);
const isStrs = (x: unknown): x is string[] => Array.isArray(x) && x.every(s => typeof s === 'string');

/** Relit une sauvegarde sans jamais faire confiance à son contenu : ce qui est abîmé est ignoré. */
export function parseState(raw: string | null): State {
  const s = emptyState();
  if (!raw) return s;
  let d: unknown;
  try { d = JSON.parse(raw); } catch { return s; }
  if (!isObj(d) || d.v !== 1) return s;
  if (isObj(d.lessons)) for (const [id, l] of Object.entries(d.lessons)) {
    if (!isObj(l) || !isNum(l.step)) continue;
    const o: LessonState = { step: Math.max(0, Math.floor(l.step)), phase: l.phase === 'quiz' ? 'quiz' : 'steps', at: isNum(l.at) ? l.at : 0 };
    if (isNum(l.best) && isNum(l.total) && l.total > 0) { o.best = l.best; o.total = l.total; }
    const q = l.session;
    if (isObj(q) && isStrs(q.queue) && isStrs(q.missed) && isNum(q.ok) && isNum(q.total))
      o.session = { queue: q.queue, missed: q.missed, ok: q.ok, total: q.total };
    s.lessons[id] = o;
  }
  if (isObj(d.cards)) for (const [id, c] of Object.entries(d.cards))
    if (isObj(c) && isNum(c.box) && isNum(c.due)) s.cards[id] = { box: c.box, due: c.due };
  if (isStrs(d.days)) s.days = d.days.slice(-90);
  if (isNum(d.answered)) s.answered = d.answered;
  if (isObj(d.prefs)) {
    const p = d.prefs;
    if (p.mode === 'light' || p.mode === 'dark') s.prefs.mode = p.mode;
    if (p.size === 'grand' || p.size === 'tres-grand') s.prefs.size = p.size;
    if (typeof p.locale === 'string') s.prefs.locale = p.locale;
  }
  return s;
}

const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
let state = parseState(read());
/** Faux quand le navigateur refuse d'enregistrer (navigation privée, stockage plein). */
export let canSave = true;
const listeners = new Set<() => void>();

export const getState = () => state;
export function update(fn: (s: State) => State) {
  state = fn(state);
  try { localStorage.setItem(KEY, JSON.stringify(state)); canSave = true; } catch { canSave = false; }
  listeners.forEach(l => l());
}
// Deux onglets ouverts : on reprend la dernière sauvegarde au lieu de l'écraser.
if (typeof window !== 'undefined') window.addEventListener('storage', e => {
  if (e.key === KEY) { state = parseState(e.newValue); listeners.forEach(l => l()); }
});

export function useStore(): State {
  const [, tick] = useState(0);
  useEffect(() => { const l = () => tick(n => n + 1); listeners.add(l); return () => { listeners.delete(l); }; }, []);
  return state;
}

export function localDay(now = Date.now()): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const saveLesson = (id: string, l: Partial<LessonState>) => update(s => ({
  ...s, lessons: { ...s.lessons, [id]: { ...(s.lessons[id] ?? { step: 0, phase: 'steps' }), ...l, at: Date.now() } },
}));

/** `first` : premier essai de la série. Les deuxièmes essais ne comptent pas comme une révision réussie. */
export const recordAnswer = (exId: string, correct: boolean, first: boolean) => update(s => {
  const cards = { ...s.cards };
  if (first || !correct) {
    const c = grade(cards[exId], correct, Date.now());
    if (c) cards[exId] = c; else delete cards[exId];
  }
  const day = localDay();
  return { ...s, cards, answered: s.answered + (first ? 1 : 0), days: s.days.includes(day) ? s.days : [...s.days, day].slice(-90) };
});

export const setPrefs = (p: Partial<State['prefs']>) => update(s => ({ ...s, prefs: { ...s.prefs, ...p } }));
export const resetProgress = () => update(s => ({ ...emptyState(), prefs: s.prefs }));

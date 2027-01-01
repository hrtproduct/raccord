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
  /** Fiches gardées en favoris. */
  fav: string[];
  notes: Record<string, string>;
  /** Réussites par question : nombre de fois juste du premier coup, et dernier jour. Sert à mesurer ce qui tient dans le temps. */
  known: Record<string, Known>;
  /** Pannes résolues : meilleure note sur 100 et nombre d'essais. */
  cases: Record<string, { best: number; tries: number; last?: string }>;
  /** Derniers examens blancs et test de départ. */
  exams: Exam[];
  /** Questions visées par semaine. 0 : pas d'objectif. */
  goal: number;
  /** Premières réponses par jour, pour l'objectif. */
  perDay: Record<string, number>;
  /** Gestes cochés avec un formateur. */
  hands: string[];
}
export interface Known { ok: number; day: string; first: string }
export interface Exam { kind: 'depart' | 'examen'; at: number; ok: number; total: number; themes: Record<string, [ok: number, total: number]> }

const KEY = 'raccord.v1';
export const emptyState = (): State => ({ v: 1, lessons: {}, cards: {}, days: [], answered: 0, prefs: { mode: 'auto', size: 'normal' }, fav: [], notes: {}, known: {}, cases: {}, exams: [], goal: 0, perDay: {}, hands: [] });
export const NOTE_MAX = 2000;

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
  if (isStrs(d.fav)) s.fav = [...new Set(d.fav)];
  if (isObj(d.notes)) for (const [id, x] of Object.entries(d.notes)) if (typeof x === 'string' && x) s.notes[id] = x.slice(0, NOTE_MAX);
  if (isObj(d.known)) for (const [id, k] of Object.entries(d.known)) if (isObj(k) && isNum(k.ok) && typeof k.day === 'string' && typeof k.first === 'string') s.known[id] = { ok: k.ok, day: k.day, first: k.first };
  if (isObj(d.cases)) for (const [id, c] of Object.entries(d.cases)) if (isObj(c) && isNum(c.best) && isNum(c.tries)) s.cases[id] = { best: c.best, tries: c.tries, ...(typeof c.last === 'string' && { last: c.last }) };
  if (Array.isArray(d.exams)) for (const e of d.exams.slice(-20)) if (isObj(e) && (e.kind === 'depart' || e.kind === 'examen') && isNum(e.at) && isNum(e.ok) && isNum(e.total) && e.total > 0 && isObj(e.themes)) {
    const themes: Exam['themes'] = {};
    for (const [k, v] of Object.entries(e.themes)) if (Array.isArray(v) && isNum(v[0]) && isNum(v[1]) && v[1] > 0) themes[k] = [v[0], v[1]];
    s.exams.push({ kind: e.kind, at: e.at, ok: e.ok, total: e.total, themes });
  }
  if (isNum(d.goal) && d.goal >= 0 && d.goal <= 500) s.goal = d.goal;
  if (isStrs(d.hands)) s.hands = [...new Set(d.hands)];
  if (isObj(d.perDay)) for (const [k, v] of Object.entries(d.perDay)) if (/^\d{4}-\d\d-\d\d$/.test(k) && isNum(v)) s.perDay[k] = v;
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
  const day = localDay(), known = { ...s.known }, k = known[exId];
  if (first) { if (correct) known[exId] = { ok: (k?.ok ?? 0) + 1, day, first: k?.first ?? day }; else delete known[exId]; }
  const perDay = first ? Object.fromEntries(Object.entries({ ...s.perDay, [day]: (s.perDay[day] ?? 0) + 1 }).sort().slice(-60)) : s.perDay;
  return { ...s, known, perDay, cards, answered: s.answered + (first ? 1 : 0), days: s.days.includes(day) ? s.days : [...s.days, day].slice(-90) };
});

export const toggleFav = (id: string) => update(s => ({ ...s, fav: s.fav.includes(id) ? s.fav.filter(x => x !== id) : [...s.fav, id] }));
export const saveNote = (id: string, text: string) => update(s => { const notes = { ...s.notes }; if (text.trim()) notes[id] = text.slice(0, NOTE_MAX); else delete notes[id]; return { ...s, notes }; });
export const saveCase = (id: string, total: number, cause: string) => update(s => ({ ...s, cases: { ...s.cases, [id]: { best: Math.max(s.cases[id]?.best ?? 0, total), tries: (s.cases[id]?.tries ?? 0) + 1, last: cause } } }));
export const saveExam = (e: Exam) => update(s => ({ ...s, exams: [...s.exams, e].slice(-20) }));
export const toggleHand = (id: string) => update(s => ({ ...s, hands: s.hands.includes(id) ? s.hands.filter(x => x !== id) : [...s.hands, id] }));
/** Copie de la progression, à garder soi-même. */
export const exportState = () => JSON.stringify(state);
/** Une copie doit être lisible et venir de Raccord. Sinon, rien ne change. */
export const readBackup = (raw: string): State | undefined => {
  try { const d: unknown = JSON.parse(raw); if (!isObj(d) || d.v !== 1 || !isObj(d.lessons)) return undefined; } catch { return undefined; }
  return parseState(raw);
};
export const restore = (s: State) => update(() => s);
export const setGoal = (goal: number) => update(s => ({ ...s, goal }));
export const setPrefs = (p: Partial<State['prefs']>) => update(s => ({ ...s, prefs: { ...s.prefs, ...p } }));
export const resetProgress = () => update(s => ({ ...emptyState(), prefs: s.prefs }));

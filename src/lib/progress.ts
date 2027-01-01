import type { Lesson } from './types';
import type { State } from './store';

export type Status = 'todo' | 'doing' | 'done';
export function statusOf(s: State, id: string): Status {
  const l = s.lessons[id];
  return !l ? 'todo' : l.best !== undefined ? 'done' : 'doing';
}
/**
 * Ce que l'application peut honnêtement dire d'une fiche :
 * lue → comprise (80 % du premier coup) → retenue (toutes les questions ou presque encore justes au moins 7 jours après la première réussite).
 * Le geste, lui, ne se valide qu'en atelier : aucun niveau ne le prétend.
 */
export type Level = 'none' | 'read' | 'understood' | 'kept';
export const PASS = 0.8;
const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
export function levelOf(s: State, l: Lesson): Level {
  const x = s.lessons[l.id];
  if (!x) return 'none';
  const n = l.exercises.length, known = l.exercises.map(e => s.known[e.id]).filter(k => !!k);
  if (known.filter(k => k.ok >= 2 && days(k.first, k.day) >= 7).length >= n * PASS) return 'kept';
  // Avant la version 0.7, seul le meilleur score était gardé : on continue de l'accepter.
  if (known.length >= n * PASS || (x.best !== undefined && x.total && x.best / x.total >= PASS)) return 'understood';
  return 'read';
}
/** Questions répondues sur les 7 derniers jours. */
export const weekCount = (s: State, today: string) => Object.entries(s.perDay).filter(([d]) => { const n = days(d, today); return n >= 0 && n < 7; }).reduce((a, [, n]) => a + n, 0);
/** Thèmes à travailler d'abord, du plus faible au plus solide, d'après le dernier test. */
export const weakest = (s: State) => { const e = s.exams[s.exams.length - 1]; return e ? Object.entries(e.themes).map(([id, [ok, n]]) => ({ id, rate: ok / n })).sort((a, b) => a.rate - b.rate) : []; };

/** La fiche à proposer en premier : celle en cours la plus récente, sinon la première jamais finie. */
export function nextLesson(s: State, lessons: Lesson[]): Lesson | undefined {
  const doing = lessons.filter(l => { const x = s.lessons[l.id]; return x && (x.best === undefined || x.session); })
    .sort((a, b) => s.lessons[b.id]!.at - s.lessons[a.id]!.at)[0];
  return doing ?? lessons.find(l => l.id === 'radiateur-remplacer' && statusOf(s, l.id) === 'todo') ?? lessons.find(l => statusOf(s, l.id) !== 'done');
}

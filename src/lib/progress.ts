import type { Lesson } from './types';
import type { State } from './store';

export type Status = 'todo' | 'doing' | 'done';
export function statusOf(s: State, id: string): Status {
  const l = s.lessons[id];
  return !l ? 'todo' : l.best !== undefined ? 'done' : 'doing';
}
/** La fiche à proposer en premier : celle en cours la plus récente, sinon la première jamais finie. */
export function nextLesson(s: State, lessons: Lesson[]): Lesson | undefined {
  const doing = lessons.filter(l => { const x = s.lessons[l.id]; return x && (x.best === undefined || x.session); })
    .sort((a, b) => s.lessons[b.id]!.at - s.lessons[a.id]!.at)[0];
  return doing ?? lessons.find(l => l.id === 'radiateur-remplacer' && statusOf(s, l.id) === 'todo') ?? lessons.find(l => statusOf(s, l.id) !== 'done');
}

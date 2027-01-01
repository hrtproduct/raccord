import { shuffle } from './session';
import type { Lesson, ThemeId } from './types';

/** Tire `per` questions dans chaque thème, une par fiche au plus tant que c'est possible. */
export function pickExam(lessons: Lesson[], themes: ThemeId[], per: number, random: () => number = Math.random): string[] {
  return themes.flatMap(t => {
    const mine = shuffle(lessons.filter(l => l.theme === t && l.exercises.length > 0), random), out: string[] = [];
    for (let round = 0; out.length < per && mine.length && round < 50; round++) for (const l of mine) {
      const left = l.exercises.filter(e => !out.includes(e.id));
      if (left.length && out.length < per) out.push(left[Math.floor(random() * left.length)]!.id);
    }
    return out;
  });
}
export function byTheme(lessons: Lesson[], ids: string[], missed: string[]): Record<string, [number, number]> {
  const out: Record<string, [number, number]> = {};
  for (const id of ids) {
    const t = lessons.find(l => l.exercises.some(e => e.id === id))?.theme;
    if (!t) continue;
    const [ok, n] = out[t] ?? [0, 0];
    out[t] = [ok + (missed.includes(id) ? 0 : 1), n + 1];
  }
  return out;
}

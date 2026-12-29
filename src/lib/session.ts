/** Une série de questions. Une question ratée revient une seule fois, à la fin. */
export interface Session { queue: string[]; missed: string[]; ok: number; total: number }

export const startSession = (ids: string[]): Session => ({ queue: [...ids], missed: [], ok: 0, total: ids.length });

export const isRetry = (s: Session) => s.queue[0] !== undefined && s.missed.includes(s.queue[0]);

export function answer(s: Session, correct: boolean): Session {
  const [id, ...rest] = s.queue;
  if (id === undefined) return s;
  if (isRetry(s)) return { ...s, queue: rest };
  return correct
    ? { ...s, queue: rest, ok: s.ok + 1 }
    : { ...s, queue: [...rest, id], missed: [...s.missed, id] };
}

export function shuffle<T>(list: readonly T[], random: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Mélange, en évitant de tomber sur l'ordre d'origine (sinon l'exercice est déjà résolu). */
export function shuffleDifferent<T>(list: readonly T[], random: () => number = Math.random): T[] {
  const a = shuffle(list, random);
  if (list.length > 1 && a.every((x, i) => x === list[i])) a.push(a.shift()!);
  return a;
}

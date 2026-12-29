/** Révision espacée : une erreur revient tout de suite, puis après 1, 3 et 7 jours. */
export interface Card { box: number; due: number }
const DELAYS = [0, 1, 3, 7];

export function dayStart(now: number, plusDays = 0): number {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + plusDays);
  return d.getTime();
}

/** Renvoie la nouvelle fiche, ou undefined si la question est acquise (ou n'a jamais été ratée). */
export function grade(card: Card | undefined, correct: boolean, now: number): Card | undefined {
  if (!correct) return { box: 0, due: now };
  if (!card) return undefined;
  if (card.due > now) return card;
  const box = card.box + 1;
  const delay = DELAYS[box];
  return delay === undefined ? undefined : { box, due: dayStart(now, delay) };
}

export const dueIds = (cards: Record<string, Card>, now: number) =>
  Object.entries(cards).filter(([, c]) => c.due <= now).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);

/** Exercices de calcul : tirage des valeurs, lecture de la réponse et tolérance. */
export const draw = (vars: Record<string, number[]>, random: () => number = Math.random): Record<string, number> =>
  Object.fromEntries(Object.entries(vars).map(([k, list]) => [k, list[Math.floor(random() * list.length)]!]));
export const show = (x: number, digits = 2) => x.toLocaleString('fr-FR', { maximumFractionDigits: digits });
export const fill = (s: string, v: Record<string, number>, r: number, digits: number) => s.replace(/\{(\w+)\}/g, (_, k: string) => k === 'r' ? show(r, digits) : show(v[k]!, 3));
/** Accepte la virgule, le point et les espaces. */
export function readNumber(text: string): number | undefined {
  const s = text.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.').replace('−', '-');
  return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : undefined;
}
/** Juste si l'écart reste dans la tolérance, ou dans l'arrondi demandé. */
export const within = (x: number, r: number, tol: number, digits: number) => Math.abs(x - r) <= Math.max(Math.abs(r) * tol, 0.5 * 10 ** -digits) + 1e-9;

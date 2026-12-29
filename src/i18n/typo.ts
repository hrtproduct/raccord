/** Typographie française : espace insécable avant ? ! : ; » et après «, pour ne pas couper la ligne là. */
export function typo<T>(x: T): T {
  if (typeof x === 'string') return x.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') as T;
  if (Array.isArray(x)) return x.map(typo) as T;
  if (typeof x === 'object' && x !== null) return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, typo(v)])) as T;
  return x;
}

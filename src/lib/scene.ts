/**
 * Écriture d'une bande dessinée d'étape : « disjoff:Couper > robinet:Vider | !gant:Gants larges ».
 * Signes entre deux dessins : > puis, < en arrière, + × = calculs, | côte à côte.
 * Devant un dessin : ! à éviter, ^ bon geste, # texte ou nombre à la place du dessin . Dans tout texte, * s'affiche ×, ~ s'affiche = et @ s'affiche +.
 */
export type Cell = { icon: string; text?: string; label: string; mark?: 'no' | 'ok' };
export type Scene = { cells: Cell[]; ops: string[] };

const tidy = (s: string) => s.replaceAll('*', ' × ').replaceAll('~', ' = ').replaceAll('@', ' + ').replaceAll('÷', ' ÷ ');

export function parseScene(s: string): Scene {
  const parts = s.split(/\s([><+×÷=|])\s/);
  const cells = parts.filter((_, i) => i % 2 === 0).map((raw): Cell => {
    const mark = raw[0] === '!' ? 'no' : raw[0] === '^' ? 'ok' : undefined;
    const body = mark ? raw.slice(1) : raw, i = body.indexOf(':');
    const head = i < 0 ? body : body.slice(0, i), label = i < 0 ? '' : tidy(body.slice(i + 1));
    return head[0] === '#' ? { icon: '', text: tidy(head.slice(1)), label, mark } : { icon: head, label, mark };
  });
  return { cells, ops: parts.filter((_, i) => i % 2 === 1) };
}

/** Coupe une étiquette en lignes, sans couper les mots. */
export function wrap(text: string, max: number): string[] {
  const out: string[] = [];
  for (const w of text.replace(/(\d) (?=°|cm|m\b|m³|mm|bar|litres|kg|minutes)/g, '$1\u00a0').split(' ')) {
    const last = out.length - 1;
    if (last >= 0 && `${out[last]} ${w}`.length <= max) out[last] += ` ${w}`; else out.push(w);
  }
  return out;
}

const GAP: Record<string, number> = { '|': 10 };
/** Place les dessins dans un cadre de 360 × 220. */
export function layout({ cells, ops }: Scene) {
  const gaps = ops.map(o => GAP[o] ?? 24), w = (352 - gaps.reduce((a, b) => a + b, 0)) / cells.length;
  const size = Math.min(w - 4, [150, 130, 100, 76][cells.length - 1] ?? 60);
  let x = 4;
  const boxes = cells.map((c, i) => { const b = { cx: x + w / 2, lines: wrap(c.label, Math.floor(w / 7.4)) }; x += w + (gaps[i] ?? 0); return b; });
  const lines = Math.max(...boxes.map(b => b.lines.length)), top = (220 - size - 14 - lines * 16) / 2;
  return { w, size, top, boxes, signs: ops.map((o, i) => ({ o, x: boxes[i]!.cx + w / 2 + gaps[i]! / 2, y: top + size / 2 })) };
}

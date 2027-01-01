import { layout, parseScene } from '../lib/scene';
import { t } from '../i18n';
import { pictos } from './pictos';

const WORDS = { '>': 'sceneThen', '<': 'sceneBack', '|': 'sceneAnd', '+': 'scenePlus', '×': 'sceneTimes', '÷': 'sceneBy', '=': 'sceneEq' } as const;

export function Strip({ value }: { value: string }) {
  const s = parseScene(value), { w, size, top, boxes, signs } = layout(s);
  const alt = s.cells.map((c, i) => `${i ? t(WORDS[s.ops[i - 1] as keyof typeof WORDS]) : ''}${c.mark ? t(c.mark === 'no' ? 'sceneNo' : 'sceneOk') : ''}${[c.text, c.label].filter(Boolean).join(', ')}`).join('');
  return (
    <svg class="fig" viewBox="0 0 360 220" role="img" aria-label={`${t('sceneIntro')}${alt}.`}>
      {s.cells.map((c, i) => {
        const { cx, lines } = boxes[i]!, z = c.text ? Math.min(34, w * 1.5 / c.text.length) : 0;
        return (
          <g key={i}>
            {c.text
              ? <text x={cx} y={top + size / 2 + z / 3} text-anchor="middle" style={`font-size:${z.toFixed(1)}px`}>{c.text}</text>
              : <g transform={`translate(${cx - size / 2} ${top}) scale(${size / 100})`} dangerouslySetInnerHTML={{ __html: pictos[c.icon] ?? '' }} />}
            {c.mark && <g transform={`translate(${cx + size / 2 - 8} ${top + 8})`}><circle class={c.mark} r="12" /><path class="badge" d={c.mark === 'ok' ? 'M-6 0l4 5 8-9' : 'M-5-5L5 5M5-5L-5 5'} /></g>}
            {lines.map((x, n) => <text key={n} x={cx} y={top + size + 18 + n * 16} text-anchor="middle">{x}</text>)}
          </g>
        );
      })}
      {signs.map(({ o, x, y }, i) => o === '|' ? <path key={i} class="line" opacity=".3" d={`M${x} 24v172`} />
        : o === '>' || o === '<' ? <path key={i} class="line" d={o === '>' ? `M${x - 9} ${y}h18m-7-7l7 7-7 7` : `M${x + 9} ${y}h-18m7-7l-7 7 7 7`} />
          : <text key={i} x={x} y={y + 8} text-anchor="middle" style="font-size:24px">{o}</text>)}
    </svg>
  );
}

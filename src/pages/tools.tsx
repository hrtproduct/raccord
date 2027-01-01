import { useState } from 'preact/hooks';
import { calculs, type Calc, type Outcome } from '../content/fr/calculs';
import { getContent, t } from '../i18n';
import { Icon } from '../ui/icons';

export function ToolList() {
  const { themes } = getContent();
  return <>
    <a class="back" href="#accueil"><Icon n="back" />{t('home')}</a>
    <h1>{t('toolsTitle')}</h1><p>{t('toolsIntro')}</p>
    {themes.map(x => { const mine = calculs.filter(k => k.theme === x.id); return mine.length > 0 && <section key={x.id} class={`c-${x.id}`}><h2 class="h">{x.title}</h2>
      <ul class="found">{mine.map(k => <li key={k.id}><a href={`#calcul-${k.id}`}><b>{k.title}</b><small>{k.use}</small></a></li>)}</ul></section>; })}
  </>;
}

type Read = { ok: true; out: Outcome } | { ok: false; why: string; key?: string };
/** Lit les cases, refuse ce qui est vide ou impossible, puis calcule. */
export function compute(calc: Calc, raw: Record<string, string>): Read {
  const v: Record<string, number> = {};
  for (const f of calc.fields) {
    const text = (raw[f.key] ?? '').trim().replace(',', '.').replace('−', '-'), x = Number(text);
    if (!text || !Number.isFinite(x)) return { ok: false, key: f.key, why: t('calcMissing', { x: f.label }) };
    if (x < f.min || x > f.max) return { ok: false, key: f.key, why: t('calcRange', { x: f.label, min: f.min.toLocaleString('fr-FR'), max: f.max.toLocaleString('fr-FR'), u: f.unit }) };
    v[f.key] = x;
  }
  try { return { ok: true, out: calc.run(v) }; } catch (e) { if (e instanceof RangeError) return { ok: false, why: t('calcImpossible') }; throw e; }
}

export function ToolPage({ calc }: { calc: Calc }) {
  const [raw, setRaw] = useState<Record<string, string>>(() => Object.fromEntries(calc.fields.map(f => [f.key, f.options ? String(f.value) : String(f.value).replace('.', ',')])));
  const r = compute(calc, raw), set = (k: string, x: string) => setRaw({ ...raw, [k]: x });
  const lesson = getContent().lessons.find(l => l.id === calc.lesson);
  return <div class={`c-${calc.theme}`}>
    <a class="back" href="#calculs"><Icon n="back" />{t('toolsTitle')}</a>
    <h1>{calc.title}</h1><p class="lead">{calc.use}</p>
    <div class="fields">{calc.fields.map(f => { const bad = !r.ok && r.key === f.key; return <div key={f.key}>
      <label class="field" for={`f-${f.key}`}>{f.label}{f.unit && ` (${f.unit})`}</label>
      {f.options ? <select id={`f-${f.key}`} value={raw[f.key]} onChange={e => set(f.key, e.currentTarget.value)}>{f.options.map(([x, label]) => <option key={x} value={String(x)}>{label}</option>)}</select>
        : <input id={`f-${f.key}`} type="text" inputMode={f.min < 0 ? 'text' : 'decimal'} autocomplete="off" value={raw[f.key]} aria-invalid={bad} aria-describedby={bad ? 'calc-msg' : undefined} onInput={e => set(f.key, e.currentTarget.value)} />}
    </div>; })}</div>
    <section class="panel" aria-labelledby="calc-r"><h2 id="calc-r">{t('calcResult')}</h2>
      <div id="calc-msg" role="status">{r.ok ? <p class="big">{r.out.result}</p> : <p class="ko-text">{r.why}</p>}</div>
      {r.ok && <p>{r.out.meaning}</p>}</section>
    <section class="panel"><h2>{t('calcHow')}</h2><p><b>{calc.formula}</b></p>{r.ok && <ol class="num">{r.out.steps.map(s => <li key={s}>{s}</li>)}</ol>}</section>
    <section class="panel"><h2>{t('calcLimits')}</h2><p>{calc.assume}</p><p>{calc.limits}</p></section>
    {lesson && <div class="stack"><a class="btn ghost" href={`#lecon-${lesson.id}`}>{t('calcLesson')}<small>{lesson.title}</small></a></div>}
  </div>;
}

import { useEffect, useRef, useState } from 'preact/hooks';
import { pannes } from '../content/fr/pannes';
import { act, findingOf, MAX, proofsFor, repair, score, startRun, type Case, type Kind, type Run } from '../lib/diag';
import { getState, saveCase, useStore } from '../lib/store';
import { shuffle } from '../lib/session';
import { getContent, t, type UiKey } from '../i18n';
import { Icon } from '../ui/icons';

export function CaseList() {
  const s = useStore(), { themes } = getContent();
  return <>
    <a class="back" href="#accueil"><Icon n="back" />{t('home')}</a>
    <h1>{t('casesTitle')}</h1><p>{t('casesIntro')}</p><p class="note">{t('casesPremise')}</p>
    {themes.map(x => { const mine = pannes.filter(c => c.theme === x.id); return mine.length > 0 && <section key={x.id} class={`c-${x.id}`}><h2 class="h">{x.title}</h2>
      <ul class="found">{mine.map(c => <li key={c.id}><a href={`#panne-${c.id}`}><b>{c.title}</b><small>{s.cases[c.id] ? t('caseBest', { n: s.cases[c.id]!.best }) : t('caseNew')}</small></a></li>)}</ul></section>; })}
  </>;
}

const GROUPS: [Kind, UiKey][] = [['q', 'caseAsk'], ['o', 'caseLook'], ['m', 'caseMeasure'], ['s', 'caseSafe'], ['x', 'caseWork']];
const PARTS: [keyof typeof MAX, UiKey][] = [['safety', 'scoreSafety'], ['reasoning', 'scoreReason'], ['relevance', 'scoreRelevance'], ['speed', 'scoreSpeed'], ['cost', 'scoreCost'], ['quality', 'scoreQuality']];

export function CasePage({ c }: { c: Case }) {
  const [run, setRun] = useState<Run>(() => startRun(c, Math.random, getState().cases[c.id]?.last));
  const [step, setStep] = useState<'look' | 'guess' | 'fix' | 'after' | 'end'>('look');
  const [mix, setMix] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (step !== 'look' || mix) { title.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); } }, [step, mix]);
  // Ordre des réponses tiré une fois par partie.
  const [orders, setOrders] = useState(() => order(c));
  const last = c.actions.find(a => a.id === run.done[run.done.length - 1]), minutes = c.actions.filter(a => run.done.includes(a.id)).reduce((s, a) => s + a.min, 0);
  const again = () => { setRun(startRun(c, Math.random, run.cause)); setOrders(order(c)); setStep('look'); setMix(mix + 1); };
  const head = <><a class="back" href="#pannes"><Icon n="back" />{t('casesTitle')}</a><p class="kind">{t('caseMinutes', { n: minutes })}</p></>;

  if (step === 'look') return <div class={`c-${c.theme}`}>{head}
    <h1 ref={title} tabIndex={-1}>{c.title}</h1><p class="lead">« {c.call} »</p>
    {!last && <p class="muted">{t('caseStart')}</p>}
    <p class="vh" role="status">{last && `${findingOf(last, run.cause)} ${run.faults.includes(last.id) ? t('caseDanger') : ''}`}</p>
    {GROUPS.map(([k, label]) => { const list = c.actions.filter(a => a.kind === k); return list.length > 0 && <section key={k}><h2 class="h">{t(label)}</h2><ul class="checks">{list.map(a => { const done = run.done.includes(a.id), bad = run.faults.includes(a.id); return <li key={a.id}>
      <button type="button" class={`choice ${done ? 'linked' : ''}`} aria-disabled={done} onClick={() => setRun(act(c, run, a.id))}><span>{a.label}</span><small>{t('caseMin', { n: a.min })}</small></button>
      {done && <p class={`finding ${a === last ? 'now' : ''}`}>{findingOf(a, run.cause)}{bad && <strong class="ko-text">{t('caseDanger')}</strong>}</p>}</li>; })}</ul></section>; })}
    <div class="actions"><button type="button" class="btn" onClick={() => setStep('guess')}>{t('caseReady')}</button></div>
  </div>;

  const pick = (q: string, options: [string, string][], go: (x: string) => void, note?: string) => <div class={`c-${c.theme}`}>{head}
    <h1 ref={title} tabIndex={-1}>{q}</h1>{note && <p class="note">{note}</p>}
    <div class="choices" role="group" aria-label={q}>{options.map(([k, label]) => <button key={k} type="button" class="choice" onClick={() => go(k)}><span>{label}</span></button>)}</div></div>;
  if (step === 'guess') return pick(t('caseGuess'), orders.causes.map(k => [k, c.causes[k]!.label]), guess => { setRun({ ...run, guess }); setStep('fix'); });
  if (step === 'fix') return pick(t('caseFix'), orders.fixes.map(k => [k, `${c.causes[k]!.fix} (${c.causes[k]!.cost} €)`]), fix => { setRun(repair(c, run, fix)); setStep('after'); }, t('caseFixNote'));
  if (step === 'after') return pick(t('caseAfter'), orders.after.map(x => [x, x]), after => { const r = { ...run, after }; setRun(r); saveCase(c.id, score(c, r).total, r.cause); setStep('end'); });

  const s = score(c, run), cause = c.causes[run.cause]!, missed = proofsFor(c, run.cause).filter(a => !run.done.includes(a.id)), lesson = getContent().lessons.find(l => l.id === c.lesson);
  return <div class={`c-${c.theme}`}>{head}
    <h1 ref={title} tabIndex={-1}>{t('caseScore', { n: s.total })}</h1>
    <p class={`verdict ${run.guess === run.cause ? 'good-text' : 'ko-text'}`}><Icon n={run.guess === run.cause ? 'check' : 'cross'} />{t(run.guess === run.cause ? 'caseRight' : 'caseWrong')}</p>
    {s.lucky && run.guess === run.cause && <p><b>{t('caseLucky')}</b></p>}
    <section class="panel"><h2>{cause.label}</h2><p>{cause.why}</p><p><b>{t('caseGoodFix')}</b> {cause.fix}.</p>{run.guess !== run.cause && c.causes[run.guess!]!.decoy && <p>{c.causes[run.guess!]!.why}</p>}<p>{c.after.why}</p></section>
    <section class="panel"><h2>{t('caseDetail')}</h2><ul class="points">{PARTS.map(([k, label]) => <li key={k}><span>{t(label)}</span><b>{s[k]} / {MAX[k]}</b></li>)}</ul>
      {run.faults.length > 0 && <p class="ko-text">{t('caseFaults')}</p>}{s.wasted > 0 && <p>{t('caseWasted', { n: s.wasted })}</p>}</section>
    {missed.length > 0 && <section class="panel"><h2>{t('caseMissed')}</h2><ul class="dots">{missed.map(a => <li key={a.id}><b>{a.label}</b> : {findingOf(a, run.cause)}</li>)}</ul></section>}
    <div class="stack"><button type="button" class="btn" onClick={again}>{t('caseAgain')}<small>{t('caseAgainNote')}</small></button>{lesson && <a class="btn ghost" href={`#lecon-${lesson.id}`}>{t('calcLesson')}<small>{lesson.title}</small></a>}<a class="btn ghost" href="#pannes">{t('caseOther')}</a></div>
    <p class="note">{t('caseNote')}</p>
  </div>;
}
const order = (c: Case) => ({ causes: shuffle(Object.keys(c.causes)), fixes: shuffle(Object.keys(c.causes)), after: shuffle([c.after.good, ...c.after.bad]) });

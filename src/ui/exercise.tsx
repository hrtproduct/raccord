import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Exercise } from '../lib/types';
import { shuffle, shuffleDifferent } from '../lib/session';
import { draw, fill, readNumber, show, within } from '../lib/number';
import { t } from '../i18n';
import { Icon } from './icons';
import { Listen } from './listen';

const TYPE = { qcm: 'typeQcm', vf: 'typeVf', devinette: 'typeRiddle', ordre: 'typeOrder', paires: 'typePairs', multi: 'typeMulti', nombre: 'typeNumber' } as const;

export function ExerciseCard({ ex, last, retry, back = true, onAnswer, onNext }: { ex: Exercise; /** La question ratée reviendra à la fin. */ back?: boolean; last: boolean; retry: boolean; onAnswer: (ok: boolean) => void; onNext: () => void }) {
  const [picked, setPicked] = useState<string>();
  const [order, setOrder] = useState<string[]>([]);
  const [left, setLeft] = useState<string>();
  const [links, setLinks] = useState<Record<string, string>>({});
  const [many, setMany] = useState<string[]>([]);
  const [typed, setTyped] = useState('');
  // Les valeurs d'un calcul sont tirées une fois, à l'affichage de la question.
  const num = useMemo(() => { if (ex.type !== 'nombre') return undefined; const v = draw(ex.vars), r = ex.calc(v); return { v, r, text: (s: string) => fill(s, v, r, ex.digits) }; }, [ex]);
  const ask = num ? num.text(ex.q) : ex.q;
  const [result, setResult] = useState<boolean>();
  const title = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const done = result !== undefined;

  useEffect(() => { title.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }, []);
  useEffect(() => { if (done) feedback.current?.scrollIntoView({ block: 'nearest' }); }, [done]);

  // L'ordre d'affichage est tiré une fois : il ne doit pas bouger pendant qu'on répond.
  const options = useMemo(() => {
    switch (ex.type) {
      case 'vf': return [t('yes'), t('no')];
      case 'ordre': return shuffleDifferent(ex.items);
      case 'paires': return shuffleDifferent(ex.pairs.map(p => p[1]));
      case 'nombre': return [];
      case 'multi': return shuffle([...ex.good, ...ex.bad]);
      default: return shuffle([ex.good, ...ex.bad]);
    }
  }, [ex]);

  const good = ex.type === 'vf' ? (ex.good ? t('yes') : t('no')) : ex.type === 'qcm' || ex.type === 'devinette' ? ex.good : undefined;
  const ready = ex.type === 'ordre' ? order.length === ex.items.length : ex.type === 'paires' ? Object.keys(links).length === ex.pairs.length : ex.type === 'multi' ? many.length > 0 : ex.type === 'nombre' ? readNumber(typed) !== undefined : picked !== undefined;

  const check = () => {
    if (!ready || done) return;
    const ok = ex.type === 'ordre' ? ex.items.every((x, i) => order[i] === x)
      : ex.type === 'paires' ? ex.pairs.every(([a, b]) => links[a] === b)
      : ex.type === 'multi' ? many.length === ex.good.length && ex.good.every(x => many.includes(x)) : ex.type === 'nombre' ? within(readNumber(typed)!, num!.r, ex.tol, ex.digits) : picked === good;
    setResult(ok);
    onAnswer(ok);
  };

  const link = (b: string) => {
    if (ex.type !== 'paires') return;
    const a = left ?? ex.pairs.find(([x]) => !links[x])?.[0];
    if (!a) return;
    const next = Object.fromEntries(Object.entries(links).filter(([, v]) => v !== b));
    next[a] = b;
    setLinks(next);
    setLeft(ex.pairs.find(([x]) => !next[x])?.[0]);
  };
  const activeLeft = ex.type === 'paires' ? left ?? ex.pairs.find(([x]) => !links[x])?.[0] : undefined;

  return (
    <div class="exercise">
      <p class="kind">{t(TYPE[ex.type])}</p>
      <h1 class="question" ref={title} tabIndex={-1}>{ask}</h1>
      {ex.type === 'devinette' && <ul class="clues">{ex.clues.map(c => <li key={c}>{c}</li>)}</ul>}
      <Listen text={[ask, ...(ex.type === 'devinette' ? ex.clues : []), ...(ex.type === 'paires' ? ex.pairs.map(p => p[0]) : []), ...options].join('. ')} />

      {good !== undefined && (
        <div class={`choices ${ex.type === 'vf' ? 'two' : ''}`} role="group" aria-label={ex.q}>
          {options.map(o => (
            <button key={o} type="button" class={`choice ${done && o === good ? 'good' : done && o === picked ? 'bad' : ''}`} aria-pressed={picked === o} disabled={done} onClick={() => setPicked(o)}>
              <span>{o}</span>{done && o === good ? <Icon n="check" /> : done && o === picked ? <Icon n="cross" /> : null}
            </button>
          ))}
        </div>
      )}

      {ex.type === 'multi' && (
        <div class="choices" role="group" aria-label={ex.q}>{options.map(o => { const right = ex.good.includes(o), mine = many.includes(o);
          return <button key={o} type="button" class={`choice ${done ? (right ? 'good' : mine ? 'bad' : '') : ''}`} aria-pressed={mine} disabled={done} onClick={() => setMany(mine ? many.filter(x => x !== o) : [...many, o])}>
            <span>{o}</span>{done && right ? <Icon n="check" /> : mine ? <Icon n={done ? 'cross' : 'check'} /> : null}{done && right && !mine && <em class="vh">{t('multiMissed')}</em>}</button>; })}</div>
      )}

      {ex.type === 'nombre' && <form onSubmit={e => { e.preventDefault(); check(); }}><label class="field" for="rep">{t('numberLabel', { u: ex.unit })}</label>
        <input id="rep" type="text" inputMode="decimal" autocomplete="off" disabled={done} value={typed} aria-describedby="rep-aide" onInput={e => setTyped(e.currentTarget.value)} /><p id="rep-aide" class="note">{t('numberHint')}</p></form>}

      {ex.type === 'ordre' && <>
        <h2 class="sub">{t('orderYours')}</h2>
        {order.length === 0 ? <p class="slot">{t('orderEmpty')}</p> : (
          <ol class="placed">{order.map((o, i) => (
            <li key={o}><button type="button" class={`choice ${done ? (ex.items[i] === o ? 'good' : 'bad') : ''}`} disabled={done} onClick={() => setOrder(order.filter(x => x !== o))}>
              <b>{i + 1}</b><span>{o}</span>{!done && <em class="vh">{t('orderRemove')}</em>}{!done ? <Icon n="cross" /> : <Icon n={ex.items[i] === o ? 'check' : 'cross'} />}
            </button></li>))}
          </ol>)}
        {!done && order.length < ex.items.length && <><h2 class="sub">{t('orderLeft')}</h2>
          <div class="choices">{options.filter(o => !order.includes(o)).map(o => <button key={o} type="button" class="choice" onClick={() => setOrder([...order, o])}><span>{o}</span></button>)}</div></>}
      </>}

      {ex.type === 'paires' && (
        <div class="pairs">
          <div role="group" aria-label={t('pairsLeft')}>{ex.pairs.map(([a, b], i) => (
            <button key={a} type="button" class={`choice ${done ? (links[a] === b ? 'good' : 'bad') : ''}`} aria-pressed={!done && activeLeft === a} disabled={done} onClick={() => setLeft(a)}>
              <span>{a}</span>{links[a] && <><b class="tag" aria-hidden="true">{i + 1}</b><em class="vh">{t('pairedWith', { b: links[a]! })}</em></>}
            </button>))}
          </div>
          <div role="group" aria-label={t('pairsRight')}>{options.map(o => {
            const i = ex.pairs.findIndex(([a]) => links[a] === o);
            return <button key={o} type="button" class={`choice ${i >= 0 ? 'linked' : ''}`} disabled={done} onClick={() => link(o)}>{i >= 0 && <b class="tag" aria-hidden="true">{i + 1}</b>}<span>{o}</span></button>;
          })}</div>
        </div>
      )}

      <div class={`feedback ${done ? (result ? 'ok' : 'ko') : ''}`} role="status" ref={feedback}>
        {done && <>
          <p class="verdict"><Icon n={result ? 'check' : 'cross'} />{t(result ? 'right' : 'wrong')}</p>
          {!result && good !== undefined && <p><b>{t('goodAnswer', { a: good })}</b></p>}
          {!result && ex.type === 'ordre' && <><p><b>{t('goodOrder')}</b></p><ol>{ex.items.map(i => <li key={i}>{i}</li>)}</ol></>}
          {!result && ex.type === 'paires' && <ul>{ex.pairs.map(([a, b]) => <li key={a}><b>{a}</b> → {b}</li>)}</ul>}
          {!result && ex.type === 'multi' && <><p><b>{t('goodAnswers')}</b></p><ul>{ex.good.map(x => <li key={x}>{x}</li>)}</ul></>}
          {!result && num && ex.type === 'nombre' && <p><b>{t('goodAnswer', { a: `${show(num.r, ex.digits)} ${ex.unit}` })}</b></p>}
          <p>{num ? num.text(ex.explain) : ex.explain}</p>
          {!result && !retry && back && <p>{t('wrongBack')}</p>}
        </>}
      </div>
      <div class="actions">
        {done ? <button type="button" class="btn" onClick={onNext}>{t(last ? 'finish' : 'continue')}</button>
          : <button type="button" class="btn" disabled={!ready} onClick={check}>{t('check')}</button>}
      </div>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Exercise } from '../lib/types';
import { shuffle, shuffleDifferent } from '../lib/session';
import { t } from '../i18n';
import { Icon } from './icons';
import { Listen } from './listen';

const TYPE = { qcm: 'typeQcm', vf: 'typeVf', devinette: 'typeRiddle', ordre: 'typeOrder', paires: 'typePairs' } as const;

export function ExerciseCard({ ex, last, retry, onAnswer, onNext }: { ex: Exercise; last: boolean; retry: boolean; onAnswer: (ok: boolean) => void; onNext: () => void }) {
  const [picked, setPicked] = useState<string>();
  const [order, setOrder] = useState<string[]>([]);
  const [left, setLeft] = useState<string>();
  const [links, setLinks] = useState<Record<string, string>>({});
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
      default: return shuffle([ex.good, ...ex.bad]);
    }
  }, [ex]);

  const good = ex.type === 'vf' ? (ex.good ? t('yes') : t('no')) : ex.type === 'qcm' || ex.type === 'devinette' ? ex.good : undefined;
  const ready = ex.type === 'ordre' ? order.length === ex.items.length : ex.type === 'paires' ? Object.keys(links).length === ex.pairs.length : picked !== undefined;

  const check = () => {
    if (!ready || done) return;
    const ok = ex.type === 'ordre' ? ex.items.every((x, i) => order[i] === x)
      : ex.type === 'paires' ? ex.pairs.every(([a, b]) => links[a] === b) : picked === good;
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
      <h1 class="question" ref={title} tabIndex={-1}>{ex.q}</h1>
      {ex.type === 'devinette' && <ul class="clues">{ex.clues.map(c => <li key={c}>{c}</li>)}</ul>}
      <Listen text={[ex.q, ...(ex.type === 'devinette' ? ex.clues : []), ...(ex.type === 'paires' ? ex.pairs.map(p => p[0]) : []), ...options].join('. ')} />

      {good !== undefined && (
        <div class={`choices ${ex.type === 'vf' ? 'two' : ''}`} role="group" aria-label={ex.q}>
          {options.map(o => (
            <button key={o} type="button" class={`choice ${done && o === good ? 'good' : done && o === picked ? 'bad' : ''}`} aria-pressed={picked === o} disabled={done} onClick={() => setPicked(o)}>
              <span>{o}</span>{done && o === good ? <Icon n="check" /> : done && o === picked ? <Icon n="cross" /> : null}
            </button>
          ))}
        </div>
      )}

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
          <p>{ex.explain}</p>
          {!result && !retry && <p>{t('wrongBack')}</p>}
        </>}
      </div>
      <div class="actions">
        {done ? <button type="button" class="btn" onClick={onNext}>{t(last ? 'finish' : 'continue')}</button>
          : <button type="button" class="btn" disabled={!ready} onClick={check}>{t('check')}</button>}
      </div>
    </div>
  );
}

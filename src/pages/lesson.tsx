import { useEffect, useRef, useState } from 'preact/hooks';
import type { Lesson } from '../lib/types';
import { getState, NOTE_MAX, recordAnswer, saveLesson, saveNote, toggleFav, useStore } from '../lib/store';
import { answer, isRetry, startSession, type Session } from '../lib/session';
import { avant } from '../content/fr/parcours';
import { levelOf, statusOf } from '../lib/progress';
import { getContent, t } from '../i18n';
import { ExerciseCard } from '../ui/exercise';
import { Figure } from '../ui/figures';
import { Strip } from '../ui/strip';
import { Live } from '../ui/live';
import { Icon } from '../ui/icons';
import { Listen } from '../ui/listen';
import { Pipe } from '../ui/pipe';

export function TopBar({ to, value, max, label }: { to: string; value: number; max: number; label: string }) {
  return <div class="topbar"><a class="round" href={to} aria-label={t('quitSaved')}><Icon n="close" /></a><Pipe value={value} max={max} label={label} /><span class="count" aria-hidden="true">{Math.min(value, max)}/{max}</span></div>;
}

/** Une série de questions, avec reprise possible. */
export function Quiz({ session, onChange, onEnd, exit, silent = false }: { session: Session; /** Examen : la correction reste, mais les questions ratées ne reviennent pas. */ silent?: boolean; onChange: (s: Session) => void; onEnd: (s: Session) => void; exit: string }) {
  const byId = new Map(getContent().lessons.flatMap(l => l.exercises).map(e => [e.id, e]));
  // `shown` reste sur la question en cours pendant qu'on lit la correction ; `session` est déjà enregistrée.
  const [shown, setShown] = useState(session);
  const [turn, setTurn] = useState(0);
  const ex = byId.get(shown.queue[0] ?? '');
  const retry = isRetry(shown);
  const seen = silent ? shown.total - shown.queue.length : shown.total - new Set(shown.queue).size + (retry ? 0 : shown.missed.filter(id => shown.queue.includes(id)).length);
  const last = session !== shown && session.queue.length === 0;
  if (!ex) return null;
  return <>
    <TopBar to={exit} value={retry ? shown.total : seen + 1} max={shown.total} label={retry ? t('retryTag') : t('questionOf', { i: seen + 1, n: shown.total })} />
    {retry && <p class="retry">{t('retryTag')}</p>}
    <ExerciseCard key={turn} ex={ex} last={last} retry={retry} back={!silent}
      onAnswer={ok => { recordAnswer(ex.id, ok, !retry); const next = answer(shown, ok); onChange(silent && !ok ? { ...next, queue: next.queue.slice(0, -1) } : next); }}
      onNext={() => { if (session.queue.length === 0) onEnd(session); else { setShown(session); setTurn(turn + 1); } }} />
  </>;
}

export function Result({ s, title, children }: { s: Session; title: string; children: preact.ComponentChildren }) {
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => { h.current?.focus(); window.scrollTo(0, 0); }, []);
  return (
    <section class="result">
      <svg class="tank" viewBox="0 0 120 140" aria-hidden="true">
        <rect class="t-body" x="20" y="14" width="80" height="112" rx="22" /><clipPath id="tank"><rect x="26" y="20" width="68" height="100" rx="17" /></clipPath>
        <g clip-path="url(#tank)"><path class="t-water" d={`M20 ${120 - (100 * s.ok) / s.total}q20-8 40 0t40 0V130H20z`} /></g><path class="t-pipe" d="M60 14V0M60 126v14" />
      </svg>
      <h1 ref={h} tabIndex={-1}>{title}</h1>
      <p class="score">{t('resultScore', { ok: s.ok, n: s.total })}</p>
      <p>{t(s.ok === s.total ? 'resultAll' : s.ok >= s.total * 0.8 ? 'resultSome' : 'resultLow')}</p>
      <div class="stack">{children}</div>
    </section>
  );
}

export function LessonPage({ lesson }: { lesson: Lesson }) {
  const saved = getState().lessons[lesson.id];
  const store = useStore(), fav = store.fav.includes(lesson.id);
  const known = new Set(lesson.exercises.map(e => e.id));
  const resumable = saved?.phase === 'quiz' && saved.session && saved.session.queue.length > 0 && saved.session.queue.every(id => known.has(id)) ? saved.session : undefined;
  const [view, setView] = useState<'intro' | 'steps' | 'quiz' | 'result'>(resumable ? 'quiz' : saved && saved.best === undefined && saved.step > 0 ? 'steps' : 'intro');
  const [i, setI] = useState(Math.min(saved?.step ?? 0, lesson.steps.length - 1));
  const [session, setSession] = useState<Session>(resumable ?? startSession(lesson.exercises.map(e => e.id)));
  const [run, setRun] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const { lessons, sources } = getContent();
  const exit = `#theme-${lesson.theme}`;
  const n = lesson.steps.length;

  useEffect(() => { if (view === 'steps') { title.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); } }, [i, view]);

  const go = (step: number) => { setI(step); setView('steps'); saveLesson(lesson.id, { step, phase: 'steps', session: undefined }); };
  const quiz = () => { const s = startSession(lesson.exercises.map(e => e.id)); setSession(s); setRun(run + 1); setView('quiz'); saveLesson(lesson.id, { phase: 'quiz', session: s }); };

  if (view === 'intro') {
    const first = (avant[lesson.id] ?? []).map(id => lessons.find(l => l.id === id)!).filter(l => { const v = levelOf(store, l); return v !== 'understood' && v !== 'kept'; });
    const st = statusOf(getState(), lesson.id);
    return (
      <article class="intro">
        <a class="back" href={exit}><Icon n="back" />{t('back')}</a>
        <p class="kind">{lesson.family} · {t('minutes', { n: lesson.minutes })}</p>
        <h1>{lesson.title}</h1>
        <p class="lead">{lesson.intro}</p>
        {lesson.safety && <aside class="safety"><h2><Icon n="warn" />{t('safetyTitle')}</h2><p>{lesson.safety}</p></aside>}
        {first.length > 0 && <div class="why"><h2>{t('beforeTitle')}</h2><ul>{first.map(l => <li key={l.id}><a href={`#lecon-${l.id}`}>{l.title}</a></li>)}</ul></div>}
        <div class="stack">
          <button type="button" class="btn" onClick={() => go(0)}>{t(lesson.safety ? 'understood' : st === 'done' ? 'restart' : 'start')}</button>
          <button type="button" class="btn ghost" onClick={quiz}>{t('onlyQuiz')}</button>
        </div>
        <button type="button" class="listen" aria-pressed={fav} onClick={() => toggleFav(lesson.id)}><Icon n="star" />{t(fav ? 'favRemove' : 'favAdd')}</button>
        <details open={!!store.notes[lesson.id]}><summary>{t('noteTitle')}</summary><label class="vh" for="note">{t('noteTitle')}</label><textarea id="note" rows={4} maxLength={NOTE_MAX} defaultValue={store.notes[lesson.id] ?? ''} onChange={e => saveNote(lesson.id, e.currentTarget.value)} /><p class="note">{t('noteHelp')}</p></details>
        {!lesson.reviewed && <p class="note">{t('notReviewed')}</p>}
        <details><summary>{t('sources')}</summary><ul>{lesson.sources.map(id => { const s = sources[id]!; return <li key={id}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}</li>; })}</ul></details>
      </article>
    );
  }
  if (view === 'steps') {
    const s = lesson.steps[i]!;
    return (
      <article class="step">
        <TopBar to={exit} value={i + 1} max={n} label={t('stepOf', { i: i + 1, n })} />
        {s.more && <p class="kind">{t('goFurther')}</p>}
        <h1 ref={title} tabIndex={-1}>{s.title}</h1>
        {s.fig && <Figure name={s.fig} hl={s.hl} />}{s.scene && <Strip value={s.scene} />}{s.live && <Live name={s.live} />}
        <p class="body">{s.text}</p>
        {s.why && <div class="why"><h2>{t('why')}</h2><p>{s.why}</p></div>}
        {s.tip && <div class="why"><h2>{t('tip')}</h2><p>{s.tip}</p></div>}
        <Listen text={`${s.title}. ${s.text} ${s.why ?? s.tip ?? ''}`} />
        <div class="actions two">
          <button type="button" class="btn ghost" onClick={() => (i ? go(i - 1) : setView('intro'))}>{t('previous')}</button>
          {i < n - 1 ? <button type="button" class="btn" onClick={() => go(i + 1)}>{t('next')}</button> : <button type="button" class="btn" onClick={quiz}>{t('toQuiz')}</button>}
        </div>
      </article>
    );
  }
  if (view === 'quiz') return (
    <Quiz key={run} session={session} exit={exit}
      onChange={s => {
        setSession(s);
        // La dernière réponse suffit à finir la fiche, même si on ferme avant l'écran de résultat.
        const best = getState().lessons[lesson.id]?.best;
        saveLesson(lesson.id, s.queue.length ? { phase: 'quiz', session: s } : { phase: 'steps', step: 0, session: undefined, best: Math.max(best ?? 0, s.ok), total: s.total });
      }}
      onEnd={() => setView('result')} />
  );
  const next = lessons[lessons.findIndex(l => l.id === lesson.id) + 1];
  return (
    <Result s={session} title={t('resultTitle')}>
      {next && <a class="btn" href={`#lecon-${next.id}`}>{t('nextLesson')}<small>{next.title}</small></a>}
      <a class="btn ghost" href={exit}>{t('backTheme')}</a>
    </Result>
  );
}

import { useMemo, useRef, useState } from 'preact/hooks';
import { canSave, exportState, localDay, readBackup, resetProgress, restore, type State, setGoal, setPrefs, useStore, type Mode, type Size } from '../lib/store';
import { dueIds } from '../lib/review';
import { shuffle, startSession, type Session } from '../lib/session';
import { levelOf, statusOf, weekCount } from '../lib/progress';
import type { Theme, ThemeId } from '../lib/types';
import { plain } from '../lib/search';
import { getContent, getLocale, LOCALES, setLocale, t } from '../i18n';
import { Icon } from '../ui/icons';
import { Pipe } from '../ui/pipe';
import { Quiz, Result } from './lesson';
import pkg from '../../package.json';

export function Review() {
  const s = useStore();
  const { lessons, themes } = getContent();
  const all = useMemo(() => new Set(lessons.flatMap(l => l.exercises.map(e => e.id))), [lessons]);
  const due = dueIds(s.cards, Date.now()).filter(id => all.has(id));
  const later = Object.keys(s.cards).filter(id => all.has(id)).length - due.length;
  const [picked, setPicked] = useState<ThemeId[]>(themes.map(x => x.id));
  const [session, setSession] = useState<Session>();
  const [over, setOver] = useState(false);

  if (session && over) return <Result s={session} title={t('resultMixTitle')}>
    <button type="button" class="btn" onClick={() => { setSession(undefined); setOver(false); }}>{t('again')}</button><a class="btn ghost" href="#accueil">{t('backHome')}</a>
  </Result>;
  if (session) return <Quiz session={session} exit="#accueil" onChange={setSession} onEnd={() => setOver(true)} />;

  const mix = () => setSession(startSession(shuffle(lessons.filter(l => picked.includes(l.theme)).flatMap(l => l.exercises.map(e => e.id))).slice(0, 10)));
  return <>
    <h1>{t('reviewTitle')}</h1>
    <section class="panel"><h2>{t('errorsTitle')}</h2>
      {due.length ? <><p>{t('toReview', { n: due.length })}</p><button type="button" class="btn" onClick={() => setSession(startSession(due.slice(0, 15)))}>{t('goReview')}</button></>
        : <p>{later ? t('errorsLater', { n: later }) : t('errorsNone')}</p>}
    </section>
    <section class="panel"><h2>{t('mixTitle')}</h2><p id="mix-help">{t('mixText')}</p>
      <div class="chips" role="group" aria-labelledby="mix-help">{themes.map(x => <button key={x.id} type="button" class={`chip c-${x.id}`} aria-pressed={picked.includes(x.id)}
        onClick={() => setPicked(picked.includes(x.id) ? picked.filter(p => p !== x.id) : [...picked, x.id])}><Icon n={picked.includes(x.id) ? 'check' : x.id} />{x.title}</button>)}</div>
      {!picked.length && <p role="status">{t('mixNone')}</p>}
      <button type="button" class="btn" disabled={!picked.length} onClick={mix}>{t('mixStart')}</button>
    </section>
  </>;
}


export function Glossary() {
  const [q, setQ] = useState('');
  const { terms, themes } = getContent();
  const found = useMemo(() => terms.filter(x => plain(`${x.term} ${x.def}`).includes(plain(q.trim())))
    .sort((a, b) => a.term.localeCompare(b.term, getLocale())), [q, terms]);
  return <>
    <h1>{t('glossaryTitle')}</h1>
    <label class="field" for="q">{t('glossarySearch')}</label>
    <input id="q" type="search" autocomplete="off" value={q} onInput={e => setQ(e.currentTarget.value)} />
    <p class="muted" role="status">{found.length ? t('glossaryCount', { n: found.length }) : t('glossaryNone', { q: q.trim() })}</p>
    <dl class="terms">{found.map(x => <div key={x.term}><dt>{x.term}<small class={`dot c-${x.theme}`}>{themes.find(y => y.id === x.theme)?.title}</small></dt><dd>{x.def}</dd></div>)}</dl>
  </>;
}

export function MemoPage({ theme }: { theme?: Theme }) {
  const list = getContent().memos.filter(m => !theme || m.theme === theme.id);
  return <>
    <a class="back" href={theme ? `#theme-${theme.id}` : '#accueil'}><Icon n="back" />{theme ? theme.title : t('home')}</a>
    <h1>{t('memoTitle')}</h1><p class="note">{t('memoWarn')}</p>
    {list.map(m => <div key={m.id} class={`memo c-${m.theme}`}><table><caption>{m.title}</caption>
      <thead><tr>{m.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{m.rows.map((r, i) => <tr key={i}>{r.map((c, j) => j ? <td key={j}>{c}</td> : <th key={j} scope="row">{c}</th>)}</tr>)}</tbody></table>
      {m.note && <p class="note">{m.note}</p>}</div>)}
    {theme && <div class="stack"><a class="btn ghost" href="#memo">{t('memoAll')}</a></div>}
  </>;
}

export function Progress() {
  const s = useStore();
  const { lessons, themes } = getContent();
  const done = lessons.filter(l => statusOf(s, l.id) === 'done').length;
  return <>
    <h1>{t('progressTitle')}</h1>
    {s.answered === 0 && done === 0 ? <><p>{t('progressEmpty')}</p><a class="btn" href="#accueil">{t('backHome')}</a></> : <>
      <ul class="stats">
        <li><b>{done}</b>{t('statLessons', { n: lessons.length })}</li><li><b>{s.answered}</b>{t('statAnswers', { n: s.answered })}</li><li><b>{s.days.length}</b>{t('statDays', { n: s.days.length })}</li>
      </ul>
      <h2 class="h">{t('levelsTitle')}</h2>
      <ul class="points">{(['read', 'understood', 'kept'] as const).map(k => <li key={k}><span><b>{t(k === 'read' ? 'levelRead' : k === 'understood' ? 'levelUnderstood' : 'levelKept')}</b><small>{t(k === 'read' ? 'levelReadWhat' : k === 'understood' ? 'levelUnderstoodWhat' : 'levelKeptWhat')}</small></span><b>{lessons.filter(l => levelOf(s, l) === k).length}</b></li>)}</ul>
      <p class="note">{t('levelHands')}</p>
      <h2 class="h">{t('goalTitle')}</h2>
      <div class="chips" role="group" aria-label={t('goalTitle')}>{[0, 20, 50, 100].map(g => <button key={g} type="button" class="chip c-plomberie" aria-pressed={s.goal === g} onClick={() => setGoal(g)}>{g ? t('goalN', { n: g }) : t('goalNone')}</button>)}</div>
      {s.goal > 0 && <><p>{t('goalNow', { n: weekCount(s, localDay()), g: s.goal })}</p><Pipe value={Math.min(s.goal, weekCount(s, localDay()))} max={s.goal} label={t('goalNow', { n: weekCount(s, localDay()), g: s.goal })} /></>}
      <h2 class="h">{t('byTheme')}</h2>
      <ul class="bars">{themes.map(x => { const m = lessons.filter(l => l.theme === x.id), d = m.filter(l => statusOf(s, l.id) === 'done').length;
        return <li key={x.id} class={`c-${x.id}`}><a href={`#theme-${x.id}`}>{x.title}</a><span>{d}/{m.length}</span><Pipe value={d} max={m.length} label={t('lessonsDone', { n: m.length, done: d })} /></li>; })}</ul>
    </>}
  </>;
}

function Choice<T extends string>({ name, legend, value, options, onPick }: { name: string; legend: string; value: T; options: [T, string][]; onPick: (v: T) => void }) {
  return <fieldset class="panel"><legend>{legend}</legend><div class="radios">{options.map(([v, label]) =>
    <label key={v}><input type="radio" name={name} value={v} checked={value === v} onChange={() => onPick(v)} /><span>{label}</span></label>)}</div></fieldset>;
}

export function Settings() {
  const { prefs } = useStore();
  const dialog = useRef<HTMLDialogElement>(null);
  const [cleared, setCleared] = useState(false);
  const ask = useRef<HTMLDialogElement>(null), [copy, setCopy] = useState<State>(), [told, setTold] = useState('');
  const save = () => {
    const url = URL.createObjectURL(new Blob([exportState()], { type: 'application/json' })), a = document.createElement('a');
    a.href = url; a.download = `raccord-${localDay()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const load = async (input: HTMLInputElement) => {
    const f = input.files?.[0]; if (!f) return;
    const s = f.size < 5e6 ? readBackup(await f.text()) : undefined; input.value = ''; setCopy(s); setTold(s ? '' : t('backupBad')); if (s) ask.current?.showModal();
  };
  const langs = Object.entries(LOCALES);
  return <>
    <h1>{t('settingsTitle')}</h1>
    <Choice<Mode> name="mode" legend={t('mode')} value={prefs.mode} options={[['auto', t('modeAuto')], ['light', t('modeLight')], ['dark', t('modeDark')]]} onPick={mode => setPrefs({ mode })} />
    <Choice<Size> name="size" legend={t('size')} value={prefs.size} options={[['normal', t('sizeNormal')], ['grand', t('sizeBig')], ['tres-grand', t('sizeHuge')]]} onPick={size => setPrefs({ size })} />
    <Choice<string> name="lang" legend={t('language')} value={getLocale()} options={langs.map(([id, l]) => [id, `${l.flag} ${l.name}`])} onPick={async id => { await setLocale(id); setPrefs({ locale: id }); }} />
    {langs.length === 1 && <p class="muted">{t('languageSoon')}</p>}
    <section class="panel"><h2>{t('backupTitle')}</h2><p>{t('backupText')}</p>
      <button type="button" class="btn ghost" onClick={save}>{t('backupSave')}</button>
      <label class="field" for="copie">{t('backupLoad')}</label><input id="copie" type="file" accept=".json,application/json" onChange={e => void load(e.currentTarget)} />
      <p role="status">{told}</p></section>
    <section class="panel"><h2>{t('data')}</h2><p>{t('dataText')}</p>
      <button type="button" class="btn danger" onClick={() => { setCleared(false); dialog.current?.showModal(); }}>{t('reset')}</button>
      <p role="status">{cleared && t('resetDone')}</p></section>
    <p><a href="#apropos">{t('about')}</a></p>
    <dialog ref={ask} aria-labelledby="dlg-c"><h2 id="dlg-c">{t('backupAsk')}</h2><p>{t('backupAskText', { n: Object.keys(copy?.lessons ?? {}).length })}</p>
      <div class="stack"><button type="button" class="btn" onClick={() => ask.current?.close()}>{t('cancel')}</button>
        <button type="button" class="btn danger" onClick={() => { if (copy) restore(copy); ask.current?.close(); setTold(t('backupOk')); }}>{t('backupYes')}</button></div></dialog>
    <dialog ref={dialog} aria-labelledby="dlg-t"><h2 id="dlg-t">{t('resetConfirm')}</h2><p>{t('resetText')}</p>
      <div class="stack"><button type="button" class="btn" onClick={() => dialog.current?.close()}>{t('cancel')}</button>
        <button type="button" class="btn danger" onClick={() => { resetProgress(); dialog.current?.close(); setCleared(true); }}>{t('resetYes')}</button></div></dialog>
  </>;
}

export function About() {
  return <>
    <h1>{t('aboutTitle')}</h1><p class="lead">{t('aboutWhat')}</p>
    <h2>{t('aboutSafetyTitle')}</h2><p>{t('aboutSafety')}</p><p>{t('notReviewed')}</p>
    <h2>{t('aboutPrivacyTitle')}</h2><p>{t('aboutPrivacy')}</p>
    <h2>{t('aboutSources')}</h2><ul class="src">{Object.values(getContent().sources).map(s => <li key={s.title}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}</li>)}</ul>
    <p class="muted">{t('aboutVersion', { v: pkg.version })}</p>
  </>;
}

export const NoSave = () => { useStore(); return canSave ? null : <p class="banner" role="alert">{t('noSave')}</p>; };

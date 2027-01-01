import { useState } from 'preact/hooks';
import { saveExam, useStore } from '../lib/store';
import { startSession, type Session } from '../lib/session';
import { byTheme, pickExam } from '../lib/exam';
import { getContent, getLocale, t } from '../i18n';
import { Icon } from '../ui/icons';
import { Pipe } from '../ui/pipe';
import { Quiz, Result } from './lesson';

export function ExamPage({ kind }: { kind: 'depart' | 'examen' }) {
  const s = useStore(), { lessons, themes } = getContent(), per = kind === 'depart' ? 2 : 6;
  const [ids, setIds] = useState<string[]>([]), [session, setSession] = useState<Session>(), [over, setOver] = useState(false);
  const start = () => { const x = pickExam(lessons, themes.map(y => y.id), per); setIds(x); setSession(startSession(x)); setOver(false); };
  const past = s.exams.filter(e => e.kind === kind).slice(-5).reverse();
  if (session && !over) return <Quiz session={session} exit="#accueil" silent onChange={setSession} onEnd={x => { saveExam({ kind, at: Date.now(), ok: x.ok, total: x.total, themes: byTheme(lessons, ids, x.missed) }); setOver(true); }} />;
  if (session) {
    const rows = Object.entries(byTheme(lessons, ids, session.missed)).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]);
    return <><Result s={session} title={t(kind === 'depart' ? 'startDone' : 'examDone')}>
      <a class="btn" href={`#theme-${rows[0]![0]}`}>{t('examWork')}<small>{themes.find(x => x.id === rows[0]![0])?.title}</small></a><button type="button" class="btn ghost" onClick={start}>{t('again')}</button></Result>
      <h2 class="h">{t('byTheme')}</h2><ul class="bars">{rows.map(([id, [ok, n]]) => <li key={id} class={`c-${id}`}><a href={`#theme-${id}`}>{themes.find(x => x.id === id)?.title}</a><span>{ok}/{n}</span><Pipe value={ok} max={n} label={t('resultScore', { ok, n })} /></li>)}</ul>
      <p class="note">{t('examLimit')}</p></>;
  }
  return <>
    <a class="back" href="#accueil"><Icon n="back" />{t('home')}</a>
    <h1>{t(kind === 'depart' ? 'startTitle' : 'examTitle')}</h1><p class="lead">{t(kind === 'depart' ? 'startText' : 'examText', { n: per * themes.length })}</p>
    <div class="stack"><button type="button" class="btn" onClick={start}>{t('start')}</button></div>
    {past.length > 0 && <><h2 class="h">{t('examPast')}</h2><ul class="found">{past.map(e => <li key={e.at}><div><b>{t('resultScore', { ok: e.ok, n: e.total })}</b><small>{new Date(e.at).toLocaleDateString(getLocale(), { day: 'numeric', month: 'long' })}</small></div></li>)}</ul></>}
    <p class="note">{t('examLimit')}</p>
  </>;
}

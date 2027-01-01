import { useMemo, useState } from 'preact/hooks';
import { useStore } from '../lib/store';
import { dueIds } from '../lib/review';
import { levelOf, nextLesson, statusOf, weakest } from '../lib/progress';
import { getContent, t } from '../i18n';
import { Icon } from '../ui/icons';
import { Pipe } from '../ui/pipe';
import { Scene } from '../ui/scene';
import { plain } from '../lib/search';
import type { Theme } from '../lib/types';

function Found({ q }: { q: string }) {
  const { lessons, terms, memos, themes } = getContent();
  const { ls, ts, ms } = useMemo(() => {
    const words = plain(q).split(/\s+/).filter(Boolean);
    const has = (x: string) => { const p = plain(x); return words.every(w => p.includes(w)); };
    const inTitle = lessons.filter(l => has(l.title));
    return {
      ls: [...inTitle, ...lessons.filter(l => !inTitle.includes(l) && has([l.title, l.family, l.intro, ...l.steps.flatMap(s => [s.title, s.text, s.why ?? s.tip ?? ''])].join(' ')))],
      ts: terms.filter(x => has(`${x.term} ${x.def}`)), ms: memos.filter(m => has([m.title, ...m.head, ...m.rows.flat()].join(' '))),
    };
  }, [q, lessons, terms, memos]);
  const n = ls.length + ts.length + ms.length;
  const name = (id: string) => themes.find(x => x.id === id)?.title;
  return <>
    <p class="muted" role="status">{n ? t('searchCount', { n }) : t('searchNone', { q })}</p>
    {ls.length > 0 && <><h2 class="h">{t('foundLessons')}</h2><ul class="found">{ls.map(l => <li key={l.id}><a href={`#lecon-${l.id}`}><b>{l.title}</b><small>{name(l.theme)} · {l.family}</small></a></li>)}</ul></>}
    {ms.length > 0 && <><h2 class="h">{t('foundMemos')}</h2><ul class="found">{ms.map(m => <li key={m.id}><a href={`#memo-${m.theme}`}><b>{m.title}</b><small>{t('memoTitle')} · {name(m.theme)}</small></a></li>)}</ul></>}
    {ts.length > 0 && <><h2 class="h">{t('foundTerms')}</h2><ul class="found">{ts.map(x => <li key={x.term}><div><b>{x.term}</b><span>{x.def}</span></div></li>)}</ul></>}
  </>;
}

export function Home() {
  const [q, setQ] = useState('');
  const s = useStore();
  const { themes, lessons } = getContent();
  const next = nextLesson(s, lessons);
  const st = next && s.lessons[next.id];
  const low = weakest(s)[0], weak = low && low.rate < 0.8 ? themes.find(x => x.id === low.id) : undefined;
  const favs = lessons.filter(l => s.fav.includes(l.id));
  const due = dueIds(s.cards, Date.now()).length;
  return <>
    <section class="hero">
      <div><h1>{t('homeTitle')}</h1>
        {next && <a class="cta" href={`#lecon-${next.id}`}>
          <small>{!st ? t('startHere') : st.phase === 'quiz' ? `${t('resume')} · ${t('resumeQuiz')}` : `${t('resume')} · ${t('resumeStep', { i: st.step + 1, n: next.steps.length })}`}</small>
          <b>{next.title}</b><span>{t('minutes', { n: next.minutes })}</span>
        </a>}
        {due > 0 && <a class="due" href="#reviser"><Icon n="review" />{t('toReview', { n: due })}</a>}
      </div>
      <Scene />
    </section>
    <div class="search"><label class="field" for="tout">{t('searchAll')}</label>
      <input id="tout" type="search" autocomplete="off" aria-describedby="tout-aide" value={q} onInput={e => setQ(e.currentTarget.value)} />
      <p id="tout-aide" class="note">{t('searchHint')}</p>
      {q.trim().length > 1 && <Found q={q.trim()} />}</div>
    <ul class="tools">
      <li><a href="#pannes"><Icon n="search" /><b>{t('casesTitle')}</b><small>{t('casesText')}</small></a></li>
      <li><a href="#calculs"><Icon n="calc" /><b>{t('toolsTitle')}</b><small>{t('toolsText')}</small></a></li>
      <li><a href="#depart"><Icon n="target" /><b>{t('startTitle')}</b><small>{t('startShort')}</small></a></li>
      <li><a href="#examen"><Icon n="memo" /><b>{t('examTitle')}</b><small>{t('examShort')}</small></a></li>
      <li><a href="#oral"><Icon n="sound" /><b>{t('oralTitle')}</b><small>{t('oralShort')}</small></a></li>
      <li><a href="#atelier"><Icon n="check" /><b>{t('handsTitle')}</b><small>{t('handsShort')}</small></a></li>
    </ul>
    {weak && <p class="advice">{t('advice')} <a href={`#theme-${weak.id}`}>{weak.title}</a></p>}
    {favs.length > 0 && <><h2 class="h">{t('favTitle')}</h2><ul class="found">{favs.map(l => <li key={l.id}><a href={`#lecon-${l.id}`}><b>{l.title}</b><small>{l.family}</small></a></li>)}</ul></>}
    <h2 class="h">{t('themes')}</h2>
    <ul class="themes">
      {themes.map(th => {
        const mine = lessons.filter(l => l.theme === th.id);
        const done = mine.filter(l => statusOf(s, l.id) === 'done').length;
        return <li key={th.id}><a class={`theme c-${th.id}`} href={`#theme-${th.id}`}>
          <span class="disc"><Icon n={th.id} /></span>
          <span class="txt"><b>{th.title}</b><small>{th.blurb}</small><Pipe value={done} max={mine.length} label={t('lessonsDone', { n: mine.length, done })} /></span>
        </a></li>;
      })}
      <li><a class="theme c-bases" href="#memo"><span class="disc"><Icon n="memo" /></span><span class="txt"><b>{t('memoTitle')}</b><small>{t('memoText')}</small></span></a></li>
    </ul>
  </>;
}

export function ThemePage({ theme }: { theme: Theme }) {
  const s = useStore();
  const mine = getContent().lessons.filter(l => l.theme === theme.id);
  const done = mine.filter(l => statusOf(s, l.id) === 'done').length;
  return (
    <div class={`c-${theme.id}`}>
      <a class="back" href="#accueil"><Icon n="back" />{t('home')}</a>
      <header class="theme-head"><span class="disc"><Icon n={theme.id} /></span><div><h1>{theme.title}</h1><p>{t('lessonsDone', { n: mine.length, done })}</p></div></header>
      {getContent().memos.some(m => m.theme === theme.id) && <p><a class="back" href={`#memo-${theme.id}`}><Icon n="memo" />{t('memoTitle')}</a></p>}
      {theme.families.map(f => <section key={f}><h2 class="h">{f}</h2>
        <ol class="line-list">{mine.filter(l => l.family === f).map(l => {
          const x = statusOf(s, l.id), b = s.lessons[l.id];
          return <li key={l.id} class={x}><a href={`#lecon-${l.id}`}><span class="valve">{x === 'done' && <Icon n="check" />}</span>
            <span class="txt"><b>{l.title}</b><small>{t('minutes', { n: l.minutes })} · {x === 'done' ? `${t(levelOf(s, l) === 'kept' ? 'levelKept' : levelOf(s, l) === 'understood' ? 'levelUnderstood' : 'levelRead')} · ${t('bestScore', { ok: b!.best!, n: b!.total! })}` : t(x)}</small></span></a></li>;
        })}</ol></section>)}
    </div>
  );
}

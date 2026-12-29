import { useStore } from '../lib/store';
import { dueIds } from '../lib/review';
import { nextLesson, statusOf } from '../lib/progress';
import { getContent, t } from '../i18n';
import { Icon } from '../ui/icons';
import { Pipe } from '../ui/pipe';
import { Scene } from '../ui/scene';
import type { Theme } from '../lib/types';

export function Home() {
  const s = useStore();
  const { themes, lessons } = getContent();
  const next = nextLesson(s, lessons);
  const st = next && s.lessons[next.id];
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
    </ul>
  </>;
}

export function ThemePage({ theme }: { theme: Theme }) {
  const s = useStore();
  const mine = getContent().lessons.filter(l => l.theme === theme.id);
  const families = [...new Set(mine.map(l => l.family))];
  const done = mine.filter(l => statusOf(s, l.id) === 'done').length;
  return (
    <div class={`c-${theme.id}`}>
      <a class="back" href="#accueil"><Icon n="back" />{t('home')}</a>
      <header class="theme-head"><span class="disc"><Icon n={theme.id} /></span><div><h1>{theme.title}</h1><p>{t('lessonsDone', { n: mine.length, done })}</p></div></header>
      {families.map(f => <section key={f}><h2 class="h">{f}</h2>
        <ol class="line-list">{mine.filter(l => l.family === f).map(l => {
          const x = statusOf(s, l.id), b = s.lessons[l.id];
          return <li key={l.id} class={x}><a href={`#lecon-${l.id}`}><span class="valve">{x === 'done' && <Icon n="check" />}</span>
            <span class="txt"><b>{l.title}</b><small>{t('minutes', { n: l.minutes })} · {x === 'done' ? t('bestScore', { ok: b!.best!, n: b!.total! }) : t(x)}</small></span></a></li>;
        })}</ol></section>)}
    </div>
  );
}

import '@fontsource-variable/lexend/wght.css';
import './styles.css';
import { Component, render, type ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { getContent, pickLocale, setLocale, t, type UiKey } from './i18n';
import { getState, useStore } from './lib/store';
import { Icon } from './ui/icons';
import { Home, ThemePage } from './pages/home';
import { LessonPage } from './pages/lesson';
import { ToolList, ToolPage } from './pages/tools';
import { calculs } from './content/fr/calculs';
import { CaseList, CasePage } from './pages/cases';
import { ExamPage } from './pages/exam';
import { Oral, Workshop } from './pages/practice';
import { pannes } from './content/fr/pannes';
import { About, Glossary, MemoPage, NoSave, Progress, Review, Settings } from './pages/others';

const NAV: [string, string, UiKey][] = [['accueil', 'home', 'home'], ['reviser', 'review', 'review'], ['lexique', 'glossary', 'glossary'], ['progres', 'progress', 'progress']];
const read = () => decodeURIComponent(location.hash.slice(1)) || 'accueil';

function route(r: string): { title: string; view: ComponentChildren; focus?: boolean } {
  const { themes, lessons } = getContent();
  if (r.startsWith('theme-')) { const x = themes.find(y => y.id === r.slice(6)); if (x) return { title: x.title, view: <ThemePage theme={x} /> }; }
  if (r.startsWith('memo-')) { const x = themes.find(y => y.id === r.slice(5)); if (x) return { title: `${t('memoTitle')} · ${x.title}`, view: <MemoPage theme={x} /> }; }
  if (r.startsWith('lecon-')) { const x = lessons.find(y => y.id === r.slice(6)); if (x) return { title: x.title, view: <LessonPage key={x.id} lesson={x} />, focus: true }; }
  if (r.startsWith('calcul-')) { const x = calculs.find(y => y.id === r.slice(7)); if (x) return { title: x.title, view: <ToolPage key={x.id} calc={x} /> }; }
  if (r.startsWith('panne-')) { const x = pannes.find(y => y.id === r.slice(6)); if (x) return { title: x.title, view: <CasePage key={x.id} c={x} /> }; }
  switch (r) {
    case 'pannes': return { title: t('casesTitle'), view: <CaseList /> };
    case 'depart': return { title: t('startTitle'), view: <ExamPage key={r} kind="depart" /> };
    case 'examen': return { title: t('examTitle'), view: <ExamPage key={r} kind="examen" /> };
    case 'oral': return { title: t('oralTitle'), view: <Oral /> };
    case 'atelier': return { title: t('handsTitle'), view: <Workshop /> };
    case 'calculs': return { title: t('toolsTitle'), view: <ToolList /> };
    case 'accueil': return { title: t('home'), view: <Home /> };
    case 'reviser': return { title: t('review'), view: <Review /> };
    case 'memo': return { title: t('memoTitle'), view: <MemoPage /> };
    case 'lexique': return { title: t('glossary'), view: <Glossary /> };
    case 'progres': return { title: t('progress'), view: <Progress /> };
    case 'reglages': return { title: t('settings'), view: <Settings /> };
    case 'apropos': return { title: t('about'), view: <About /> };
  }
  return { title: t('notFoundTitle'), view: <><h1>{t('notFoundTitle')}</h1><p>{t('notFoundText')}</p><a class="btn" href="#accueil">{t('backHome')}</a></> };
}

class Guard extends Component<{ children: ComponentChildren }, { broken: boolean }> {
  override state = { broken: false };
  override componentDidCatch(e: unknown) { console.error(e); this.setState({ broken: true }); }
  override render() {
    return this.state.broken
      ? <div role="alert"><h1>{t('crashTitle')}</h1><p>{t('crashText')}</p><button type="button" class="btn" onClick={() => location.reload()}>{t('reload')}</button></div>
      : this.props.children;
  }
}

function App() {
  const { prefs } = useStore();
  const [r, setR] = useState(read);
  const [online, setOnline] = useState(navigator.onLine);
  const [fresh, setFresh] = useState(false);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const { title, view, focus } = route(r);

  useEffect(() => {
    const h = () => { if (location.hash !== '#contenu') setR(read()); };
    const n = () => setOnline(navigator.onLine);
    const u = () => setFresh(true);
    addEventListener('raccord-maj', u); addEventListener('hashchange', h); addEventListener('online', n); addEventListener('offline', n);
    return () => { removeEventListener('raccord-maj', u); removeEventListener('hashchange', h); removeEventListener('online', n); removeEventListener('offline', n); };
  }, []);
  useEffect(() => {
    document.title = t('metaTitle', { page: title });
    if (first.current) first.current = false;
    else { main.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }, [r]);
  useEffect(() => { const d = document.documentElement.dataset; d.mode = prefs.mode; d.size = prefs.size; }, [prefs.mode, prefs.size]);

  return <>
    <a class="skip" href="#contenu" onClick={e => { e.preventDefault(); main.current?.focus(); }}>{t('skip')}</a>
    <header class={`bar ${focus ? 'quiet' : ''}`}>
      <a class="brand" href="#accueil"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 11h9a8 8 0 0 1 8 8v9" /><path class="n" d="M2 6v10M16 27h10" /></svg>{t('appName')}</a>
      <nav aria-label={t('navLabel')}>{NAV.map(([id, icon, k]) => <a key={id} href={`#${id}`} aria-current={r === id ? 'page' : undefined}><Icon n={icon} />{t(k)}</a>)}</nav>
      <a class="round" href="#reglages" aria-label={t('settings')} aria-current={r === 'reglages' ? 'page' : undefined}><Icon n="settings" /></a>
    </header>
    {!online && <p class="banner" role="status">{t('offline')}</p>}
    <div role="status">{fresh && <p class="banner">{t('updateReady')} <button type="button" class="btn ghost" onClick={() => location.reload()}>{t('updateNow')}</button></p>}</div>
    <NoSave />
    <main id="contenu" ref={main} tabIndex={-1} class={focus ? 'narrow' : r === 'accueil' ? '' : 'mid'}><Guard key={r}>{view}</Guard></main>
  </>;
}

void setLocale(pickLocale(getState().prefs.locale, navigator.languages)).then(() => render(<App />, document.getElementById('app')!));

if (import.meta.env.PROD && 'serviceWorker' in navigator && !document.documentElement.dataset.single) {
  const sw = navigator.serviceWorker;
  // Au premier passage, l'application se met en réserve : ce n'est pas une mise à jour.
  // Une autre application du même compte peut aussi contrôler la page : elle ne compte pas.
  let known = sw.controller?.scriptURL === new URL('./sw.js', location.href).href;
  sw.addEventListener('controllerchange', () => { if (known) dispatchEvent(new Event('raccord-maj')); known = true; });
  addEventListener('load', () => {
    sw.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
      // Une application installée reste ouverte des jours : on cherche une nouvelle version à chaque retour dessus.
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => { /* hors connexion */ }); });
    }).catch(e => console.warn('Hors connexion indisponible', e));
  });
}

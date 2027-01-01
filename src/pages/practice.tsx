import { useState } from 'preact/hooks';
import { toggleHand, useStore } from '../lib/store';
import { shuffle } from '../lib/session';
import { gestes, oral } from '../content/fr/parcours';
import { getContent, t } from '../i18n';
import { Icon } from '../ui/icons';

/** Gestes validés avec un formateur : c'est l'apprenti qui coche, l'application ne juge pas. */
export function Workshop() {
  const s = useStore(), { themes } = getContent();
  return <>
    <a class="back" href="#accueil"><Icon n="back" />{t('home')}</a>
    <h1>{t('handsTitle')}</h1><p class="lead">{t('handsText')}</p>
    <p role="status">{t('handsCount', { n: gestes.filter(g => s.hands.includes(g.id)).length, g: gestes.length })}</p>
    {themes.filter(x => gestes.some(g => g.theme === x.id)).map(x => <section key={x.id}><h2 class="h">{x.title}</h2>
      <ul class="hands">{gestes.filter(g => g.theme === x.id).map(g => <li key={g.id}><label><input type="checkbox" checked={s.hands.includes(g.id)} onChange={() => toggleHand(g.id)} /><span>{g.text}</span></label></li>)}</ul></section>)}
    <p class="note">{t('handsNote')}</p>
  </>;
}

export function Oral() {
  const [list, setList] = useState(() => shuffle(oral)), [i, setI] = useState(0), [open, setOpen] = useState(false);
  const x = list[i]!;
  const next = () => { setOpen(false); if (i + 1 < list.length) setI(i + 1); else { setList(shuffle(oral)); setI(0); } };
  return <>
    <a class="back" href="#accueil"><Icon n="back" />{t('home')}</a>
    <h1>{t('oralTitle')}</h1><p>{t('oralText')}</p>
    <section class="panel" aria-live="polite"><h2>{x.q}</h2>
      {open && <><p>{t('oralPoints')}</p><ul>{x.points.map(p => <li key={p}>{p}</li>)}</ul><p><a href={`#lecon-${x.lesson}`}>{t('calcLesson')}</a></p></>}
    </section>
    <div class="stack">{open ? <button type="button" class="btn" onClick={next}>{t('oralNext')}</button> : <button type="button" class="btn" onClick={() => setOpen(true)}>{t('oralShow')}</button>}</div>
    <p class="note">{t('oralNote')}</p>
  </>;
}

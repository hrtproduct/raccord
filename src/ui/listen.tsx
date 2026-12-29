import { useEffect, useState } from 'preact/hooks';
import { getLocale, t } from '../i18n';
import { Icon } from './icons';

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : undefined;
const hasVoice = () => !!synth?.getVoices().some(v => v.lang.toLowerCase().startsWith(getLocale()));

/** Lecture à voix haute. Le bouton n'apparaît que si l'appareil a une voix dans la langue affichée. */
export function Listen({ text }: { text: string }) {
  const [able, setAble] = useState(hasVoice);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setAble(hasVoice());
    synth?.addEventListener?.('voiceschanged', f);
    return () => synth?.removeEventListener?.('voiceschanged', f);
  }, []);
  useEffect(() => () => { synth?.cancel(); setOn(false); }, [text]);
  if (!synth || !able) return null;
  const toggle = () => {
    synth.cancel();
    if (on) return setOn(false);
    const u = new SpeechSynthesisUtterance(text);
    u.lang = getLocale(); u.rate = 0.95;
    u.onend = u.onerror = () => setOn(false);
    synth.speak(u);
    setOn(true);
  };
  return <button type="button" class="listen" onClick={toggle}><Icon n={on ? 'stop' : 'sound'} />{t(on ? 'stopListen' : 'listen')}</button>;
}

import type { Content } from '../lib/types';
import { ui as frUi } from './fr';
import { content as frContent } from '../content/fr';

export type UiKey = keyof typeof frUi;
type Entry = string | { one: string; other: string };
export type Ui = Record<UiKey, Entry>;
export interface Pack { ui: Ui; content: Content }

/**
 * Pour ajouter une langue : créer src/i18n/xx.ts et src/content/xx/, puis une ligne ici
 * avec un import() pour que la langue ne soit téléchargée que si elle est choisie.
 */
export const LOCALES: Record<string, { name: string; flag: string; dir: 'ltr' | 'rtl'; load: () => Promise<Pack> }> = {
  fr: { name: 'Français', flag: '🇫🇷', dir: 'ltr', load: async () => frPack },
};
export const FALLBACK = 'fr';

const frPack: Pack = { ui: frUi, content: frContent };
let pack = frPack;
let locale = FALLBACK;

export function pickLocale(saved: string | undefined, wanted: readonly string[]): string {
  const all = [saved, ...wanted].filter((x): x is string => !!x).map(x => x.toLowerCase().split('-')[0]!);
  return all.find(x => x in LOCALES) ?? FALLBACK;
}

export async function setLocale(id: string) {
  const l = LOCALES[id] ?? LOCALES[FALLBACK]!;
  pack = await l.load();
  locale = id in LOCALES ? id : FALLBACK;
  document.documentElement.lang = locale;
  document.documentElement.dir = l.dir;
}

export const getLocale = () => locale;
export const getContent = () => pack.content;

export function t(key: UiKey, vars: Record<string, string | number> = {}): string {
  const e: Entry = pack.ui[key] ?? frUi[key];
  const s = typeof e === 'string' ? e : new Intl.PluralRules(locale).select(Number(vars.n)) === 'one' ? e.one : e.other;
  return s.replace(/\{(\w+)\}/g, (_, k: string) => {
    const v = vars[k];
    return typeof v === 'number' ? new Intl.NumberFormat(locale).format(v) : v ?? '';
  });
}

export type ThemeId = 'plomberie' | 'chauffage' | 'electricite' | 'pac' | 'clim' | 'ventilation' | 'bases';
export type FigName =
  | 'tubes' | 'brasure' | 'evacuation' | 'receveur' | 'radiateur' | 'circuit' | 'chaudiere'
  | 'ventouse' | 'mano' | 'volumes' | 'tableau' | 'cycle' | 'pac' | 'split'
  | 'ballon' | 'wc' | 'plancher' | 'vmc' | 'pression' | 'symboles' | 'melange' | 'solaire'
  | 'formes' | 'outilsCintrage' | 'cote90' | 'geste90' | 'defauts' | 'coteBaio' | 'gesteBaio' | 'coteGendarme' | 'gesteGendarme'
  | 'etanche' | 'sertir' | 'glissement' | 'dudgeon' | 'robinets' | 'colliers' | 'chevilles' | 'porter' | 'cles' | 'plan' | 'reseaux' | 'gaz' | 'bornes' | 'poele' | 'cuisine' | 'relevage' | 'surpresseur' | 'adoucisseur' | 'doubleFlux' | 'batiSupport' | 'baignoire' | 'filetages' | 'prepaCuivre' | 'epi'
  | 'pluie' | 'autresEaux' | 'energies' | 'rendement' | 'condensation' | 'eauElec' | 'triangle' | 'courants' | 'pacTaille' | 'pacEau' | 'prg' | 'fluideGestes' | 'amiante' | 'plomb' | 'feu' | 'secours' | 'chantier' | 'client' | 'regles' | 'anglais' | 'ordres' | 'alertes';

export interface Step {
  title: string;
  text: string;
  /** Pourquoi on le fait : aide à retenir. */
  why?: string;
  /** Conseil ou information, quand ce n'est pas une raison. Dans les fiches, on l'écrit à la place du pourquoi en commençant par « + ». */
  tip?: string;
  fig?: FigName;
  /** Bande de petits dessins propre à l'étape (voir lib/scene.ts). Dans les fiches courtes, on l'écrit à la place de `fig` en commençant par « = ». */
  scene?: string;
  /** Repères du schéma à mettre en avant. */
  hl?: string[];
}

interface Base { id: string; q: string; explain: string }
/** `good` est la bonne réponse, `bad` les mauvaises ; l'ordre est mélangé à l'affichage. */
export interface Qcm extends Base { type: 'qcm'; good: string; bad: string[] }
export interface TrueFalse extends Base { type: 'vf'; good: boolean }
export interface Riddle extends Base { type: 'devinette'; clues: string[]; good: string; bad: string[] }
/** `items` est écrit dans le bon ordre. */
export interface Order extends Base { type: 'ordre'; items: string[] }
export interface Pairs extends Base { type: 'paires'; pairs: [string, string][] }
export type Exercise = Qcm | TrueFalse | Riddle | Order | Pairs;

export interface Lesson {
  id: string;
  theme: ThemeId;
  family: string;
  title: string;
  intro: string;
  minutes: number;
  /** Danger ou limite légale, affiché avant de commencer. */
  safety?: string;
  steps: Step[];
  exercises: Exercise[];
  sources: string[];
  /** Vrai seulement après relecture par un professionnel. */
  reviewed: boolean;
}

/** `families` donne l'ordre des rubriques. */
export interface Theme { id: ThemeId; title: string; blurb: string; families: string[] }
export interface Memo { id: string; theme: ThemeId; title: string; head: string[]; rows: string[][]; note?: string }
export interface Term { term: string; def: string; theme: ThemeId }
export interface Source { title: string; url?: string }
export interface Fig { alt: string; labels: Record<string, string> }

export interface Content {
  themes: Theme[];
  lessons: Lesson[];
  terms: Term[];
  memos: Memo[];
  sources: Record<string, Source>;
  figs: Record<FigName, Fig>;
}

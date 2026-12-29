import { describe, expect, it } from 'vitest';
import { answer, isRetry, shuffleDifferent, startSession } from '../src/lib/session';
import { dayStart, dueIds, grade } from '../src/lib/review';
import { emptyState, parseState } from '../src/lib/store';
import { nextLesson } from '../src/lib/progress';
import { pickLocale, t } from '../src/i18n';
import { content } from '../src/content/fr';

describe('série de questions', () => {
  it('compte les réussites du premier coup', () => {
    let s = startSession(['a', 'b']);
    s = answer(s, true); s = answer(s, true);
    expect(s).toMatchObject({ queue: [], ok: 2, total: 2 });
  });
  it('fait revenir une erreur une seule fois, sans gonfler le score', () => {
    let s = answer(startSession(['a', 'b']), false);
    expect(s.queue).toEqual(['b', 'a']);
    s = answer(s, true); expect(isRetry(s)).toBe(true);
    expect(answer(s, true)).toMatchObject({ queue: [], ok: 1 });
    expect(answer(s, false)).toMatchObject({ queue: [], ok: 1 });
  });
  it('ignore une réponse quand la série est vide', () => { const s = startSession([]); expect(answer(s, true)).toBe(s); });
  it('ne montre jamais un ordre déjà résolu', () => {
    for (let i = 0; i < 300; i++) expect(shuffleDifferent([1, 2, 3])).not.toEqual([1, 2, 3]);
    expect(shuffleDifferent([1, 2, 3], () => 0.9999)).not.toEqual([1, 2, 3]);
    expect(shuffleDifferent([1])).toEqual([1]);
  });
});

describe('révision espacée', () => {
  const now = new Date(2026, 2, 28, 15).getTime(); // veille du changement d'heure en France
  it('revient tout de suite, puis après 1, 3, 7 jours, puis disparaît', () => {
    let c = grade(undefined, false, now)!; let at = now;
    expect(dueIds({ x: c }, now)).toEqual(['x']);
    for (const d of [1, 3, 7]) { c = grade(c, true, at)!; expect(c.due).toBe(dayStart(at, d)); expect(dueIds({ x: c }, at)).toEqual([]); at = c.due; }
    expect(grade(c, true, at)).toBeUndefined();
  });
  it('ne fait pas avancer une question avant sa date', () => { const c = { box: 1, due: now + 9e7 }; expect(grade(c, true, now)).toBe(c); });
  it('repart à zéro après une nouvelle erreur', () => expect(grade({ box: 3, due: 0 }, false, now)).toEqual({ box: 0, due: now }));
  it('ne crée rien pour une réussite', () => expect(grade(undefined, true, now)).toBeUndefined());
});

describe('sauvegarde', () => {
  it('survit à des données absentes ou abîmées', () => {
    for (const x of [null, '', '{', '[]', '3', 'null', '{"v":2}', '{"v":1,"lessons":[],"cards":7,"days":[1],"prefs":"x"}']) expect(parseState(x)).toEqual(emptyState());
  });
  it('garde ce qui est valide et jette le reste', () => {
    const s = parseState(JSON.stringify({ v: 1, lessons: { a: { step: 2, phase: 'quiz', at: 1, best: 3, total: 5 }, b: { step: 'x' } }, cards: { c: { box: 1, due: 5 }, d: { box: null } }, prefs: { mode: 'dark', size: '<script>' } }));
    expect(s.lessons).toEqual({ a: { step: 2, phase: 'quiz', at: 1, best: 3, total: 5 } });
    expect(s.cards).toEqual({ c: { box: 1, due: 5 } }); expect(s.prefs).toEqual({ mode: 'dark', size: 'normal' });
  });
  it('relit exactement ce qui a été écrit', () => {
    const s = { ...emptyState(), answered: 4, days: ['2026-01-02'], lessons: { a: { step: 0, phase: 'quiz' as const, at: 2, session: startSession(['x', 'y']) } } };
    expect(parseState(JSON.stringify(s))).toEqual(s);
  });
});

describe('langue et accueil', () => {
  it('choisit la langue sauvegardée, sinon celle du navigateur, sinon le français', () => {
    expect(pickLocale(undefined, ['fr-CA'])).toBe('fr'); expect(pickLocale('zz', ['pl'])).toBe('fr');
  });
  it('accorde les pluriels', () => { expect(t('toReview', { n: 1 })).toBe('1 question à revoir'); expect(t('toReview', { n: 3 })).toBe('3 questions à revoir'); });
  it('propose le radiateur au départ, puis la fiche en cours', () => {
    expect(nextLesson(emptyState(), content.lessons)?.id).toBe('radiateur-remplacer');
    expect(nextLesson({ ...emptyState(), lessons: { evacuations: { step: 1, phase: 'steps', at: 1 } } }, content.lessons)?.id).toBe('evacuations');
  });
  it('ne propose rien quand tout est fini', () => {
    const lessons = Object.fromEntries(content.lessons.map(l => [l.id, { step: 0, phase: 'steps' as const, at: 1, best: 1, total: 1 }]));
    expect(nextLesson({ ...emptyState(), lessons }, content.lessons)).toBeUndefined();
  });
});

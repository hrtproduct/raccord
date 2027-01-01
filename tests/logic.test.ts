import { describe, expect, it } from 'vitest';
import { answer, isRetry, shuffleDifferent, startSession } from '../src/lib/session';
import { dayStart, dueIds, grade } from '../src/lib/review';
import { emptyState, parseState, readBackup } from '../src/lib/store';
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
  it('refuse une copie qui ne vient pas de Raccord', () => {
    for (const x of ['', '{}', '[]', 'abc', '{"v":2,"lessons":{}}', '{"v":1}']) expect(readBackup(x), x).toBeUndefined();
    const s = { ...emptyState(), hands: ['g-vat'], notes: { a: 'x' } }; expect(readBackup(JSON.stringify(s))).toEqual(s);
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

import { levelOf, weakest, weekCount } from '../src/lib/progress';
import { byTheme, pickExam } from '../src/lib/exam';
import { draw, fill, readNumber, within } from '../src/lib/number';

describe('suite 0.7 : maîtrise, examen, calculs et sauvegarde', () => {
  const l = content.lessons.find(x => x.id === 'vase-expansion')!, ids = l.exercises.map(e => e.id);
  const base = (known: object, best?: number) => ({ ...emptyState(), known: known as never, lessons: { [l.id]: { step: 0, phase: 'steps' as const, at: 1, ...(best !== undefined && { best, total: ids.length }) } } });
  const k = (ok: number, first: string, day: string, n = ids.length) => Object.fromEntries(ids.slice(0, n).map(id => [id, { ok, first, day }]));
  it('distingue lue, comprise et retenue', () => {
    expect(levelOf(emptyState(), l)).toBe('none'); expect(levelOf(base({}, 2), l)).toBe('read'); expect(levelOf(base({}, ids.length), l)).toBe('understood');
    expect(levelOf(base(k(2, '2026-03-01', '2026-03-03')), l)).toBe('understood'); expect(levelOf(base(k(2, '2026-03-01', '2026-03-08')), l)).toBe('kept');
    expect(levelOf(base(k(1, '2026-03-01', '2026-03-08')), l)).toBe('understood'); expect(levelOf(base(k(2, '2026-03-01', '2026-03-20', 3)), l)).toBe('read');
  });
  it('relit une ancienne sauvegarde sans rien perdre', () => {
    const old = '{"v":1,"lessons":{"vase":{"step":2,"phase":"steps","at":5,"best":3,"total":4}},"cards":{"a":{"box":1,"due":9}},"days":["2026-01-02"],"answered":12,"prefs":{"mode":"dark","size":"grand"}}', s = parseState(old);
    expect(s.lessons.vase).toEqual({ step: 2, phase: 'steps', at: 5, best: 3, total: 4 }); expect(s.cards.a).toEqual({ box: 1, due: 9 }); expect(s.answered).toBe(12); expect(s.prefs.mode).toBe('dark'); expect(s.fav).toEqual([]); expect(s.goal).toBe(0);
  });
  it('relit les nouvelles données et jette ce qui est abîmé', () => {
    const good = { ...emptyState(), fav: ['a'], notes: { a: 'bonjour' }, known: { q: { ok: 2, day: '2026-03-08', first: '2026-03-01' } }, cases: { c: { best: 90, tries: 2, last: 'air' } }, exams: [{ kind: 'examen' as const, at: 3, ok: 4, total: 6, themes: { bases: [1, 2] as [number, number] } }], goal: 50, perDay: { '2026-03-08': 4 } };
    expect(parseState(JSON.stringify(good))).toEqual(good);
    expect(parseState('{"v":1,"fav":[1],"notes":{"a":5},"known":{"q":3},"cases":{"c":{"best":"x"}},"exams":[{"kind":"z"},4],"goal":-3,"perDay":{"hier":2}}')).toEqual(emptyState());
  });
  it('examen : le bon nombre, sans doublon, et le bilan par thème', () => {
    const themes = content.themes.map(t => t.id), e = pickExam(content.lessons, themes, 6);
    expect(e.length).toBe(42); expect(new Set(e).size).toBe(42);
    const b = byTheme(content.lessons, e, [e[0]!]); expect(Object.values(b).reduce((a, x) => a + x[1], 0)).toBe(42); expect(b[themes[0]!]).toEqual([5, 6]);
    expect(weakest({ ...emptyState(), exams: [{ kind: 'examen', at: 1, ok: 41, total: 42, themes: b }] })[0]!.id).toBe(themes[0]);
  });
  it('compte la semaine glissante', () => expect(weekCount({ ...emptyState(), perDay: { '2026-03-01': 5, '2026-03-02': 3, '2026-03-08': 4 } }, '2026-03-08')).toBe(7));
  it('lit un nombre écrit à la française', () => { expect(readNumber('1 200,5')).toBe(1200.5); expect(readNumber('0.8')).toBe(0.8); for (const x of ['', 'abc', '1,2,3', '5 bar']) expect(readNumber(x)).toBeUndefined(); });
  it('accepte un arrondi, refuse une erreur', () => { expect(within(8.3, 8.33, 0.03, 1)).toBe(true); expect(within(9, 8.33, 0.03, 1)).toBe(false); });
  it('chaque calcul à trous donne un résultat possible, pour toutes les valeurs', () => {
    for (const e of content.lessons.flatMap(x => x.exercises)) if (e.type === 'nombre') {
      let all: Record<string, number>[] = [{}]; for (const [key, list] of Object.entries(e.vars)) all = all.flatMap(o => list.map(v => ({ ...o, [key]: v })));
      for (const v of all) { const r = e.calc(v); expect(Number.isFinite(r) && r > 0, `${e.id} ${JSON.stringify(v)}`).toBe(true); expect(fill(e.q + e.explain, v, r, e.digits), e.id).not.toMatch(/[{}]|NaN|undefined/); }
      expect(e.explain, e.id).toContain('{r}'); expect(Object.keys(draw(e.vars)).sort()).toEqual(Object.keys(e.vars).sort());
    }
  });
});

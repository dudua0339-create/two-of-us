import { describe, expect, it } from 'vitest';
import { case001 as C } from '../src/content/case001';
import { reduce, type Action } from '../src/engine/reducer';
import { newGame, type GameState } from '../src/engine/state';
import { dimmedFor, questionStatus, visibleEvidence } from '../src/engine/selectors';
import type { Slot } from '../src/content/types';

let clock = 1_000_000;
const now = () => (clock += 1000);

type Act = Action extends infer A ? (A extends Action ? Omit<A, 'now'> & { now?: number } : never) : never;

function play(s: GameState, ...acts: Array<Act | Act[]>): GameState {
  acts = acts.flat() as Act[];
  for (const a of acts as Act[]) s = reduce(C, s, { ...a, now: a.now ?? now() } as Action);
  return s;
}
const ex = (slot: Slot, hotspot: string) => ({ type: 'examine' as const, slot, hotspot });
const ask = (slot: Slot, question: string) => ({ type: 'ask' as const, slot, question });
const send = (slot: Slot, evidence: string) => ({ type: 'send' as const, slot, evidence });
const CLAIM: Record<string, string> = { c_time: 'L_TIME', c_route: 'L_ROUTE', c_light: 'L_LIGHT', c_shift: 'L_SHIFT', c_window: 'L_TIME' };
/** Pin each piece under the board question (kept as one helper so the scenarios read as before). */
function link(slot: Slot, claim: string, evidence: string[]) {
  return evidence.map((e) => ({ type: 'pin' as const, slot, link: CLAIM[claim], evidence: e }));
}


function start(difficulty: 'medium' | 'hard' = 'medium') {
  let s = newGame('case001', difficulty, now());
  s = play(s, { type: 'join', cid: 'a' }, { type: 'join', cid: 'b' });
  return play(s, { type: 'ready', slot: 'p1', value: true }, { type: 'ready', slot: 'p2', value: true });
}

/** Reach chapter 5 with a typical cooperative route. */
function toChapter5(difficulty: 'medium' | 'hard' = 'medium') {
  let s = start(difficulty);
  expect(s.chapter).toBe(1);
  s = play(s, ex('p1', 'h_watch'), ex('p2', 'h_shelf'), ex('p2', 'h_floor'), ex('p1', 'h_desk_staff'));
  s = play(s, link('p2', 'c_time', ['E02', 'E05A']));
  expect(s.chapter).toBe(2);
  s = play(s, ask('p1', 'm1'), ask('p2', 'k1'), ask('p1', 'h1'));
  expect(s.chapter).toBe(3);
  s = play(s, ex('p1', 'h_cartstation'), send('p2', 'E06'), link('p1', 'c_route', ['E06', 'E07', 'E15']));
  expect(s.chapter).toBe(3);
  s = play(s, ex('p2', 'h_invoices'), ex('p1', 'h_notice'), link('p2', 'c_light', ['E11', 'DOC08']));
  expect(s.chapter).toBe(4);
  s = play(s, ex('p1', 'h_laundry'), ex('p2', 'h_tools'));
  expect(s.chapter).toBe(5);
  return s;
}

const goodAnswers = { culprit: 'mai', weapon: 'paperweight', time: 't2117', route: 'cart', motive: 'embezzle' };

function accuse(s: GameState, answers = goodAnswers, pillars = { opportunity: 'E15', physical: 'E13', motive: 'E11' }) {
  s = play(s, { type: 'ready', slot: 'p1', value: true }, { type: 'ready', slot: 'p2', value: true });
  expect(s.chapter).toBe(6);
  return play(s, { type: 'propose', slot: 'p1', proposal: { answers, pillars } }, { type: 'confirm', slot: 'p2' });
}

describe('Case 001 engine', () => {
  it('content integrity: every reference points at real evidence', () => {
    const ids = new Set(C.evidence.map((e) => e.id));
    const refs = [
      ...C.hotspots.flatMap((h) => h.reveals ?? []),
      ...C.suspects.flatMap((s) => s.questions.flatMap((q) => [...(q.requires ?? []), ...(q.requiresAny ?? []), ...(q.grants ?? [])])),
      ...C.links.flatMap((l) => l.requires),
      ...C.accusation.pillars.flatMap((p) => p.valid),
      ...C.startingEvidence.p1,
      ...C.startingEvidence.p2,
    ];
    expect(refs.filter((r) => !ids.has(r))).toEqual([]);
    for (const e of C.evidence) {
      const reachable =
        C.startingEvidence.p1.includes(e.id) ||
        C.startingEvidence.p2.includes(e.id) ||
        C.hotspots.some((h) => h.reveals?.includes(e.id)) ||
        C.suspects.some((s) => s.questions.some((q) => q.grants?.includes(e.id)));
      expect(reachable, `${e.id} unreachable`).toBe(true);
    }
  });

  it('private evidence stays private until sent', () => {
    let s = start();
    s = play(s, ex('p2', 'h_shelf'));
    expect(visibleEvidence(C, s, 'p2')).toContain('E05A');
    expect(visibleEvidence(C, s, 'p1')).not.toContain('E05A');
    expect(visibleEvidence(C, s, 'p1')).not.toContain('E10');
    s = play(s, send('p2', 'E05A'));
    expect(visibleEvidence(C, s, 'p1')).toContain('E05A');
  });

  it('a player cannot examine the partner\'s specialist hotspot', () => {
    const s = play(start(), ex('p1', 'h_shelf'));
    expect(s.found.E05A).toBeUndefined();
  });

  it('a player can only pin evidence they can see', () => {
    let s = play(start(), ex('p2', 'h_shelf'), ex('p1', 'h_watch'));
    s = play(s, link('p1', 'c_time', ['E02', 'E05A']));
    expect(s.links.L_TIME).toBeUndefined();
    expect(s.pins.L_TIME?.E05A).toBeUndefined();
  });

  it('a wrong piece on a question counts a miss, and two misses dim the board', () => {
    let s = play(start(), ex('p2', 'h_shelf'), ex('p2', 'h_watch'), ex('p2', 'h_window'));
    s = play(s, { type: 'pin', slot: 'p2', link: 'L_TIME', evidence: 'E04' });
    expect(s.misses.L_TIME).toBe(1);
    expect(s.lastAttempt?.ok).toBe(false);
    s = play(s, { type: 'pin', slot: 'p2', link: 'L_TIME', evidence: 'DOC04' });
    expect([...dimmedFor(C, s, 'L_TIME', 'p2')]).toContain('E04');
    expect([...dimmedFor(C, s, 'L_TIME', 'p2')]).not.toContain('E02');
    s = play(s, { type: 'pin', slot: 'p2', link: 'L_TIME', evidence: 'E02' });
    expect(s.links.L_TIME).toBeUndefined();
    s = play(s, { type: 'pin', slot: 'p2', link: 'L_TIME', evidence: 'E05A' });
    expect(s.links.L_TIME).toBeDefined();
  });

  it('solo mode: one player sees both files and plays the case alone', () => {
    let s = newGame('case001', 'medium', now(), 'solo');
    s = play(s, { type: 'join', cid: 'me' }, { type: 'ready', slot: 'p1', value: true });
    expect(s.chapter).toBe(1);
    expect(visibleEvidence(C, s, 'p1')).toEqual(expect.arrayContaining(['E10', 'E15']));
    s = play(s, ex('p1', 'h_shelf'), ex('p1', 'h_watch'), link('p1', 'c_time', ['E02', 'E05A']));
    expect(s.chapter).toBe(2);
    s = play(s, ask('p1', 'm1'), ask('p1', 'k1'), ask('p1', 'h1'), ex('p1', 'h_floor'), ex('p1', 'h_cartstation'));
    s = play(s, link('p1', 'c_route', ['E06', 'E07', 'E15']), ex('p1', 'h_invoices'), ex('p1', 'h_notice'), link('p1', 'c_light', ['E11', 'DOC08']));
    s = play(s, ex('p1', 'h_laundry'), ex('p1', 'h_tools'), { type: 'ready', slot: 'p1', value: true });
    expect(s.chapter).toBe(6);
    s = play(s, { type: 'propose', slot: 'p1', proposal: { answers: goodAnswers, pillars: { opportunity: 'E15', physical: 'E13', motive: 'E11' } } }, { type: 'confirm', slot: 'p1' });
    expect(s.ending?.id).toBe('A');
  });

  it('chapter 2 opens on its own after 7 minutes (no softlock)', () => {
    let s = start();
    s = play(s, { type: 'tick', now: s.chapterAt + 7 * 60_000 + 1 });
    expect(s.chapter).toBe(2);
  });

  it('happy path reaches Ending A', () => {
    const s = accuse(toChapter5());
    expect(s.ending?.id).toBe('A');
    expect(s.ending?.answersCorrect).toBe(5);
    expect(s.ending?.pillarsValid).toBe(3);
  });

  it('E14 is not required for Ending A', () => {
    const s = accuse(toChapter5());
    expect(s.found.E14).toBeUndefined();
    expect(s.ending?.id).toBe('A');
  });

  it('the alternative chapter-4 gate (night shift) works without the invoices', () => {
    let s = start();
    s = play(s, ex('p1', 'h_watch'), ex('p2', 'h_shelf'), ex('p2', 'h_floor'), link('p2', 'c_time', ['E02', 'E05A']));
    s = play(s, ask('p1', 'm1'), ask('p2', 'k1'), ask('p1', 'k4'), ask('p1', 'h1'));
    expect(s.found.E08).toBeDefined();
    s = play(s, ex('p1', 'h_cartstation'), send('p2', 'E06'), link('p1', 'c_route', ['E06', 'E07', 'E15']));
    s = play(s, link('p1', 'c_shift', ['E08', 'DOC02']));
    expect(s.chapter).toBe(4);
  });

  it('guessing the name with weak grounds gives Ending D, with one retry', () => {
    let s = accuse(toChapter5(), goodAnswers, { opportunity: 'E15', physical: 'E14', motive: 'E11' });
    expect(s.ending?.id).toBe('D');
    s = play(s, { type: 'retry', slot: 'p1' });
    expect(s.ending).toBeUndefined();
    expect(s.chapter).toBe(5);
    s = accuse(s, { ...goodAnswers, time: 't2146' });
    expect(s.ending?.id).toBe('D');
    expect(play(s, { type: 'retry', slot: 'p1' }).ending?.id).toBe('D');
  });

  it('wrong suspects map to their endings', () => {
    expect(accuse(toChapter5(), { ...goodAnswers, culprit: 'duy' }).ending?.id).toBe('B');
    expect(accuse(toChapter5(), { ...goodAnswers, culprit: 'khai' }).ending?.id).toBe('C');
    expect(accuse(toChapter5(), { ...goodAnswers, culprit: 'ha' }).ending?.id).toBe('F');
    expect(accuse(toChapter5(), { ...goodAnswers, culprit: 'none' }).ending?.id).toBe('D');
  });

  it('the proposer cannot confirm their own proposal', () => {
    let s = toChapter5();
    s = play(s, { type: 'ready', slot: 'p1', value: true }, { type: 'ready', slot: 'p2', value: true });
    s = play(s, { type: 'propose', slot: 'p1', proposal: { answers: goodAnswers, pillars: { opportunity: 'E15', physical: 'E13', motive: 'E11' } } });
    s = play(s, { type: 'confirm', slot: 'p1' });
    expect(s.ending).toBeUndefined();
  });

  it('full financial trail unlocks Ending E', () => {
    let s = toChapter5();
    s = play(s, ex('p1', 'h_payments'), ex('p2', 'h_seized'), ask('p2', 'd6'));
    expect(accuse(s).ending?.id).toBe('E');
  });

  it('hard mode hides the second recording and the question that needs it', () => {
    let s = toChapter5('hard');
    s = play(s, ex('p2', 'h_recorder2'));
    expect(s.found.E05B).toBeUndefined();
    const d5 = C.suspects.find((x) => x.id === 'duy')!.questions.find((q) => q.id === 'd5')!;
    expect(questionStatus(C, s, 'p2', d5)).toBe('locked');
  });

  it('a full room refuses a third player and keeps rejoining players in their slot', () => {
    let s = start();
    s = play(s, { type: 'join', cid: 'c' });
    expect(Object.values(s.players).map((p) => p!.cid)).toEqual(['a', 'b']);
    s = play(s, { type: 'join', cid: 'b' });
    expect(s.players.p2?.cid).toBe('b');
  });
});

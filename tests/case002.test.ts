import { describe, expect, it } from 'vitest';
import { CASES } from '../src/content';
import { case002 as C } from '../src/content/case002';
import type { Slot } from '../src/content/types';
import { reduce, type Action } from '../src/engine/reducer';
import { visibleEvidence } from '../src/engine/selectors';
import { newGame, type GameState } from '../src/engine/state';
import { hasArt, hasPortrait } from '../src/ui/art';

let clock = 5_000_000;
const now = () => (clock += 1000);
type Act = Action extends infer A ? (A extends Action ? Omit<A, 'now'> & { now?: number } : never) : never;
function play(s: GameState, ...acts: Array<Act | Act[]>): GameState {
  for (const a of acts.flat() as Act[]) s = reduce(C, s, { ...a, now: a.now ?? now() } as Action);
  return s;
}
const ex = (slot: Slot, hotspot: string) => ({ type: 'examine' as const, slot, hotspot });
const ask = (slot: Slot, question: string) => ({ type: 'ask' as const, slot, question });
const send = (slot: Slot, evidence: string) => ({ type: 'send' as const, slot, evidence });
const pin = (slot: Slot, link: string, ids: string[]) => ids.map((evidence) => ({ type: 'pin' as const, slot, link, evidence }));

describe.each(CASES.map((c) => [c.id, c] as const))('content integrity: %s', (_id, c) => {
  it('every reference points at real evidence and every item is reachable', () => {
    const ids = new Set(c.evidence.map((e) => e.id));
    const refs = [
      ...c.hotspots.flatMap((h) => h.reveals ?? []),
      ...c.suspects.flatMap((s) => s.questions.flatMap((q) => [...(q.requires ?? []), ...(q.requiresAny ?? []), ...(q.grants ?? [])])),
      ...c.links.flatMap((l) => l.requires),
      ...c.accusation.pillars.flatMap((p) => p.valid),
      ...c.startingEvidence.p1,
      ...c.startingEvidence.p2,
      ...(c.accusation.bonus ? [...c.accusation.bonus.found, ...c.accusation.bonus.team] : []),
    ];
    expect(refs.filter((r) => !ids.has(r))).toEqual([]);
    for (const e of c.evidence) {
      const reachable =
        c.startingEvidence.p1.includes(e.id) ||
        c.startingEvidence.p2.includes(e.id) ||
        c.hotspots.some((h) => h.reveals?.includes(e.id)) ||
        c.suspects.some((s) => s.questions.some((q) => q.grants?.includes(e.id)));
      expect(reachable, `${e.id} unreachable`).toBe(true);
    }
    const qids = c.suspects.flatMap((s) => s.questions.map((q) => q.id));
    expect(new Set(qids).size).toBe(qids.length);
    expect(new Set(c.evidence.map((e) => e.id)).size).toBe(c.evidence.length);
  });

  it('every ending and answer the engine can produce exists', () => {
    const endingIds = new Set(c.endings.map((e) => e.id));
    for (const id of ['A', 'D', ...Object.values(c.accusation.wrongEndings), ...(c.accusation.bonus ? [c.accusation.bonus.ending] : [])]) {
      expect(endingIds.has(id), `ending ${id}`).toBe(true);
    }
    const a = c.accusation;
    expect(a.culprit.some((x) => x.id === a.answer.culprit)).toBe(true);
    expect(a.weapon.some((x) => x.id === a.answer.weapon)).toBe(true);
    expect(a.time.some((x) => x.id === a.answer.time)).toBe(true);
    expect(a.route.some((x) => x.id === a.answer.route)).toBe(true);
    expect(a.motive.some((x) => x.id === a.answer.motive)).toBe(true);
  });

  it('has a drawing for every card, and a picture for every place and person', () => {
    for (const e of c.evidence) expect(e.art && hasArt(e.art), `art for ${e.id}`).toBe(true);
    if (!c.photos) {
      expect(hasArt(c.cover)).toBe(true);
      for (const l of c.locations) expect(hasArt(l.id), `place ${l.id}`).toBe(true);
      for (const s of c.suspects) expect(hasPortrait(s.id), `portrait ${s.id}`).toBe(true);
    }
  });

  it('has hints for every chapter goal, in both languages', () => {
    for (const g of ['1', '2', '3', '4', '5']) {
      expect(c.hints[g]).toHaveLength(3);
      for (const h of c.hints[g]) expect(h.vi && h.en).toBeTruthy();
    }
  });
});

describe('Case 002 playthroughs', () => {
  const answers = C.accusation.answer;
  const pillars = { opportunity: 'W02', physical: 'W05', motive: 'W07' };

  function duoToChapter5() {
    let s = newGame('case002', 'medium', now());
    s = play(s, { type: 'join', cid: 'a' }, { type: 'join', cid: 'b' }, { type: 'ready', slot: 'p1', value: true }, { type: 'ready', slot: 'p2', value: true });
    expect(s.chapter).toBe(1);
    s = play(s, ex('p2', 'c_camera'), ex('p1', 'g_case'), ex('p1', 'f_hook'), pin('p2', 'L_WINDOW', ['C05', 'R01']));
    expect(s.chapter).toBe(2);
    s = play(s, ask('p2', 'y3'), ask('p1', 't1'), ask('p1', 'v1'));
    expect(s.found.C08).toBeDefined();
    expect(s.chapter).toBe(3);
    s = play(s, pin('p2', 'L_TWIST', ['P2A', 'C08']));
    expect(s.chapter).toBe(3);
    s = play(s, pin('p1', 'L_KEY', ['C01', 'C04']));
    expect(s.chapter).toBe(4);
    s = play(s, ex('p1', 'w_desk'), ex('p2', 'w_drawer'), ex('p1', 'r_boat'));
    expect(s.chapter).toBe(5);
    s = play(s, ex('p2', 'f_bag'), pin('p1', 'L_REPLICA', ['W05', 'W01']));
    return play(s, { type: 'ready', slot: 'p1', value: true }, { type: 'ready', slot: 'p2', value: true });
  }

  it('two players reach the true ending, and need each other to get there', () => {
    let s = duoToChapter5();
    expect(s.chapter).toBe(6);
    // The Observer's locksmith receipt is invisible to the Analyst until sent.
    expect(visibleEvidence(C, s, 'p1')).not.toContain('W02');
    s = play(s, send('p2', 'W02'));
    expect(visibleEvidence(C, s, 'p1')).toContain('W02');
    s = play(s, { type: 'propose', slot: 'p2', proposal: { answers, pillars } }, { type: 'confirm', slot: 'p1' });
    expect(s.ending?.id).toBe('A');
  });

  it('accusing tonight\'s visitors instead of the January swap leaves the case open', () => {
    let s = duoToChapter5();
    s = play(s, { type: 'propose', slot: 'p2', proposal: { answers: { ...answers, time: 'tonight' }, pillars } }, { type: 'confirm', slot: 'p1' });
    expect(s.ending?.id).toBe('D');
  });

  it('wrong suspects get their own endings', () => {
    for (const [culprit, ending] of Object.entries(C.accusation.wrongEndings)) {
      let s = duoToChapter5();
      s = play(s, { type: 'propose', slot: 'p2', proposal: { answers: { ...answers, culprit }, pillars } }, { type: 'confirm', slot: 'p1' });
      expect(s.ending?.id).toBe(ending);
    }
  });

  it('following the money and the parcel unlocks the bonus ending', () => {
    let s = duoToChapter5();
    s = play(s, ex('p1', 'w_post'), ask('p1', 't7'));
    s = play(s, { type: 'propose', slot: 'p1', proposal: { answers, pillars: { ...pillars, opportunity: 'P1B', motive: 'W09' } } }, { type: 'confirm', slot: 'p2' });
    expect(s.ending?.id).toBe('E');
  });

  it('a solo player can solve it alone', () => {
    let s = newGame('case002', 'medium', now(), 'solo');
    s = play(s, { type: 'join', cid: 'me' }, { type: 'ready', slot: 'p1', value: true });
    s = play(s, ex('p1', 'c_camera'), pin('p1', 'L_WINDOW', ['C05', 'R01']));
    s = play(s, ask('p1', 'y3'), ask('p1', 'b1'), ask('p1', 'v1'));
    s = play(s, ex('p1', 'b_bag'), pin('p1', 'L_TWIST', ['P2A', 'C08']), pin('p1', 'L_BAO', ['P1A', 'C07']));
    expect(s.chapter).toBe(4);
    s = play(s, ex('p1', 'w_desk'), ex('p1', 'w_drawer'), ex('p1', 'r_boat'), ex('p1', 'f_bag'), { type: 'ready', slot: 'p1', value: true });
    s = play(s, { type: 'propose', slot: 'p1', proposal: { answers, pillars } }, { type: 'confirm', slot: 'p1' });
    expect(s.ending?.id).toBe('A');
  });

  it('chapter 2 opens on its own if the first question stalls', () => {
    let s = newGame('case002', 'medium', now(), 'solo');
    s = play(s, { type: 'join', cid: 'me' }, { type: 'ready', slot: 'p1', value: true });
    s = play(s, { type: 'tick', now: s.chapterAt + 6 * 60_000 + 1 });
    expect(s.chapter).toBe(2);
  });
});

import type { CaseData, Slot } from '../content/types';
import type { GameState, LogEntry, Proposal } from './state';
import {
  canSend,
  evidenceById,
  hintGoal,
  hintsLeft,
  hotspotStatus,
  isAvailable,
  isSolo,
  nextHintLevel,
  other,
  questionStatus,
  suspectsQuestioned,
  teamEvidence,
  visibleEvidence,
} from './selectors';

/** Minutes in Chapter 1 before Chapter 2 opens on its own (anti-softlock). */
export const CH1_AUTO_MINUTES = 7;
/** Minutes in Chapter 3 before the neutral cooperation nudge appears. */
export const CH3_NUDGE_MINUTES = 10;

export type Action =
  | { type: 'join'; cid: string; now: number }
  | { type: 'ready'; slot: Slot; value: boolean; now: number }
  | { type: 'examine'; slot: Slot; hotspot: string; now: number }
  | { type: 'send'; slot: Slot; evidence: string; now: number }
  | { type: 'ask'; slot: Slot; question: string; now: number }
  | { type: 'pin'; slot: Slot; link: string; evidence: string; now: number }
  | { type: 'hint'; slot: Slot; now: number }
  | { type: 'notes'; slot: Slot; text: string; now: number }
  | { type: 'tick'; now: number }
  | { type: 'propose'; slot: Slot; proposal: Omit<Proposal, 'by' | 'at'>; now: number }
  | { type: 'withdraw'; slot: Slot; now: number }
  | { type: 'confirm'; slot: Slot; now: number }
  | { type: 'retry'; slot: Slot; now: number };

const MAX_LOG = 80;

function log(s: GameState, e: LogEntry): GameState {
  const key = `${e.at}-${Object.keys(s.log).length}`;
  const entries = { ...s.log, [key]: e };
  const keys = Object.keys(entries).sort((a, b) => entries[a].at - entries[b].at);
  while (keys.length > MAX_LOG) delete entries[keys.shift()!];
  return { ...s, log: entries };
}

function setChapter(s: GameState, chapter: number, now: number): GameState {
  if (chapter <= s.chapter) return s;
  const next = { ...s, chapter, chapterAt: now, ready: {} };
  if (chapter === 1 && !s.startedAt) next.startedAt = now;
  return log(next, { at: now, by: 'system', kind: 'chapter', ref: String(chapter) });
}

/** Apply every chapter gate until the state is stable. */
export function advance(c: CaseData, s: GameState, now: number): GameState {
  for (let guard = 0; guard < 8; guard++) {
    const ch = s.chapter;
    if (ch === 0 && s.ready.p1 && s.ready.p2) s = setChapter(s, 1, now);
    else if (ch === 1 && (s.links.L_TIME || now - s.chapterAt >= CH1_AUTO_MINUTES * 60_000)) s = setChapter(s, 2, now);
    else if (ch === 2 && suspectsQuestioned(c, s) >= 3) s = setChapter(s, 3, now);
    else if (ch === 3 && s.links.L_ROUTE && (s.links.L_LIGHT || s.links.L_SHIFT)) s = setChapter(s, 4, now);
    else if (ch === 5 && s.ready.p1 && s.ready.p2) s = setChapter(s, 6, now);
    else break;
  }
  return s;
}

export function evaluate(c: CaseData, s: GameState, p: Proposal) {
  const ans = c.accusation.answer;
  const keys = ['culprit', 'weapon', 'time', 'route', 'motive'] as const;
  const answersCorrect = keys.filter((k) => p.answers[k] === ans[k]).length;
  const team = teamEvidence(c, s);
  const pillarsValid = c.accusation.pillars.filter((pl) => {
    const chosen = p.pillars[pl.id];
    return chosen && pl.valid.includes(chosen) && team.includes(chosen);
  }).length;

  let id: string;
  switch (p.answers.culprit) {
    case 'duy': id = 'B'; break;
    case 'khai': id = 'C'; break;
    case 'ha': id = 'F'; break;
    case ans.culprit:
      if (answersCorrect === 5 && pillarsValid === 3) {
        const hidden = s.found.E12 && team.includes('DOC05') && (s.asked.d6 || s.asked.d5);
        id = hidden ? 'E' : 'A';
      } else id = 'D';
      break;
    default: id = 'D';
  }
  return { id, answersCorrect, pillarsValid };
}

export function reduce(c: CaseData, s: GameState, a: Action): GameState {
  if (s.ending && a.type !== 'retry' && a.type !== 'join' && a.type !== 'notes') return s;

  switch (a.type) {
    case 'join': {
      for (const slot of ['p1', 'p2'] as Slot[]) if (s.players[slot]?.cid === a.cid) return s;
      if (isSolo(s)) {
        if (s.players.p1) return s;
        const me = { cid: a.cid, joinedAt: a.now };
        return log({ ...s, players: { p1: me, p2: me } }, { at: a.now, by: 'p1', kind: 'join' });
      }
      const free = (['p1', 'p2'] as Slot[]).find((slot) => !s.players[slot]);
      if (!free) return s;
      return log(
        { ...s, players: { ...s.players, [free]: { cid: a.cid, joinedAt: a.now } } },
        { at: a.now, by: free, kind: 'join' },
      );
    }

    case 'ready': {
      if (s.chapter !== 0 && s.chapter !== 5) return s;
      const ready = isSolo(s) ? { p1: a.value, p2: a.value } : { ...s.ready, [a.slot]: a.value };
      return advance(c, { ...s, ready }, a.now);
    }

    case 'examine': {
      const h = c.hotspots.find((x) => x.id === a.hotspot);
      if (!h || hotspotStatus(c, s, a.slot, h) !== 'open') return s;
      let next: GameState = { ...s, examined: { ...s.examined, [h.id]: { by: a.slot, at: a.now } } };
      const found = { ...next.found };
      for (const id of h.reveals ?? []) {
        const e = evidenceById(c, id);
        if (e && isAvailable(s, e) && !found[id]) found[id] = { by: a.slot, at: a.now };
      }
      next = { ...next, found };
      next = log(next, { at: a.now, by: a.slot, kind: 'examine', ref: h.id });
      if (h.advancesTo) next = setChapter(next, h.advancesTo, a.now);
      return advance(c, next, a.now);
    }

    case 'send': {
      if (!canSend(c, s, a.slot, a.evidence)) return s;
      return log(
        { ...s, sent: { ...s.sent, [a.evidence]: { by: a.slot, at: a.now } } },
        { at: a.now, by: a.slot, kind: 'send', ref: a.evidence },
      );
    }

    case 'ask': {
      const q = c.suspects.flatMap((x) => x.questions).find((x) => x.id === a.question);
      if (!q || questionStatus(c, s, a.slot, q) !== 'open') return s;
      const found = { ...s.found };
      for (const id of q.grants ?? []) if (!found[id]) found[id] = { by: a.slot, at: a.now };
      const next = log(
        { ...s, found, asked: { ...s.asked, [q.id]: { by: a.slot, at: a.now } } },
        { at: a.now, by: a.slot, kind: 'ask', ref: q.id },
      );
      return advance(c, next, a.now);
    }

    case 'pin': {
      const link = c.links.find((l) => l.id === a.link);
      if (!link || s.links[link.id] || s.chapter < link.minChapter) return s;
      if (!visibleEvidence(c, s, a.slot).includes(a.evidence)) return s;
      const pinned = s.pins[link.id] ?? {};
      if (pinned[a.evidence]) return s;
      const attempt = { by: a.slot, at: a.now, linkId: link.id, evidence: a.evidence };
      if (!link.requires.includes(a.evidence)) {
        return {
          ...s,
          misses: { ...s.misses, [link.id]: (s.misses[link.id] ?? 0) + 1 },
          lastAttempt: { ...attempt, ok: false },
        };
      }
      const nextPins = { ...pinned, [a.evidence]: { by: a.slot, at: a.now } };
      const solved = link.requires.every((id) => nextPins[id]);
      let next: GameState = { ...s, pins: { ...s.pins, [link.id]: nextPins }, lastAttempt: { ...attempt, ok: true, solved } };
      if (solved) {
        next = { ...next, links: { ...next.links, [link.id]: { by: a.slot, at: a.now } } };
        next = log(next, { at: a.now, by: a.slot, kind: 'link', ref: link.id });
      }
      return advance(c, next, a.now);
    }

    case 'hint': {
      if (hintsLeft(s) <= 0) return s;
      const level = nextHintLevel(s);
      if (level >= 3) return s;
      const key = `h${Object.keys(s.hints).length}`;
      return log(
        { ...s, hints: { ...s.hints, [key]: { by: a.slot, at: a.now, chapter: s.chapter, level } } },
        { at: a.now, by: a.slot, kind: 'hint', ref: `${hintGoal(s.chapter)}.${level}` },
      );
    }

    case 'notes':
      return { ...s, notes: a.text.slice(0, 4000) };

    case 'tick':
      return advance(c, s, a.now);

    case 'propose': {
      if (s.chapter < 6) return s;
      return log(
        { ...s, proposal: { ...a.proposal, by: a.slot, at: a.now } },
        { at: a.now, by: a.slot, kind: 'propose' },
      );
    }

    case 'withdraw': {
      if (!s.proposal) return s;
      const { proposal: _drop, ...rest } = s;
      return log(rest as GameState, { at: a.now, by: a.slot, kind: 'withdraw' });
    }

    case 'confirm': {
      // Both investigators must agree: only the partner of the proposer can confirm.
      if (!s.proposal || (!isSolo(s) && s.proposal.by !== other(a.slot))) return s;
      const result = evaluate(c, s, s.proposal);
      return log(
        { ...s, ending: { ...result, at: a.now }, endedAt: a.now },
        { at: a.now, by: a.slot, kind: 'ending', ref: result.id },
      );
    }

    case 'retry': {
      if (!s.ending || s.ending.id !== 'D' || s.retryUsed) return s;
      const { ending: _e, proposal: _p, endedAt: _t, ...rest } = s;
      return log(
        { ...(rest as GameState), retryUsed: true, chapter: 5, chapterAt: a.now, ready: {} },
        { at: a.now, by: a.slot, kind: 'retry' },
      );
    }
  }
}

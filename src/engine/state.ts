import type { Difficulty, Slot } from '../content/types';

export interface Stamp {
  by: Slot;
  at: number;
}

export interface LogEntry {
  at: number;
  by: Slot | 'system';
  kind: string;
  ref?: string;
}

export interface Proposal {
  by: Slot;
  at: number;
  answers: { culprit: string; weapon: string; time: string; route: string; motive: string };
  pillars: { opportunity: string; physical: string; motive: string };
}

export interface EndingState {
  id: string;
  at: number;
  answersCorrect: number;
  pillarsValid: number;
}

/** The whole shared room state. Lives in the sync backend; the reducer is the only writer. */
export type Mode = 'duo' | 'solo';

export interface GameState {
  v: 1;
  caseId: string;
  /** duo: two devices, each sees one file. solo: one player holds both files. */
  mode: Mode;
  difficulty: Difficulty;
  createdAt: number;
  startedAt: number;
  chapter: number;
  chapterAt: number;
  players: Partial<Record<Slot, { cid: string; joinedAt: number }>>;
  ready: Partial<Record<Slot, boolean>>;
  found: Record<string, Stamp>;
  sent: Record<string, Stamp>;
  examined: Record<string, Stamp>;
  asked: Record<string, Stamp>;
  links: Record<string, Stamp>;
  /** Evidence correctly pinned under each board question, before the question is fully answered. */
  pins: Record<string, Record<string, Stamp>>;
  /** Wrong pins per board question; after two, the board dims unrelated cards. */
  misses: Record<string, number>;
  hints: Record<string, { by: Slot; at: number; chapter: number; level: number }>;
  lastAttempt?: { by: Slot; at: number; ok: boolean; linkId: string; evidence: string; solved?: boolean };
  notes: string;
  log: Record<string, LogEntry>;
  proposal?: Proposal;
  ending?: EndingState;
  retryUsed: boolean;
  endedAt?: number;
}

export function newGame(caseId: string, difficulty: Difficulty, now: number, mode: Mode = 'duo'): GameState {
  return {
    v: 1,
    caseId,
    mode,
    difficulty,
    createdAt: now,
    startedAt: 0,
    chapter: 0,
    chapterAt: now,
    players: {},
    ready: {},
    found: {},
    sent: {},
    examined: {},
    asked: {},
    links: {},
    pins: {},
    misses: {},
    hints: {},
    notes: '',
    log: {},
    retryUsed: false,
  };
}

/** Realtime databases drop empty objects; restore every map after reading. */
export function normalize(raw: unknown): GameState | null {
  if (!raw || typeof raw !== 'object') return null;
  const s = raw as Partial<GameState>;
  if (!s.caseId) return null;
  return {
    ...newGame(s.caseId, s.difficulty ?? 'medium', s.createdAt ?? 0),
    ...s,
    players: s.players ?? {},
    ready: s.ready ?? {},
    found: s.found ?? {},
    sent: s.sent ?? {},
    examined: s.examined ?? {},
    asked: s.asked ?? {},
    links: s.links ?? {},
    pins: s.pins ?? {},
    misses: s.misses ?? {},
    mode: s.mode ?? 'duo',
    hints: s.hints ?? {},
    log: s.log ?? {},
    notes: s.notes ?? '',
    retryUsed: s.retryUsed ?? false,
  } as GameState;
}

/** Firebase rejects `undefined`; strip it before writing. */
export function toStorable(s: GameState): GameState {
  return JSON.parse(JSON.stringify(s));
}

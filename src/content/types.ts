// Content schema for a case. Case content is static, canonical data:
// the engine reads it, nothing at runtime may invent or alter it.

export type Lang = 'vi' | 'en';
export type L = { vi: string; en: string };
export type Slot = 'p1' | 'p2';
export type Holder = Slot | 'shared';
export type Difficulty = 'medium' | 'hard';

export interface Evidence {
  id: string;
  code: string; // short label shown on cards, e.g. "E05-A"
  title: L;
  kind: L;
  holder: Holder;
  text: L;
  /** One-line gist shown on the card before the full text. */
  summary?: L;
  /** Illustration id (see ui/art.tsx). */
  art?: string;
  /** Not available on these difficulties. */
  hiddenOn?: Difficulty[];
}

export interface Location {
  id: string;
  name: L;
  desc: L;
  minChapter: number;
}

export interface Hotspot {
  id: string;
  location: string;
  label: L;
  minChapter: number;
  /** Only this role can examine it; the other sees a "needs your partner" note. */
  examiner?: Slot;
  text: L;
  reveals?: string[];
  /** Finding this advances the case to this chapter. */
  advancesTo?: number;
  hiddenOn?: Difficulty[];
}

export interface Question {
  id: string;
  level: 1 | 2 | 3;
  q: L;
  a: L;
  minChapter: number;
  /** All of these must be visible to the asker. */
  requires?: string[];
  /** At least one of these must be visible to the asker. */
  requiresAny?: string[];
  /** Testimony evidence added to the shared archive when asked. */
  grants?: string[];
}

export interface Suspect {
  id: string;
  name: string;
  age: number;
  role: L;
  bio: L;
  questions: Question[];
}

/** A question on the pin board, answered by pinning every required piece of evidence. */
export interface DeductionLink {
  id: string;
  question: L;
  minChapter: number;
  requires: string[];
  result: L;
}

export interface Chapter {
  id: number;
  title: L;
  objective: L;
}

export interface Choice {
  id: string;
  label: L;
}

export interface Ending {
  id: string;
  title: L;
  text: L;
}

/** How a chapter opens. Checked in order; the first that matches advances the case. */
export type Gate =
  | { from: number; ready: true }
  | { from: number; links: string[]; anyOf?: string[]; orAfterMinutes?: number }
  | { from: number; suspectsQuestioned: number };

export type AccusationKey = 'culprit' | 'weapon' | 'time' | 'route' | 'motive';

export interface CaseData {
  id: string;
  title: L;
  /** Play time shown in the case library. */
  duration: L;
  /** Places and people have photos in public/img (else ink drawings are used). */
  photos?: boolean;
  /** Cover: a photo id when photos is set, otherwise an ink drawing id. */
  cover: string;
  /** Neutral cooperation nudge shown when players stall in chapter 3. */
  nudge?: L;
  gates: Gate[];
  subtitle: L;
  tagline: L;
  briefing: L;
  roles: Record<Slot, { name: L; brief: L }>;
  evidence: Evidence[];
  /** Evidence each role holds from the start (private cards + shared files). */
  startingEvidence: Record<Slot, string[]>;
  locations: Location[];
  hotspots: Hotspot[];
  suspects: Suspect[];
  links: DeductionLink[];
  chapters: Chapter[];
  hints: Record<string, [L, L, L]>;
  accusation: {
    culprit: Choice[];
    weapon: Choice[];
    time: Choice[];
    route: Choice[];
    motive: Choice[];
    pillars: { id: 'opportunity' | 'physical' | 'motive'; label: L; valid: string[] }[];
    answer: { culprit: string; weapon: string; time: string; route: string; motive: string };
    /** Question labels for this case (the generic ones speak of a killer). */
    labels?: Partial<Record<AccusationKey, L>>;
    /** Ending shown when a wrong suspect is accused; anything else unsolved is ending D. */
    wrongEndings: Record<string, string>;
    /** A fully correct conclusion becomes this ending when the extra trail was followed. */
    bonus?: { ending: string; found: string[]; team: string[]; askedAny: string[] };
  };
  endings: Ending[];
  truth: L;
}

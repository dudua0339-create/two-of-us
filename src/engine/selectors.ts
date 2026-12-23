import type { CaseData, Evidence, Hotspot, Question, Slot } from '../content/types';
import type { GameState } from './state';

export const other = (s: Slot): Slot => (s === 'p1' ? 'p2' : 'p1');

export function evidenceById(c: CaseData, id: string): Evidence | undefined {
  return c.evidence.find((e) => e.id === id);
}

export function isAvailable(state: GameState, item: { hiddenOn?: string[] }): boolean {
  return !item.hiddenOn?.includes(state.difficulty);
}

export const isSolo = (state: GameState) => state.mode === 'solo';

/** Evidence ids a given player can currently see. Partner-private items appear only once sent (solo sees both files). */
export function visibleEvidence(c: CaseData, state: GameState, slot: Slot): string[] {
  if (isSolo(state) && slot === 'p1') return teamEvidence(c, { ...state, mode: 'duo' });
  const out = new Set<string>();
  for (const id of c.startingEvidence[slot]) out.add(id);
  for (const id of Object.keys(state.found)) {
    const e = evidenceById(c, id);
    if (!e || !isAvailable(state, e)) continue;
    if (e.holder === 'shared' || e.holder === slot) out.add(id);
  }
  for (const [id, stamp] of Object.entries(state.sent)) {
    if (stamp.by === other(slot)) out.add(id);
  }
  // Keep case order for stable display.
  return c.evidence.map((e) => e.id).filter((id) => out.has(id));
}

/** Everything either investigator holds – used to judge the final accusation. */
export function teamEvidence(c: CaseData, state: GameState): string[] {
  const a = new Set([...visibleEvidence(c, state, 'p1'), ...visibleEvidence(c, state, 'p2')]);
  return c.evidence.map((e) => e.id).filter((id) => a.has(id));
}

/** Private evidence the slot owns that the partner cannot see yet. */
export function canSend(c: CaseData, state: GameState, slot: Slot, id: string): boolean {
  if (isSolo(state)) return false;
  const e = evidenceById(c, id);
  if (!e || e.holder !== slot) return false;
  if (!visibleEvidence(c, state, slot).includes(id)) return false;
  return !state.sent[id];
}

export type HotspotStatus = 'locked' | 'partner' | 'open' | 'done';

export function hotspotStatus(_c: CaseData, state: GameState, slot: Slot, h: Hotspot): HotspotStatus {
  if (!isAvailable(state, h) || state.chapter < h.minChapter) return 'locked';
  if (h.examiner && h.examiner !== slot && !isSolo(state)) return state.examined[h.id] ? 'done' : 'partner';
  return state.examined[h.id] ? 'done' : 'open';
}

export function visibleHotspots(c: CaseData, state: GameState, location: string): Hotspot[] {
  return c.hotspots.filter((h) => h.location === location && isAvailable(state, h) && state.chapter >= h.minChapter);
}

export type QuestionStatus = 'asked' | 'open' | 'needs-evidence' | 'locked';

export function questionStatus(c: CaseData, state: GameState, slot: Slot, q: Question): QuestionStatus {
  if (state.asked[q.id]) return 'asked';
  if (state.chapter < q.minChapter) return 'locked';
  const vis = visibleEvidence(c, state, slot);
  const reqs = (q.requires ?? []).filter((id) => {
    const e = evidenceById(c, id);
    return e && isAvailable(state, e);
  });
  // A requirement that is hidden on this difficulty makes the question unavailable.
  if ((q.requires ?? []).length !== reqs.length) return 'locked';
  if (!reqs.every((id) => vis.includes(id))) return 'needs-evidence';
  if (q.requiresAny && !q.requiresAny.some((id) => vis.includes(id))) return 'needs-evidence';
  return 'open';
}

export function suspectsQuestioned(c: CaseData, state: GameState): number {
  return c.suspects.filter((s) => s.questions.some((q) => state.asked[q.id])).length;
}

export function hintsLeft(state: GameState): number {
  return 3 - Object.keys(state.hints).length;
}

/** Hint goal key for the current chapter (chapters 0-1 share a goal, 5-6 share one). */
export function hintGoal(chapter: number): string {
  if (chapter <= 1) return '1';
  if (chapter >= 5) return '5';
  return String(chapter);
}

/** Next hint level for the current goal: 0-based index, or 3 when exhausted. */
export function nextHintLevel(state: GameState): number {
  const goal = hintGoal(state.chapter);
  return Object.values(state.hints).filter((h) => hintGoal(h.chapter) === goal).length;
}

// ---------------------------------------------------------------- Pin board

export function boardQuestions(c: CaseData, state: GameState) {
  return c.links.filter((l) => state.chapter >= l.minChapter);
}

/** Evidence still worth trying on a question: after two misses, only the pieces that belong there stay lit. */
export function dimmedFor(c: CaseData, state: GameState, linkId: string, slot: Slot): Set<string> {
  const link = c.links.find((l) => l.id === linkId);
  if (!link || (state.misses[linkId] ?? 0) < 2) return new Set();
  return new Set(visibleEvidence(c, state, slot).filter((id) => !link.requires.includes(id)));
}

/** Required pieces of a question the player cannot see yet (sitting in the partner's file, or not found). */
export function missingFor(c: CaseData, state: GameState, linkId: string, slot: Slot) {
  const link = c.links.find((l) => l.id === linkId)!;
  const vis = visibleEvidence(c, state, slot);
  const pinned = state.pins[linkId] ?? {};
  const unseen = link.requires.filter((id) => !vis.includes(id) && !pinned[id]);
  const inPartnerFile = unseen.filter((id) => visibleEvidence(c, state, other(slot)).includes(id));
  return { unseen: unseen.length, inPartnerFile: isSolo(state) ? 0 : inPartnerFile.length };
}

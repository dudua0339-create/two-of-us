import { getCase } from '../content';
import { case001 } from '../content/case001';
import type { CaseData } from '../content/types';

/**
 * The case on screen. A page shows one room at a time, so a module-level live
 * binding is enough: Room sets it from the room's caseId before rendering.
 */
export let C: CaseData = case001;

export function setActiveCase(id: string) {
  C = getCase(id);
}

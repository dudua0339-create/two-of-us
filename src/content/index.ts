import { case001 } from './case001';
import { case002 } from './case002';
import type { CaseData } from './types';

/** The case library, in the order it is shown. */
export const CASES: CaseData[] = [case001, case002];

export function getCase(id: string): CaseData {
  return CASES.find((c) => c.id === id) ?? case001;
}

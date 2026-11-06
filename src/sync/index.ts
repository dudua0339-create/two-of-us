import { firebaseConfig } from '../config';
import { localBackend } from './local';
import type { Backend } from './types';

let backendPromise: Promise<Backend> | null = null;

/** Firebase when configured, otherwise the single-browser demo backend. `?local=1` forces demo mode. */
export function getBackend(): Promise<Backend> {
  if (!backendPromise) {
    const forceLocal = new URLSearchParams(location.search).has('local');
    backendPromise =
      firebaseConfig && !forceLocal
        ? import('./firebase').then((m) => m.createFirebaseBackend(firebaseConfig!))
        : Promise.resolve(localBackend);
  }
  return backendPromise;
}

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function newRoomCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('');
}

export function cleanCode(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
}

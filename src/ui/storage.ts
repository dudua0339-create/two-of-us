import { firebaseConfig } from '../config';

// Per-device conveniences. Every access is guarded: storage can be blocked
// (private mode, embedded views) and the game must still work without it.

export function load(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function save(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
}

let memoryCid: string | null = null;

function isDemoMode(): boolean {
  return !firebaseConfig || new URLSearchParams(location.search).has('local');
}

/**
 * Anonymous id used to reclaim the same player slot after a reload.
 * Online it is per device (survives closing the tab); in demo mode both players
 * share one browser, so it is per tab.
 */
export function clientId(): string {
  const store = (() => {
    try {
      return isDemoMode() ? sessionStorage : localStorage;
    } catch {
      return null;
    }
  })();
  let id: string | null = null;
  try {
    id = store?.getItem('tou:cid') ?? null;
  } catch {
    /* storage unavailable */
  }
  id = id ?? memoryCid ?? crypto.randomUUID();
  memoryCid = id;
  try {
    store?.setItem('tou:cid', id);
  } catch {
    /* storage unavailable */
  }
  return id;
}

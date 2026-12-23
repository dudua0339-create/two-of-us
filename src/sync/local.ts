import { getCase } from '../content';
import type { Slot } from '../content/types';
import { reduce } from '../engine/reducer';
import { normalize, type GameState } from '../engine/state';
import type { Backend, Online, RoomConnection } from './types';

// Local demo backend: rooms live in localStorage and tabs of the same browser
// stay in sync through BroadcastChannel. Used when Firebase is not configured,
// and for testing two players on one machine.

const KEY = (code: string) => `tou:room:${code}`;
const PKEY = (code: string, slot: Slot) => `tou:presence:${code}:${slot}`;
const HEARTBEAT_MS = 4000;
const STALE_MS = 12000;

function read(code: string): GameState | null {
  try {
    return normalize(JSON.parse(localStorage.getItem(KEY(code)) ?? 'null'));
  } catch {
    return null;
  }
}

const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('two-of-us') : null;

export const localBackend: Backend = {
  kind: 'local',
  async createRoom(code, state) {
    if (read(code)) return false;
    localStorage.setItem(KEY(code), JSON.stringify(state));
    return true;
  },
  async roomExists(code) {
    return read(code) !== null;
  },
  connect(code): RoomConnection {
    const listeners = new Set<(s: GameState | null) => void>();
    const pListeners = new Set<(o: Online) => void>();
    let timer: number | undefined;

    const online = (): Online => {
      const o: Online = {};
      for (const slot of ['p1', 'p2'] as Slot[]) {
        const at = Number(localStorage.getItem(PKEY(code, slot)) ?? 0);
        o[slot] = Date.now() - at < STALE_MS;
      }
      return o;
    };
    const emit = () => listeners.forEach((cb) => cb(read(code)));
    const emitP = () => pListeners.forEach((cb) => cb(online()));
    const onMsg = (e: MessageEvent) => {
      if (e.data?.code !== code) return;
      if (e.data.kind === 'state') emit();
      else emitP();
    };
    channel?.addEventListener('message', onMsg);
    const poll = window.setInterval(emitP, HEARTBEAT_MS);

    return {
      subscribe(cb) {
        listeners.add(cb);
        cb(read(code));
        return () => listeners.delete(cb);
      },
      subscribePresence(cb) {
        pListeners.add(cb);
        cb(online());
        return () => pListeners.delete(cb);
      },
      async dispatch(action) {
        const s = read(code);
        if (!s) return;
        localStorage.setItem(KEY(code), JSON.stringify(reduce(getCase(s.caseId), s, action)));
        emit();
        channel?.postMessage({ code, kind: 'state' });
      },
      announce(slot) {
        const beat = () => {
          localStorage.setItem(PKEY(code, slot), String(Date.now()));
          channel?.postMessage({ code, kind: 'presence' });
          emitP();
        };
        beat();
        window.clearInterval(timer);
        timer = window.setInterval(beat, HEARTBEAT_MS);
      },
      close() {
        window.clearInterval(timer);
        window.clearInterval(poll);
        channel?.removeEventListener('message', onMsg);
        listeners.clear();
        pListeners.clear();
      },
    };
  },
};

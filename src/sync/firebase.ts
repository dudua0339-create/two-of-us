import { initializeApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import {
  get,
  getDatabase,
  onDisconnect,
  onValue,
  ref,
  remove,
  runTransaction,
  set,
} from 'firebase/database';
import { getCase } from '../content';
import type { Slot } from '../content/types';
import { reduce } from '../engine/reducer';
import { normalize, toStorable } from '../engine/state';
import type { Backend, Online, RoomConnection } from './types';

// Firebase Realtime Database backend.
// Layout: rooms/{code}/state (GameState) and rooms/{code}/presence/{slot} (true while connected).
// Every write goes through a transaction that runs the engine reducer, so two
// devices acting at the same moment can never overwrite each other.

export async function createFirebaseBackend(config: FirebaseOptions): Promise<Backend> {
  const app = initializeApp(config);
  await signInAnonymously(getAuth(app));
  const db = getDatabase(app);
  const stateRef = (code: string) => ref(db, `rooms/${code}/state`);

  return {
    kind: 'firebase',
    async createRoom(code, state) {
      const res = await runTransaction(stateRef(code), (cur) => (cur === null ? toStorable(state) : undefined));
      if (res.committed) await set(ref(db, `rooms/${code}/createdAt`), state.createdAt);
      return res.committed;
    },
    async roomExists(code) {
      return (await get(stateRef(code))).exists();
    },
    connect(code): RoomConnection {
      const unsubs: Array<() => void> = [];
      let mySlot: Slot | null = null;
      return {
        subscribe(cb) {
          const off = onValue(stateRef(code), (snap) => cb(normalize(snap.val())));
          unsubs.push(off);
          return off;
        },
        subscribePresence(cb) {
          const off = onValue(ref(db, `rooms/${code}/presence`), (snap) => {
            const v = (snap.val() ?? {}) as Online;
            cb({ p1: Boolean(v.p1), p2: Boolean(v.p2) });
          });
          unsubs.push(off);
          return off;
        },
        async dispatch(action) {
          await runTransaction(stateRef(code), (cur) => {
            const s = normalize(cur);
            // A null first pass means the local cache is cold: return it unchanged
            // and Firebase retries with the server value.
            if (!s) return cur;
            return toStorable(reduce(getCase(s.caseId), s, action));
          });
        },
        announce(slot) {
          mySlot = slot;
          const pRef = ref(db, `rooms/${code}/presence/${slot}`);
          const off = onValue(ref(db, '.info/connected'), (snap) => {
            if (snap.val() !== true) return;
            onDisconnect(pRef)
              .remove()
              .then(() => set(pRef, true));
          });
          unsubs.push(off);
        },
        close() {
          unsubs.forEach((off) => off());
          if (mySlot) void remove(ref(db, `rooms/${code}/presence/${mySlot}`));
        },
      };
    },
  };
}

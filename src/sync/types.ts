import type { Slot } from '../content/types';
import type { Action } from '../engine/reducer';
import type { GameState } from '../engine/state';

export type Online = Partial<Record<Slot, boolean>>;

/** One live connection to a room. The engine reducer runs inside `dispatch`. */
export interface RoomConnection {
  subscribe(cb: (s: GameState | null) => void): () => void;
  subscribePresence(cb: (o: Online) => void): () => void;
  dispatch(action: Action): Promise<void>;
  announce(slot: Slot): void;
  close(): void;
}

export interface Backend {
  kind: 'firebase' | 'local';
  /** Creates the room only if the code is free. Resolves false on collision. */
  createRoom(code: string, state: GameState): Promise<boolean>;
  roomExists(code: string): Promise<boolean>;
  connect(code: string): RoomConnection;
}

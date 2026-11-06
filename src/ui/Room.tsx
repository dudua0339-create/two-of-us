import { useEffect, useMemo, useRef, useState } from 'react';
import { case001 as C } from '../content/case001';
import type { Slot } from '../content/types';
import type { Action } from '../engine/reducer';
import { other, visibleEvidence, evidenceById } from '../engine/selectors';
import type { GameState } from '../engine/state';
import { useT } from '../i18n';
import { getBackend } from '../sync';
import type { Online, RoomConnection } from '../sync/types';
import { LangToggle } from './App';
import { EvidenceCard } from './EvidenceCard';
import { Ending } from './Ending';
import { Game } from './Game';
import { clientId } from './storage';

type Status = 'connecting' | 'ok' | 'notfound' | 'full' | 'error';

export type Dispatch = (a: DistributiveOmit<Action, 'now' | 'slot'>) => void;
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export interface Ctx {
  state: GameState;
  slot: Slot;
  online: Online;
  dispatch: Dispatch;
  code: string;
}

export function Room({ code, onLeave }: { code: string; onLeave: () => void }) {
  const { t } = useT();
  const [status, setStatus] = useState<Status>('connecting');
  const [state, setState] = useState<GameState | null>(null);
  const [online, setOnline] = useState<Online>({});
  const conn = useRef<RoomConnection | null>(null);
  const cid = useMemo(clientId, []);
  const joined = useRef(false);

  useEffect(() => {
    let cancelled = false;
    let c: RoomConnection | null = null;
    (async () => {
      try {
        const backend = await getBackend();
        if (!(await backend.roomExists(code))) return !cancelled && setStatus('notfound');
        if (cancelled) return;
        c = backend.connect(code);
        conn.current = c;
        c.subscribePresence(setOnline);
        c.subscribe((s) => {
          if (!s) return;
          setState(s);
          if (!joined.current) {
            joined.current = true;
            void c!.dispatch({ type: 'join', cid, now: Date.now() });
          }
        });
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();
    return () => {
      cancelled = true;
      c?.close();
    };
  }, [code, cid]);

  const slot: Slot | null = state
    ? ((['p1', 'p2'] as Slot[]).find((s) => state.players[s]?.cid === cid) ?? null)
    : null;

  useEffect(() => {
    if (!state) return;
    if (slot) {
      setStatus('ok');
      conn.current?.announce(slot);
    } else if (state.players.p1 && state.players.p2) setStatus('full');
  }, [slot, state?.players.p1, state?.players.p2]);

  // Chapter 1 opens chapter 2 on a timer; only player 1 sends the tick to avoid duplicate writes.
  useEffect(() => {
    if (slot !== 'p1' || state?.chapter !== 1) return;
    const id = setInterval(() => conn.current?.dispatch({ type: 'tick', now: Date.now() }), 15_000);
    return () => clearInterval(id);
  }, [slot, state?.chapter]);

  const dispatch: Dispatch = (a) => {
    if (!slot) return;
    void conn.current?.dispatch({ ...a, slot, now: Date.now() } as Action);
  };

  if (status === 'notfound' || status === 'full' || status === 'error') {
    const msg = status === 'notfound' ? t('roomNotFound') : status === 'full' ? t('roomFull') : t('connectError');
    return (
      <div className="center-screen">
        <p className="error">{msg}</p>
        <button className="btn" onClick={onLeave}>{t('back')}</button>
      </div>
    );
  }
  if (!state || !slot) {
    return (
      <div className="center-screen">
        <div className="spinner" aria-hidden />
        <p className="muted">{t('connecting')}</p>
      </div>
    );
  }

  const ctx: Ctx = { state, slot, online, dispatch, code };
  if (!state.players[other(slot)]) return <Lobby ctx={ctx} onLeave={onLeave} />;
  if (state.ending) return <Ending ctx={ctx} onLeave={onLeave} />;
  if (state.chapter === 0) return <Briefing ctx={ctx} onLeave={onLeave} />;
  return <Game ctx={ctx} onLeave={onLeave} />;
}

export function TopBar({ ctx, onLeave }: { ctx: Ctx; onLeave: () => void }) {
  const { t, l } = useT();
  const { state, slot, online, code } = ctx;
  const partnerOnline = online[other(slot)];
  return (
    <header className="topbar">
      <div className="topbar-title">
        <span className="eyebrow">{l(C.subtitle)}</span>
        <strong>{l(C.title)}</strong>
      </div>
      <div className="topbar-right">
        <span className="pill mono" title={t('roomCode')}>{code}</span>
        <span className={`presence ${partnerOnline ? 'on' : 'off'}`} title={`${t('partner')}: ${partnerOnline ? t('online') : t('offline')}`}>
          <span className="presence-label">{t('partner')}</span>
        </span>
        {state.chapter > 0 && <span className="pill">{state.chapter}/6</span>}
        <LangToggle />
        <button className="btn ghost small" onClick={onLeave} aria-label={t('leave')} title={t('leave')}>
          <span aria-hidden>⏻</span>
          <span className="leave-label">{t('leave')}</span>
        </button>
      </div>
    </header>
  );
}

function Lobby({ ctx, onLeave }: { ctx: Ctx; onLeave: () => void }) {
  const { t, l } = useT();
  const [copied, setCopied] = useState(false);
  const link = `${location.origin}${location.pathname}?room=${ctx.code}`;
  return (
    <div className="screen">
      <TopBar ctx={ctx} onLeave={onLeave} />
      <main className="narrow center">
        <p className="eyebrow">{l(C.subtitle)}</p>
        <h1 className="display small">{t('waitingPartner')}</h1>
        <p className="muted">{t('shareCode')}</p>
        <div className="big-code mono" aria-label={t('roomCode')}>{ctx.code}</div>
        <button
          className="btn"
          onClick={() => {
            navigator.clipboard?.writeText(link).then(() => setCopied(true), () => {});
          }}
        >
          {copied ? t('copied') : t('copyLink')}
        </button>
        <p className="mono muted small break">{link}</p>
        <div className="spinner" aria-hidden />
      </main>
    </div>
  );
}

function Briefing({ ctx, onLeave }: { ctx: Ctx; onLeave: () => void }) {
  const { t, l } = useT();
  const { state, slot, dispatch } = ctx;
  const role = C.roles[slot];
  const mine = visibleEvidence(C, state, slot);
  const privateIds = mine.filter((id) => evidenceById(C, id)?.holder === slot);
  const sharedIds = mine.filter((id) => evidenceById(C, id)?.holder === 'shared');
  const meReady = Boolean(state.ready[slot]);
  const partnerReady = Boolean(state.ready[other(slot)]);
  return (
    <div className="screen">
      <TopBar ctx={ctx} onLeave={onLeave} />
      <main className="narrow">
        <p className="eyebrow">{l(C.chapters[0].title)}</p>
        <h1 className="display small">{l(C.title)}</h1>
        <div className="prose">{l(C.briefing).split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div>

        <section className={`role-card ${slot}`}>
          <p className="eyebrow">{t('youAre')}</p>
          <h2>{l(role.name)}</h2>
          <p>{l(role.brief)}</p>
        </section>

        <h3 className="section-title">{t('privateCards')}</h3>
        <div className="stack">{privateIds.map((id) => <EvidenceCard key={id} ctx={ctx} id={id} defaultOpen />)}</div>
        <h3 className="section-title">{t('sharedFiles')}</h3>
        <div className="stack">{sharedIds.map((id) => <EvidenceCard key={id} ctx={ctx} id={id} />)}</div>

        <div className="ready-bar">
          <span className={partnerReady ? 'ok' : 'muted'}>{partnerReady ? t('partnerReady') : t('partnerNotReady')}</span>
          <button className={`btn ${meReady ? '' : 'primary'}`} onClick={() => dispatch({ type: 'ready', value: !meReady })}>
            {meReady ? t('notReady') : t('ready')}
          </button>
        </div>
      </main>
    </div>
  );
}

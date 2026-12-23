import { useEffect, useMemo, useRef, useState } from 'react';
import { C } from './activeCase';
import type { Hotspot, Slot } from '../content/types';
import { CH3_NUDGE_MINUTES } from '../engine/reducer';
import {
  evidenceById,
  hintGoal,
  hintsLeft,
  hotspotStatus,
  isSolo,
  nextHintLevel,
  other,
  questionStatus,
  suspectsQuestioned,
  visibleEvidence,
  visibleHotspots,
} from '../engine/selectors';
import type { LogEntry } from '../engine/state';
import { useT, type UIKey } from '../i18n';
import { Art } from './art';
import { CoverImage, PersonImage, PlaceImage } from './Visual';
import { BoardTab } from './Board';
import { EvidenceCard, holderInfo } from './EvidenceCard';
import { FinalTab } from './Final';
import { TopBar, type Ctx } from './Room';
import { load, save } from './storage';

type Tab = 'file' | 'scene' | 'evidence' | 'interrogate' | 'board' | 'final';
const TABS: { id: Tab; key: UIKey; icon: string }[] = [
  { id: 'file', key: 'tabFile', icon: 'folder' },
  { id: 'scene', key: 'tabScene', icon: 'archive' },
  { id: 'evidence', key: 'tabEvidence', icon: 'still' },
  { id: 'interrogate', key: 'tabInterrogate', icon: 'speech' },
  { id: 'board', key: 'tabBoard', icon: 'thread' },
  { id: 'final', key: 'tabFinal', icon: 'stamp' },
];

export function Game({ ctx, onLeave }: { ctx: Ctx; onLeave: () => void }) {
  const { t } = useT();
  const { state, slot, code } = ctx;
  const [tab, setTab] = useState<Tab>(() => (load(`tou:tab:${code}`) as Tab) || 'file');
  const choose = (x: Tab) => {
    setTab(x);
    save(`tou:tab:${code}`, x);
    window.scrollTo({ top: 0 });
  };

  // Evidence the player has not looked at since receiving it.
  const seenKey = `tou:seen:${code}:${slot}`;
  const [seen, setSeen] = useState<string[]>(() => {
    try {
      return JSON.parse(load(seenKey) ?? '[]');
    } catch {
      return [];
    }
  });
  const visible = visibleEvidence(C, state, slot);
  const unseen = visible.filter((id) => !seen.includes(id));
  useEffect(() => {
    if (tab !== 'evidence' || unseen.length === 0) return;
    const timer = setTimeout(() => {
      setSeen(visible);
      save(seenKey, JSON.stringify(visible));
    }, 2500);
    return () => clearTimeout(timer);
  }, [tab, unseen.length]);

  return (
    <div className="screen game">
      <TopBar ctx={ctx} onLeave={onLeave} />
      <nav className="tabs" aria-label={t('sections')}>
        {TABS.map((x) => (
          <button key={x.id} className={tab === x.id ? 'on' : ''} aria-current={tab === x.id ? 'page' : undefined} onClick={() => choose(x.id)}>
            <Art id={x.icon} className="tab-icon" />
            <span className="tab-label">{t(x.key)}</span>
            {x.id === 'evidence' && unseen.length > 0 && <span className="dot">{unseen.length}</span>}
            {x.id === 'final' && state.chapter >= 5 && <span className="dot accent">!</span>}
          </button>
        ))}
      </nav>
      <main className="content">
        {tab === 'file' && <FileTab ctx={ctx} />}
        {tab === 'scene' && <SceneTab ctx={ctx} />}
        {tab === 'evidence' && <EvidenceTab ctx={ctx} unseen={unseen} />}
        {tab === 'interrogate' && <InterrogateTab ctx={ctx} />}
        {tab === 'board' && <BoardTab ctx={ctx} />}
        {tab === 'final' && <FinalTab ctx={ctx} />}
      </main>
      <Toasts ctx={ctx} />
    </div>
  );
}

// ---------------------------------------------------------------- Case file

function FileTab({ ctx }: { ctx: Ctx }) {
  const { t, l, hintLevel } = useT();
  const { state, slot, dispatch } = ctx;
  const chapter = C.chapters[state.chapter];
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);
  const showNudge = state.chapter === 3 && now - state.chapterAt > CH3_NUDGE_MINUTES * 60_000;
  const used = Object.values(state.hints).sort((a, b) => a.at - b.at);
  const level = nextHintLevel(state);
  const left = hintsLeft(state);
  const [briefOpen, setBriefOpen] = useState(false);
  const solo = isSolo(state);

  return (
    <div className="narrow">
      <div className="chapter-head">
        <CoverImage c={C} className="chapter-art" />
        <div>
          <p className="kicker">{l(chapter.title)}</p>
          <div className="chapter-track" aria-label={t('progress', { n: state.chapter, total: 6 })}>
            {C.chapters.map((c) => <span key={c.id} className={c.id < state.chapter ? 'done' : c.id === state.chapter ? 'now' : ''} />)}
          </div>
        </div>
      </div>

      <section className="objective">
        <p className="objective-text">{l(chapter.objective)}</p>
        {state.chapter === 2 && <p className="muted small">{t('questioned', { n: suspectsQuestioned(C, state) })}</p>}
        {showNudge && !solo && C.nudge && <p className="nudge">{l(C.nudge)}</p>}
      </section>

      <section className={`role-strip ${solo ? 'solo' : slot}`}>
        {solo ? (
          <p>{t('soloRole')}</p>
        ) : (
          <p>
            <strong>{l(C.roles[slot].name)}</strong> · {t(slot === 'p1' ? 'roleShortP1' : 'roleShortP2')}
          </p>
        )}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>{t('hints')}</h3>
          <span className="muted small">{t('hintsLeft', { n: left })}</span>
        </div>
        {used.length > 0 && (
          <ol className="hint-list">
            {used.map((h, i) => (
              <li key={i}>
                <span className="tag">{hintLevel(h.level)}</span> {l(C.hints[hintGoal(h.chapter)][h.level])}
              </li>
            ))}
          </ol>
        )}
        {left > 0 && level < 3 ? (
          <button
            className="btn small"
            onClick={() => {
              if (confirm(t('hintConfirm'))) dispatch({ type: 'hint' });
            }}
          >
            {t('useHint')}: {hintLevel(level)}
          </button>
        ) : (
          <p className="muted small">{left > 0 ? t('noHints') : ''}</p>
        )}
      </section>

      <section className="panel">
        <button className="panel-head as-button" aria-expanded={briefOpen} onClick={() => setBriefOpen(!briefOpen)}>
          <h3>{t('rereadBriefing')}</h3>
          <span aria-hidden>{briefOpen ? '−' : '+'}</span>
        </button>
        {briefOpen && <div className="prose">{l(C.briefing).split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div>}
      </section>

      <ActivityLog ctx={ctx} />
    </div>
  );
}

function describe(e: LogEntry, slot: Slot, solo: boolean, t: ReturnType<typeof useT>['t'], l: ReturnType<typeof useT>['l']) {
  const who = e.by === 'system' ? '' : solo || e.by === slot ? t('you') : t('partner');
  const ref = e.ref ?? '';
  switch (e.kind) {
    case 'chapter':
      return `${t('log_chapter')}: ${l(C.chapters[Number(ref)].title)}`;
    case 'examine': {
      const h = C.hotspots.find((x) => x.id === ref);
      return `${who} ${t('log_examine')} ${h ? `“${l(h.label)}”` : ''}`;
    }
    case 'send':
      return `${who} ${t('log_send')} ${evidenceById(C, ref)?.code ?? ''}`;
    case 'ask': {
      const s = C.suspects.find((x) => x.questions.some((q) => q.id === ref));
      return `${who} ${t('log_ask')} ${s?.name ?? ''}`;
    }
    case 'link': {
      const q = C.links.find((x) => x.id === ref);
      return `${who} ${t('log_link')}${q ? `: “${l(q.question)}”` : ''}`;
    }
    default:
      return `${who} ${t(`log_${e.kind}` as 'log_join')}`;
  }
}

function ActivityLog({ ctx }: { ctx: Ctx }) {
  const { t, l } = useT();
  const [open, setOpen] = useState(false);
  const entries = Object.values(ctx.state.log).sort((a, b) => b.at - a.at).slice(0, 20);
  return (
    <section className="panel">
      <button className="panel-head as-button" aria-expanded={open} onClick={() => setOpen(!open)}>
        <h3>{t('activity')}</h3>
        <span aria-hidden>{open ? '−' : '+'}</span>
      </button>
      {open && (
        <ul className="log">
          {entries.map((e, i) => (
            <li key={i} className={e.by === 'system' ? 'system' : e.by === ctx.slot ? 'me' : 'partner'}>
              <time className="num">{new Date(e.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</time>
              <span>{describe(e, ctx.slot, isSolo(ctx.state), t, l)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- Scene

function SceneTab({ ctx }: { ctx: Ctx }) {
  const { t, l } = useT();
  const { state, slot } = ctx;
  const [loc, setLoc] = useState<string>(() => C.locations.find((x) => x.minChapter <= state.chapter)!.id);
  const location = C.locations.find((x) => x.id === loc)!;
  const spots = visibleHotspots(C, state, loc);
  const todo = (id: string) => visibleHotspots(C, state, id).filter((h) => hotspotStatus(C, state, slot, h) === 'open').length;

  return (
    <div className="narrow">
      <div className="places" role="tablist" aria-label={t('tabScene')}>
        {C.locations.map((x) => {
          const locked = state.chapter < x.minChapter;
          const n = locked ? 0 : todo(x.id);
          return (
            <button key={x.id} role="tab" aria-selected={x.id === loc} className={`place ${x.id === loc ? 'on' : ''}`} disabled={locked} onClick={() => setLoc(x.id)}>
              <PlaceImage id={x.id} />
              <span className="place-name">{l(x.name)}</span>
              {locked ? <span className="small muted">{t('unlocksIn', { n: x.minChapter })}</span> : n > 0 && <span className="dot">{n}</span>}
            </button>
          );
        })}
      </div>

      <section className="scene">
        <PlaceImage id={location.id} className="scene-art" alt={l(location.name)} />
        <div className="scene-caption">
          <h2>{l(location.name)}</h2>
          <p className="muted small">{l(location.desc)}</p>
        </div>
      </section>

      <div className="spots">
        {spots.map((h) => <HotspotRow key={h.id} ctx={ctx} h={h} />)}
      </div>
    </div>
  );
}

function HotspotRow({ ctx, h }: { ctx: Ctx; h: Hotspot }) {
  const { t, l } = useT();
  const { state, slot, dispatch } = ctx;
  const status = hotspotStatus(C, state, slot, h);
  const mine = visibleEvidence(C, state, slot);
  const revealed = (h.reveals ?? []).filter((id) => mine.includes(id));
  const partnerRole = l(C.roles[other(slot)].name);
  const canSeeResult = status === 'done' && (!h.examiner || h.examiner === slot || isSolo(state));

  return (
    <article className={`spot ${status}`}>
      <div className="spot-head">
        <span className={`pin-dot ${status === 'done' ? 'done' : ''}`} aria-hidden />
        <strong>{l(h.label)}</strong>
        {status === 'open' && (
          <button className="btn small primary" onClick={() => dispatch({ type: 'examine', hotspot: h.id })}>
            {t('examine')}
          </button>
        )}
        {status === 'partner' && <span className="tag partner">{t('needsPartner', { role: partnerRole })}</span>}
        {status === 'done' && !canSeeResult && <span className="tag">{t('partnerExamined')}</span>}
      </div>
      {canSeeResult && (
        <div className="spot-result">
          <p>{l(h.text)}</p>
          {revealed.length > 0 && (
            <div className="found-row">
              {revealed.map((id) => {
                const e = evidenceById(C, id)!;
                return (
                  <span key={id} className="found-chip">
                    <Art id={e.art} />
                    <span>
                      <span className="num small">{e.code}</span> {l(e.title)}
                    </span>
                  </span>
                );
              })}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

// ---------------------------------------------------------------- Evidence

function EvidenceTab({ ctx, unseen }: { ctx: Ctx; unseen: string[] }) {
  const { t } = useT();
  const { state, slot } = ctx;
  const solo = isSolo(state);
  type F = 'all' | 'mine' | 'partner' | 'shared';
  const [filter, setFilter] = useState<F>('all');
  const ids = visibleEvidence(C, state, slot).filter((id) => {
    const cls = holderInfo(ctx, id).cls;
    return filter === 'all' || cls === filter;
  });
  const labels: Record<F, UIKey> = solo
    ? { all: 'filterAll', mine: 'fileAnalyst', partner: 'fileObserver', shared: 'filterShared' }
    : { all: 'filterAll', mine: 'filterMine', partner: 'filterPartner', shared: 'filterShared' };
  return (
    <div className="narrow">
      <div className="segmented wide" role="tablist">
        {(['all', 'mine', 'partner', 'shared'] as const).map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>
            {t(labels[f])}
          </button>
        ))}
      </div>
      {ids.length === 0 && <p className="muted">{t('noEvidence')}</p>}
      <div className="polaroid-grid">
        {[...ids].reverse().map((id) => <EvidenceCard key={id} ctx={ctx} id={id} isNew={unseen.includes(id)} />)}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Interrogation

function InterrogateTab({ ctx }: { ctx: Ctx }) {
  const { t, l } = useT();
  const { state, slot, dispatch } = ctx;
  const [sid, setSid] = useState(C.suspects[0].id);
  const suspect = C.suspects.find((x) => x.id === sid)!;
  if (state.chapter < 2) return <div className="narrow"><p className="muted">{t('unlocksIn', { n: 2 })}</p></div>;
  const solo = isSolo(state);

  return (
    <div className="narrow">
      <div className="lineup" role="tablist" aria-label={t('tabInterrogate')}>
        {C.suspects.map((s) => {
          const n = s.questions.filter((q) => state.asked[q.id]).length;
          const ready = s.questions.filter((q) => questionStatus(C, state, slot, q) === 'open').length;
          return (
            <button key={s.id} role="tab" aria-selected={s.id === sid} className={`suspect ${s.id === sid ? 'on' : ''}`} onClick={() => setSid(s.id)}>
              <PersonImage id={s.id} className="portrait" alt={s.name} />
              <span className="suspect-name">{s.name.split(' ').pop()}</span>
              <span className="num small muted">{n}/{s.questions.length}</span>
              {ready > 0 && <span className="dot">{ready}</span>}
            </button>
          );
        })}
      </div>

      <section className="dossier">
        <PersonImage id={suspect.id} className="dossier-portrait" alt={suspect.name} />
        <div>
          <h2>{suspect.name}</h2>
          <p className="small muted">{suspect.age} · {l(suspect.role)}</p>
          <p className="small">{l(suspect.bio)}</p>
        </div>
      </section>

      <div className="chat">
        {suspect.questions.map((q) => {
          const st = questionStatus(C, state, slot, q);
          const asked = state.asked[q.id];
          if (st === 'locked' && !asked) return null;
          return (
            <div key={q.id} className={`exchange ${st}`}>
              <div className="bubble ask">
                <span className="tag">{t('level')} {q.level}</span> {l(q.q)}
              </div>
              {asked ? (
                <div className="bubble answer">
                  <PersonImage id={suspect.id} className="bubble-face" />
                  <div>
                    <p>{l(q.a)}</p>
                    {!solo && <p className="muted small">{t('askedBy', { who: asked.by === slot ? t('you') : t('partner') })}</p>}
                  </div>
                </div>
              ) : st === 'open' ? (
                <button className="btn small primary ask-btn" onClick={() => dispatch({ type: 'ask', question: q.id })}>{t('ask')}</button>
              ) : (
                <p className="muted small ask-btn">{t('needsEvidence')}</p>
              )}
            </div>
          );
        })}
        <p className="muted small">{t('interrogationIntro')}</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Toasts

function Toasts({ ctx }: { ctx: Ctx }) {
  const { t, l } = useT();
  const mountedAt = useMemo(() => Date.now(), []);
  const [items, setItems] = useState<{ key: string; text: string }[]>([]);
  const shown = useRef(new Set<string>());
  const solo = isSolo(ctx.state);

  useEffect(() => {
    for (const [key, e] of Object.entries(ctx.state.log)) {
      if (e.at < mountedAt || shown.current.has(key)) continue;
      let text = '';
      if (!solo && e.kind === 'send' && e.by === other(ctx.slot)) text = t('toastSent', { x: `${evidenceById(C, e.ref!)?.code} · ${l(evidenceById(C, e.ref!)!.title)}` });
      else if (e.kind === 'link') text = solo || e.by === ctx.slot ? t('toastLinkMine') : t('toastLink');
      else if (e.kind === 'chapter') text = t('toastChapter', { x: l(C.chapters[Number(e.ref)].title) });
      shown.current.add(key);
      if (!text) continue;
      setItems((xs) => [...xs, { key, text }]);
      setItems((xs) => xs.slice(-2));
      setTimeout(() => setItems((xs) => xs.filter((x) => x.key !== key)), 3500);
    }
  }, [ctx.state.log]);

  return (
    <div className="toasts" aria-live="polite">
      {items.map((x) => <div key={x.key} className="toast">{x.text}</div>)}
    </div>
  );
}

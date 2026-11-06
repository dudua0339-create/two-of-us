import { useEffect, useMemo, useRef, useState } from 'react';
import { case001 as C } from '../content/case001';
import type { Hotspot, Slot } from '../content/types';
import { CH3_NUDGE_MINUTES } from '../engine/reducer';
import {
  evidenceById,
  hintGoal,
  hintsLeft,
  hotspotStatus,
  nextHintLevel,
  other,
  questionStatus,
  suspectsQuestioned,
  visibleEvidence,
  visibleHotspots,
} from '../engine/selectors';
import type { LogEntry } from '../engine/state';
import { useT } from '../i18n';
import { EvidenceCard } from './EvidenceCard';
import { FinalTab } from './Final';
import { TopBar, type Ctx } from './Room';
import { load, save } from './storage';

type Tab = 'file' | 'scene' | 'evidence' | 'interrogate' | 'board' | 'final';
const TABS: { id: Tab; key: Parameters<ReturnType<typeof useT>['t']>[0]; icon: string }[] = [
  { id: 'file', key: 'tabFile', icon: '◧' },
  { id: 'scene', key: 'tabScene', icon: '⌖' },
  { id: 'evidence', key: 'tabEvidence', icon: '▤' },
  { id: 'interrogate', key: 'tabInterrogate', icon: '❝' },
  { id: 'board', key: 'tabBoard', icon: '⧉' },
  { id: 'final', key: 'tabFinal', icon: '⚖' },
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

  // Evidence the player has not opened the archive since receiving.
  const seenKey = `tou:seen:${code}:${slot}`;
  const [seen, setSeen] = useState<string[]>(() => JSON.parse(load(seenKey) ?? '[]'));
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
      <nav className="tabs" aria-label="Sections">
        {TABS.map((x) => (
          <button key={x.id} className={tab === x.id ? 'on' : ''} aria-current={tab === x.id ? 'page' : undefined} onClick={() => choose(x.id)}>
            <span className="tab-icon" aria-hidden>{x.icon}</span>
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
  const goal = hintGoal(state.chapter);
  const used = Object.values(state.hints).sort((a, b) => a.at - b.at);
  const level = nextHintLevel(state);
  const left = hintsLeft(state);
  const [briefOpen, setBriefOpen] = useState(false);

  return (
    <div className="narrow">
      <p className="eyebrow">{l(chapter.title)}</p>
      <div className="chapter-track" aria-hidden>
        {C.chapters.map((c) => <span key={c.id} className={c.id < state.chapter ? 'done' : c.id === state.chapter ? 'now' : ''} />)}
      </div>
      <section className="objective">
        <p className="label">{t('objective')}</p>
        <p className="objective-text">{l(chapter.objective)}</p>
        {state.chapter === 2 && <p className="muted small">{t('questioned', { n: suspectsQuestioned(C, state) })}</p>}
        {showNudge && <p className="nudge">{t('nudge')}</p>}
      </section>

      <section className={`role-card ${slot} compact`}>
        <p className="eyebrow">{t('youAre')}</p>
        <h3>{l(C.roles[slot].name)}</h3>
        <p className="small">{l(C.roles[slot].brief)}</p>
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
            {t('useHint')} · {hintLevel(level)}
          </button>
        ) : (
          <p className="muted small">{left > 0 ? t('noHints') : ''}</p>
        )}
        <span hidden>{goal}</span>
      </section>

      <section className="panel">
        <button className="panel-head as-button" aria-expanded={briefOpen} onClick={() => setBriefOpen(!briefOpen)}>
          <h3>{l(C.chapters[0].title)}</h3>
          <span aria-hidden>{briefOpen ? '−' : '+'}</span>
        </button>
        {briefOpen && <div className="prose">{l(C.briefing).split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div>}
      </section>

      <ActivityLog ctx={ctx} />
    </div>
  );
}

function describe(e: LogEntry, slot: Slot, t: ReturnType<typeof useT>['t'], l: ReturnType<typeof useT>['l']) {
  const who = e.by === 'system' ? '' : e.by === slot ? t('you') : t('partner');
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
    case 'link':
      return `${who} ${t('log_link')}`;
    default:
      return `${who} ${t(`log_${e.kind}` as 'log_join')}`;
  }
}

function ActivityLog({ ctx }: { ctx: Ctx }) {
  const { t, l } = useT();
  const entries = Object.values(ctx.state.log).sort((a, b) => b.at - a.at).slice(0, 20);
  return (
    <section className="panel">
      <h3>{t('activity')}</h3>
      <ul className="log">
        {entries.map((e, i) => (
          <li key={i} className={e.by === 'system' ? 'system' : e.by === ctx.slot ? 'me' : 'partner'}>
            <time className="mono">{new Date(e.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</time>
            <span>{describe(e, ctx.slot, t, l)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------- Scene

function SceneTab({ ctx }: { ctx: Ctx }) {
  const { t, l } = useT();
  const { state } = ctx;
  const [loc, setLoc] = useState<string>(() => C.locations.find((x) => x.minChapter <= state.chapter)!.id);
  const location = C.locations.find((x) => x.id === loc)!;
  return (
    <div className="narrow">
      <div className="location-grid">
        {C.locations.map((x) => {
          const locked = state.chapter < x.minChapter;
          return (
            <button key={x.id} className={`location ${x.id === loc ? 'on' : ''}`} disabled={locked} onClick={() => setLoc(x.id)}>
              <strong>{l(x.name)}</strong>
              <span className="small muted">{locked ? t('unlocksIn', { n: x.minChapter }) : l(x.desc)}</span>
            </button>
          );
        })}
      </div>
      <h2 className="section-title">{l(location.name)}</h2>
      <div className="stack">
        {visibleHotspots(C, state, loc).map((h) => <HotspotRow key={h.id} ctx={ctx} h={h} />)}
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
  const examinedByMe = state.examined[h.id]?.by === slot;
  const canSeeResult = status === 'done' && (!h.examiner || h.examiner === slot);

  return (
    <article className={`hotspot ${status}`}>
      <div className="hotspot-head">
        <strong>{l(h.label)}</strong>
        {status === 'open' && (
          <button className="btn small primary" onClick={() => dispatch({ type: 'examine', hotspot: h.id })}>
            {t('examine')}
          </button>
        )}
        {status === 'partner' && <span className="tag partner">{t('needsPartner', { role: partnerRole })}</span>}
        {status === 'done' && <span className="tag">{examinedByMe || !h.examiner ? t('examined') : t('partnerExamined')}</span>}
      </div>
      {canSeeResult && (
        <div className="hotspot-result">
          <p>{l(h.text)}</p>
          {revealed.length > 0 && (
            <p className="found">
              {t('foundEvidence')}:{' '}
              {revealed.map((id) => {
                const e = evidenceById(C, id)!;
                return <span key={id} className="chip">{e.code} · {l(e.title)}</span>;
              })}
            </p>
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
  const [filter, setFilter] = useState<'all' | 'mine' | 'partner' | 'shared'>('all');
  const ids = visibleEvidence(C, state, slot).filter((id) => {
    const h = evidenceById(C, id)!.holder;
    if (filter === 'mine') return h === slot;
    if (filter === 'partner') return h === other(slot);
    if (filter === 'shared') return h === 'shared';
    return true;
  });
  return (
    <div className="narrow">
      <div className="segmented wide" role="tablist">
        {(['all', 'mine', 'partner', 'shared'] as const).map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>
            {t(f === 'all' ? 'filterAll' : f === 'mine' ? 'filterMine' : f === 'partner' ? 'filterPartner' : 'filterShared')}
          </button>
        ))}
      </div>
      <div className="stack">
        {ids.length === 0 && <p className="muted">{t('noEvidence')}</p>}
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

  return (
    <div className="narrow">
      <p className="muted small">{t('interrogationIntro')}</p>
      <div className="suspect-row">
        {C.suspects.map((s) => {
          const n = s.questions.filter((q) => state.asked[q.id]).length;
          return (
            <button key={s.id} className={`suspect ${s.id === sid ? 'on' : ''}`} onClick={() => setSid(s.id)}>
              <span className="avatar" aria-hidden>{s.name.split(' ').pop()![0]}</span>
              <span className="suspect-name">{s.name}</span>
              <span className="small muted">{l(s.role)}</span>
              <span className="small mono">{n}/{s.questions.length}</span>
            </button>
          );
        })}
      </div>
      <section className="panel">
        <h2>{suspect.name}, {suspect.age}</h2>
        <p className="muted">{l(suspect.bio)}</p>
      </section>
      <div className="stack">
        {suspect.questions.map((q) => {
          const st = questionStatus(C, state, slot, q);
          const asked = state.asked[q.id];
          return (
            <article key={q.id} className={`question ${st}`}>
              <div className="question-head">
                <span className="tag">{t('level')} {q.level}</span>
                <span className="q">{l(q.q)}</span>
              </div>
              {asked ? (
                <div className="answer">
                  <p>{l(q.a)}</p>
                  <p className="muted small">{t('askedBy', { who: asked.by === slot ? t('you') : t('partner') })}</p>
                </div>
              ) : st === 'open' ? (
                <button className="btn small primary" onClick={() => dispatch({ type: 'ask', question: q.id })}>{t('ask')}</button>
              ) : (
                <span className="muted small">{st === 'needs-evidence' ? t('needsEvidence') : t('questionLocked')}</span>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Deduction board

function BoardTab({ ctx }: { ctx: Ctx }) {
  const { t, l } = useT();
  const { state, slot, dispatch } = ctx;
  const [picked, setPicked] = useState<string[]>([]);
  const [claim, setClaim] = useState('');
  const [submittedAt, setSubmittedAt] = useState(0);
  const mine = visibleEvidence(C, state, slot);
  const attempt = state.lastAttempt && state.lastAttempt.by === slot && state.lastAttempt.at >= submittedAt && submittedAt > 0 ? state.lastAttempt : null;

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= 4 ? p : [...p, id]));

  useEffect(() => {
    if (attempt?.ok) {
      setPicked([]);
      setClaim('');
    }
  }, [attempt?.at]);

  const established = C.links.filter((x) => state.links[x.id]);
  return (
    <div className="narrow">
      <section className="panel">
        <p className="small muted">{t('boardIntro')}</p>
        <div className="chips">
          {mine.map((id) => {
            const e = evidenceById(C, id)!;
            return (
              <button key={id} className={`chip pick ${picked.includes(id) ? 'on' : ''}`} aria-pressed={picked.includes(id)} onClick={() => toggle(id)}>
                <span className="mono">{e.code}</span> {l(e.title)}
              </button>
            );
          })}
        </div>
        <select className="select" value={claim} onChange={(e) => setClaim(e.target.value)}>
          <option value="">{t('pickClaim')}</option>
          {C.claims.map((c) => <option key={c.id} value={c.id}>{l(c.text)}</option>)}
        </select>
        <div className="row">
          <span className="muted small">{t('selected', { n: picked.length })}</span>
          <button
            className="btn primary"
            disabled={picked.length < 2 || !claim}
            onClick={() => {
              setSubmittedAt(Date.now() - 1);
              dispatch({ type: 'link', claim, evidence: picked });
            }}
          >
            {t('test')}
          </button>
        </div>
        {attempt && (
          <p className={attempt.ok ? 'ok' : 'error'} role="status">
            {attempt.ok ? `✓ ${t('linkOk')}` : t('linkFail')}
          </p>
        )}
      </section>

      <section className="panel">
        <h3>{t('established')}</h3>
        {established.length === 0 && <p className="muted small">{t('noneYet')}</p>}
        <ul className="links">
          {established.map((x) => (
            <li key={x.id}>
              <strong>{l(C.claims.find((c) => c.id === x.claim)!.text)}</strong>
              <span className="mono small muted">{x.requires.map((id) => evidenceById(C, id)!.code).join(' + ')}</span>
              <span className="small">{l(x.result)}</span>
            </li>
          ))}
        </ul>
      </section>

      <Notes ctx={ctx} />
    </div>
  );
}

function Notes({ ctx }: { ctx: Ctx }) {
  const { t } = useT();
  const [text, setText] = useState(ctx.state.notes);
  const focused = useRef(false);
  const timer = useRef<number>(undefined);
  useEffect(() => {
    if (!focused.current) setText(ctx.state.notes);
  }, [ctx.state.notes]);
  return (
    <section className="panel">
      <h3>{t('notes')}</h3>
      <textarea
        className="notes"
        value={text}
        placeholder={t('notesPlaceholder')}
        onFocus={() => (focused.current = true)}
        onBlur={() => {
          focused.current = false;
          ctx.dispatch({ type: 'notes', text });
        }}
        onChange={(e) => {
          setText(e.target.value);
          clearTimeout(timer.current);
          const v = e.target.value;
          timer.current = window.setTimeout(() => ctx.dispatch({ type: 'notes', text: v }), 800);
        }}
      />
    </section>
  );
}

// ---------------------------------------------------------------- Toasts

function Toasts({ ctx }: { ctx: Ctx }) {
  const { t, l } = useT();
  const mountedAt = useMemo(() => Date.now(), []);
  const [items, setItems] = useState<{ key: string; text: string }[]>([]);
  const shown = useRef(new Set<string>());

  useEffect(() => {
    for (const [key, e] of Object.entries(ctx.state.log)) {
      if (e.at < mountedAt || shown.current.has(key)) continue;
      let text = '';
      if (e.kind === 'send' && e.by === other(ctx.slot)) text = t('toastSent', { x: `${evidenceById(C, e.ref!)?.code} · ${l(evidenceById(C, e.ref!)!.title)}` });
      else if (e.kind === 'link' && e.by === other(ctx.slot)) text = t('toastLink');
      else if (e.kind === 'chapter') text = t('toastChapter', { x: l(C.chapters[Number(e.ref)].title) });
      shown.current.add(key);
      if (!text) continue;
      setItems((xs) => [...xs, { key, text }]);
      setTimeout(() => setItems((xs) => xs.filter((x) => x.key !== key)), 5000);
    }
  }, [ctx.state.log]);

  return (
    <div className="toasts" aria-live="polite">
      {items.map((x) => <div key={x.key} className="toast">{x.text}</div>)}
    </div>
  );
}

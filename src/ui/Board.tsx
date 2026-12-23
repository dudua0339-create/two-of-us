import { useEffect, useRef, useState } from 'react';
import { case001 as C } from '../content/case001';
import type { DeductionLink } from '../content/types';
import { boardQuestions, dimmedFor, evidenceById, missingFor, visibleEvidence } from '../engine/selectors';
import { useT } from '../i18n';
import { Art } from './art';
import type { Ctx } from './Room';

/**
 * The pin board. Each open question is a card with empty pin spots; the player
 * picks a question, then taps evidence to pin it. Each pin is judged at once.
 * Answered questions are tied with red thread and stay on the board, so by the
 * end the board is the map of the whole solution.
 */
export function BoardTab({ ctx }: { ctx: Ctx }) {
  const { t, l } = useT();
  const { state } = ctx;
  const questions = boardQuestions(C, state);
  const open = questions.filter((q) => !state.links[q.id]);
  const solved = questions.filter((q) => state.links[q.id]);
  const [active, setActive] = useState<string>(() => open[0]?.id ?? '');
  const current = open.find((q) => q.id === active) ?? open[0];

  useEffect(() => {
    if (current && current.id !== active) setActive(current.id);
  }, [current?.id]);

  return (
    <div className="narrow">
      <p className="lede">{t('boardLede')}</p>

      {open.length > 1 && (
        <div className="q-tabs" role="tablist" aria-label={t('openQuestions')}>
          {open.map((q) => {
            const pinned = Object.keys(state.pins[q.id] ?? {}).length;
            return (
              <button key={q.id} role="tab" aria-selected={current?.id === q.id} className={`q-tab ${current?.id === q.id ? 'on' : ''}`} onClick={() => setActive(q.id)}>
                <span className="pin-dot" aria-hidden />
                <span>{l(q.question)}</span>
                <span className="q-count">{pinned}/{q.requires.length}</span>
              </button>
            );
          })}
        </div>
      )}
      {open.length === 0 && <p className="muted">{t(solved.length ? 'boardWaiting' : 'boardEmpty')}</p>}

      {current && <QuestionCard key={current.id} ctx={ctx} q={current} />}

      {solved.length > 0 && (
        <section className="cork map">
          <h2 className="cork-title">{t('solutionMap')}</h2>
          <div className="map-grid">
            {solved.map((q) => <SolvedCluster key={q.id} q={q} />)}
          </div>
        </section>
      )}

      <Notes ctx={ctx} />
    </div>
  );
}

function QuestionCard({ ctx, q }: { ctx: Ctx; q: DeductionLink }) {
  const { t, l } = useT();
  const { state, slot, dispatch } = ctx;
  const pinned = state.pins[q.id] ?? {};
  const pinnedIds = q.requires.filter((id) => pinned[id]);
  const tray = visibleEvidence(C, state, slot).filter((id) => !pinned[id]);
  const dimmed = dimmedFor(C, state, q.id, slot);
  const missing = missingFor(C, state, q.id, slot);
  const misses = state.misses[q.id] ?? 0;
  const [flash, setFlash] = useState<{ id: string; ok: boolean } | null>(null);
  const lastSeen = useRef(state.lastAttempt?.at ?? 0);

  // React to the result of my own pin, as the engine judged it.
  useEffect(() => {
    const a = state.lastAttempt;
    if (!a || a.at <= lastSeen.current || a.by !== slot || a.linkId !== q.id) return;
    lastSeen.current = a.at;
    setFlash({ id: a.evidence, ok: a.ok });
    const timer = setTimeout(() => setFlash(null), 900);
    return () => clearTimeout(timer);
  }, [state.lastAttempt?.at]);

  return (
    <section className="cork">
      <div className="question-card">
        <span className="pin-head" aria-hidden />
        <h2>{l(q.question)}</h2>
        <div className="slots" aria-label={t('pinSpots')}>
          {q.requires.map((_, i) => {
            const id = pinnedIds[i];
            const e = id ? evidenceById(C, id) : undefined;
            return (
              <div key={i} className={`slot ${e ? 'filled' : ''}`}>
                {e ? (
                  <>
                    <Art id={e.art} />
                    <span className="slot-label">{e.code}</span>
                  </>
                ) : (
                  <span className="slot-empty">?</span>
                )}
              </div>
            );
          })}
        </div>
        <p className="small muted" role="status">
          {flash ? (flash.ok ? t('pinRight') : t('pinWrong')) : misses >= 2 ? t('boardDimmed') : t('pinHow')}
        </p>
        {missing.unseen > 0 && (
          <p className="nudge small">
            {missing.inPartnerFile > 0 ? t('missingPartner', { n: missing.inPartnerFile }) : t('missingUnfound', { n: missing.unseen })}
          </p>
        )}
      </div>

      <div className="tray" role="list" aria-label={t('yourEvidence')}>
        {tray.map((id) => {
          const e = evidenceById(C, id)!;
          const state2 = flash?.id === id ? (flash.ok ? 'right' : 'wrong') : '';
          return (
            <button
              key={id}
              role="listitem"
              className={`mini ${dimmed.has(id) ? 'dim' : ''} ${state2}`}
              disabled={dimmed.has(id)}
              onClick={() => dispatch({ type: 'pin', link: q.id, evidence: id })}
              aria-label={`${t('pinThis')}: ${e.code} ${l(e.title)}`}
            >
              <Art id={e.art} />
              <span className="mini-code">{e.code}</span>
              <span className="mini-title">{l(e.title)}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/** A solved question: its pieces strung together with red thread, and what it proved. */
function SolvedCluster({ q }: { q: DeductionLink }) {
  const { l } = useT();
  const n = q.requires.length;
  return (
    <article className="cluster">
      <div className="cluster-pins" style={{ ['--n' as string]: n }}>
        <svg className="thread" viewBox={`0 0 ${n * 100} 40`} preserveAspectRatio="none" aria-hidden>
          <path d={Array.from({ length: n - 1 }, (_, i) => `${i === 0 ? `M${50} 6 ` : ''}Q${i * 100 + 100} 30 ${i * 100 + 150} 6`).join(' ')} />
        </svg>
        {q.requires.map((id, i) => {
          const e = evidenceById(C, id)!;
          return (
            <div key={id} className="cluster-photo" style={{ ['--r' as string]: `${(i % 2 ? 1 : -1) * (2 + (i % 3))}deg` }}>
              <Art id={e.art} />
              <span>{e.code}</span>
            </div>
          );
        })}
      </div>
      <h3>{l(q.question)}</h3>
      <p className="small">{l(q.result)}</p>
    </article>
  );
}

function Notes({ ctx }: { ctx: Ctx }) {
  const { t } = useT();
  const [text, setText] = useState(ctx.state.notes);
  const [open, setOpen] = useState(Boolean(ctx.state.notes));
  const focused = useRef(false);
  const timer = useRef<number>(undefined);
  useEffect(() => {
    if (!focused.current) setText(ctx.state.notes);
  }, [ctx.state.notes]);
  return (
    <section className="panel">
      <button className="panel-head as-button" aria-expanded={open} onClick={() => setOpen(!open)}>
        <h3>{t(ctx.state.mode === 'solo' ? 'notesSolo' : 'notes')}</h3>
        <span aria-hidden>{open ? '−' : '+'}</span>
      </button>
      {open && (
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
      )}
    </section>
  );
}

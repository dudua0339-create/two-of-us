import { useState } from 'react';
import { case001 as C } from '../content/case001';
import { isSolo, teamEvidence } from '../engine/selectors';
import { useT } from '../i18n';
import { Art } from './art';
import { TopBar, type Ctx } from './Room';

export function Ending({ ctx, onLeave }: { ctx: Ctx; onLeave: () => void }) {
  const { t, l } = useT();
  const { state, dispatch } = ctx;
  const ending = state.ending!;
  const data = C.endings.find((e) => e.id === ending.id)!;
  const solved = ending.id === 'A' || ending.id === 'E';
  const [truth, setTruth] = useState(false);
  const canRetry = ending.id === 'D' && !state.retryUsed;
  const minutes = Math.max(1, Math.round(((state.endedAt ?? Date.now()) - (state.startedAt || state.createdAt)) / 60_000));
  const contributions = (slot: 'p1' | 'p2') =>
    Object.values(state.links).filter((x) => x.by === slot).length +
    Object.values(state.sent).filter((x) => x.by === slot).length;

  return (
    <div className="screen">
      <TopBar ctx={ctx} onLeave={onLeave} />
      <main className="narrow">
        <Art id={solved ? 'seal' : 'folder'} className="ending-art" />
        <p className="kicker">{t('ending')} {ending.id}</p>
        <h1 className={`display small ${solved ? 'solved' : ''}`}>{l(data.title)}</h1>
        <div className="prose">{l(data.text).split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div>

        {canRetry && (
          <button className="btn primary block" onClick={() => dispatch({ type: 'retry' })}>{t('retry')}</button>
        )}

        <section className="panel">
          <h3>{t('summary')}</h3>
          <dl className="stats">
            <div><dt>{t('duration')}</dt><dd>{minutes}′</dd></div>
            <div><dt>{t('evidenceFound')}</dt><dd>{teamEvidence(C, state).length}/{C.evidence.filter((e) => !e.hiddenOn?.includes(state.difficulty)).length}</dd></div>
            <div><dt>{t('deductions')}</dt><dd>{Object.keys(state.links).length}/{C.links.length}</dd></div>
            <div><dt>{t('hintsUsed')}</dt><dd>{Object.keys(state.hints).length}/3</dd></div>
            <div><dt>{t('answers')}</dt><dd>{ending.answersCorrect}/5</dd></div>
            <div><dt>{t('pillars')}</dt><dd>{ending.pillarsValid}/3</dd></div>
            {!isSolo(state) && <div><dt>{t('contributions')}</dt><dd>Analyst {contributions('p1')} · Observer {contributions('p2')}</dd></div>}
          </dl>
        </section>

        {!canRetry && (
          <section className="panel">
            {truth ? (
              <>
                <h3>{t('truth')}</h3>
                <div className="prose">{l(C.truth).split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div>
              </>
            ) : (
              <>
                <p className="muted small">{t('truthWarn')}</p>
                <button className="btn" onClick={() => setTruth(true)}>{t('seeTruth')}</button>
              </>
            )}
          </section>
        )}
        <button className="btn ghost block" onClick={onLeave}>{t('newCase')}</button>
      </main>
    </div>
  );
}

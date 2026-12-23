import { useState } from 'react';
import { C } from './activeCase';
import { evidenceById, isSolo, other, visibleEvidence } from '../engine/selectors';
import type { Proposal } from '../engine/state';
import { useT } from '../i18n';
import type { Ctx } from './Room';

type Answers = Proposal['answers'];
type Pillars = Proposal['pillars'];
const QUESTIONS = ['culprit', 'weapon', 'time', 'route', 'motive'] as const;

export function FinalTab({ ctx }: { ctx: Ctx }) {
  const { t, l } = useT();
  const { state, slot, dispatch } = ctx;
  const qLabel = (q: (typeof QUESTIONS)[number]) => {
    const own = C.accusation.labels?.[q];
    return own ? l(own) : t(`q_${q}`);
  };
  const [answers, setAnswers] = useState<Answers>({ culprit: '', weapon: '', time: '', route: '', motive: '' });
  const [pillars, setPillars] = useState<Pillars>({ opportunity: '', physical: '', motive: '' });

  if (state.chapter < 5) return <div className="narrow"><p className="muted">{t('finalLocked')}</p></div>;

  if (state.chapter === 5) {
    const me = Boolean(state.ready[slot]);
    const partner = Boolean(state.ready[other(slot)]);
    return (
      <div className="narrow">
        <section className="panel">
          <h2>{l(C.chapters[6].title)}</h2>
          <p>{t('readyIntro')}</p>
          <div className="ready-bar inline">
            <span className={partner ? 'ok' : 'muted'}>{partner ? t('partnerReady') : t('partnerNotReady')}</span>
            <button className={`btn ${me ? '' : 'primary'}`} onClick={() => dispatch({ type: 'ready', value: !me })}>
              {me ? t('notReady') : t('readyToConclude')}
            </button>
          </div>
        </section>
      </div>
    );
  }

  const label = (q: (typeof QUESTIONS)[number], id: string) => l(C.accusation[q].find((c) => c.id === id)?.label ?? { vi: '—', en: '—' });
  const p = state.proposal;
  if (p) {
    const mineProposal = p.by === slot && !isSolo(state);
    return (
      <div className="narrow">
        <section className="panel proposal">
          <p className="kicker">{isSolo(state) ? t('reviewConclusion') : t('proposalBy', { who: mineProposal ? t('you') : t('partner') })}</p>
          <dl className="answers">
            {QUESTIONS.map((q) => (
              <div key={q}>
                <dt>{qLabel(q)}</dt>
                <dd>{label(q, p.answers[q])}</dd>
              </div>
            ))}
            {C.accusation.pillars.map((pl) => {
              const e = evidenceById(C, p.pillars[pl.id]);
              return (
                <div key={pl.id}>
                  <dt>{l(pl.label)}</dt>
                  <dd>{e ? `${e.code} · ${l(e.title)}` : '—'}</dd>
                </div>
              );
            })}
          </dl>
          {mineProposal ? (
            <>
              <p className="muted">{t('waitingConfirm')}</p>
              <button className="btn" onClick={() => dispatch({ type: 'withdraw' })}>{t('withdraw')}</button>
            </>
          ) : (
            <div className="row">
              <button className="btn" onClick={() => dispatch({ type: 'withdraw' })}>{t('withdraw')}</button>
              <button
                className="btn primary"
                onClick={() => {
                  if (confirm(t('confirmWarn'))) dispatch({ type: 'confirm' });
                }}
              >
                {t('confirm')}
              </button>
            </div>
          )}
        </section>
      </div>
    );
  }

  const mine = visibleEvidence(C, state, slot);
  const complete = QUESTIONS.every((q) => answers[q]) && Object.values(pillars).every(Boolean);
  return (
    <div className="narrow">
      <section className="panel">
        <h2>{l(C.chapters[6].title)}</h2>
        {QUESTIONS.map((q) => (
          <label key={q} className="field">
            <span className="label">{qLabel(q)}</span>
            <select className="select" value={answers[q]} onChange={(e) => setAnswers({ ...answers, [q]: e.target.value })}>
              <option value="">{t('choose')}</option>
              {C.accusation[q].map((c) => <option key={c.id} value={c.id}>{l(c.label)}</option>)}
            </select>
          </label>
        ))}
        <h3 className="section-title">{t('pillarsTitle')}</h3>
        <p className="muted small">{t('pillarsIntro')}</p>
        {C.accusation.pillars.map((pl) => (
          <label key={pl.id} className="field">
            <span className="label">{l(pl.label)}</span>
            <select className="select" value={pillars[pl.id]} onChange={(e) => setPillars({ ...pillars, [pl.id]: e.target.value })}>
              <option value="">{t('pickEvidence')}</option>
              {mine.map((id) => {
                const e = evidenceById(C, id)!;
                return <option key={id} value={id}>{e.code} · {l(e.title)}</option>;
              })}
            </select>
          </label>
        ))}
        <button className="btn primary block" disabled={!complete} onClick={() => dispatch({ type: 'propose', proposal: { answers, pillars } })}>
          {t(isSolo(state) ? 'reviewBefore' : 'propose')}
        </button>
      </section>
    </div>
  );
}

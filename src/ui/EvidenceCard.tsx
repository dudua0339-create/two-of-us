import { useState } from 'react';
import { case001 as C } from '../content/case001';
import { canSend, evidenceById, other } from '../engine/selectors';
import { useT } from '../i18n';
import type { Ctx } from './Room';

export function EvidenceCard({ ctx, id, defaultOpen = false, isNew = false }: { ctx: Ctx; id: string; defaultOpen?: boolean; isNew?: boolean }) {
  const { t, l } = useT();
  const [open, setOpen] = useState(defaultOpen);
  const e = evidenceById(C, id);
  if (!e) return null;
  const { state, slot, dispatch } = ctx;
  const fromPartner = e.holder === other(slot);
  const badge = e.holder === 'shared' ? t('shared') : fromPartner ? t('fromPartner') : t('private');
  const sendable = canSend(C, state, slot, id);
  const sent = e.holder === slot && Boolean(state.sent[id]);
  const kindClass = e.holder === 'shared' ? 'shared' : fromPartner ? 'partner' : 'mine';

  return (
    <article className={`evidence ${kindClass} ${open ? 'open' : ''}`}>
      <button className="evidence-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="ev-code mono">{e.code}</span>
        <span className="ev-title">{l(e.title)}</span>
        {isNew && <span className="tag new">{t('new')}</span>}
        <span className={`tag ${kindClass}`}>{badge}</span>
      </button>
      {open && (
        <div className="evidence-body">
          <p className="ev-kind">{l(e.kind)}</p>
          <div className="paper">{l(e.text)}</div>
          {sendable && (
            <button className="btn small" onClick={() => dispatch({ type: 'send', evidence: id })}>
              {t('sendToPartner')} →
            </button>
          )}
          {sent && <p className="ok small">✓ {t('sentToPartner')}</p>}
        </div>
      )}
    </article>
  );
}

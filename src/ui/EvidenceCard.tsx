import { useState } from 'react';
import { case001 as C } from '../content/case001';
import { canSend, evidenceById, isSolo, other } from '../engine/selectors';
import { useT } from '../i18n';
import { Art } from './art';
import type { Ctx } from './Room';

/** Who a card belongs to, as the player should read it. */
export function holderInfo(ctx: Ctx, id: string) {
  const e = evidenceById(C, id)!;
  if (e.holder === 'shared') return { cls: 'shared', key: 'shared' as const };
  if (isSolo(ctx.state)) return { cls: e.holder === 'p1' ? 'mine' : 'partner', key: e.holder === 'p1' ? ('fileAnalyst' as const) : ('fileObserver' as const) };
  return e.holder === ctx.slot ? { cls: 'mine', key: 'private' as const } : { cls: 'partner', key: 'fromPartner' as const };
}

/** Polaroid evidence card: picture, title, one line. The full file opens on request. */
export function EvidenceCard({ ctx, id, isNew = false, defaultOpen = false }: { ctx: Ctx; id: string; isNew?: boolean; defaultOpen?: boolean }) {
  const { t, l } = useT();
  const [open, setOpen] = useState(defaultOpen);
  const e = evidenceById(C, id);
  if (!e) return null;
  const { state, slot, dispatch } = ctx;
  const h = holderInfo(ctx, id);
  const sendable = canSend(C, state, slot, id);
  const sent = !isSolo(state) && e.holder === slot && Boolean(state.sent[id]);
  const partnerHasIt = !isSolo(state) && e.holder === other(slot);

  return (
    <article className={`polaroid ${h.cls} ${open ? 'open' : ''}`}>
      <div className="polaroid-photo">
        <Art id={e.art} />
        <span className="polaroid-code">{e.code}</span>
        {isNew && <span className="tag new">{t('new')}</span>}
      </div>
      <div className="polaroid-body">
        <h3 className="polaroid-title">{l(e.title)}</h3>
        <p className="polaroid-sum">{e.summary ? l(e.summary) : l(e.kind)}</p>
        <div className="polaroid-foot">
          <span className={`tag ${h.cls}`}>{t(h.key)}</span>
          <button className="link-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? t('closeFile') : t('readFile')}
          </button>
        </div>
        {open && <div className="paper">{l(e.text)}</div>}
        {sendable && (
          <button className="btn small block" onClick={() => dispatch({ type: 'send', evidence: id })}>
            {t('sendToPartner')}
          </button>
        )}
        {sent && <p className="ok small">✓ {t('sentToPartner')}</p>}
        {partnerHasIt && <span className="sr-only">{t('fromPartner')}</span>}
      </div>
    </article>
  );
}

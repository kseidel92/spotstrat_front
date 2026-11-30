import { useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { api, ingest, usePresetsQuery, useRestoreMutation } from '../store';
import { presetLabel } from '../presetNames';
import styles from './PresetGift.module.css';

function GiftGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path d="M4 9h16v11H4V9Z" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 9v11M4 12h16" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 9c-3-4-7-5-9-3 2 2 9 3 9 3s7-1 9-3c-2-2-6-1-9 3Z" fill="currentColor" opacity="0.35" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default function PresetGift({ show, onClaimed }) {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const lng = i18n.language;
  const tooltipId = useId();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [restore, { isLoading }] = useRestoreMutation();
  const { data: catalog } = usePresetsQuery(lng, { skip: !show && !open });
  const names = (catalog?.presets || []).map((p) => presetLabel(p.name, lng));

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape' && !isLoading) setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, isLoading]);

  const fabVisible = show && !done;

  if (!fabVisible && !open) return null;

  async function claim() {
    if (isLoading || done) return;
    try {
      await restore().unwrap();
      try {
        const state = await dispatch(api.endpoints.desk.initiate(undefined, { subscribe: false, forceRefetch: true })).unwrap();
        dispatch(ingest({ type: 'snapshot', ...state }));
      } catch { /* ignore */ }
      setDone(true);
      onClaimed?.();
    } catch {
      /* ignore */
    }
  }

  return (
    <>
      {fabVisible && (
        <div className={styles.fabWrap}>
          <button
            type="button"
            className={`${styles.fab} ${open ? styles.fabOpen : ''}`}
            aria-describedby={tooltipId}
            aria-label={t('giftFabLabel')}
            onClick={() => setOpen(true)}
          >
            <span className={styles.fabPulse} aria-hidden="true" />
            <GiftGlyph />
          </button>
          <span id={tooltipId} role="tooltip" className={styles.tooltip}>
            {t('giftFabTooltip')}
          </span>
        </div>
      )}

      {open && (
        <div className={styles.backdrop} onClick={() => !isLoading && setOpen(false)} role="presentation">
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <p className={styles.kicker}>{t('giftModalKicker')}</p>
            <h2 id="gift-modal-title">{t('giftModalTitle')}</h2>
            <p className={styles.body}>{t('giftModalBody')}</p>
            <ul className={styles.list}>
              {(names.length ? names : [1, 2, 3, 4, 5, 6].map((n) => t('giftModalSlot', { n }))).map((label, index) => (
                <li key={`${label}-${index}`}>
                  <GiftGlyph />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            {done ? (
              <p className={styles.ok} role="status">{t('giftModalDone')}</p>
            ) : (
              <button type="button" className={styles.claim} disabled={isLoading} onClick={claim}>
                {isLoading ? t('giftModalBusy') : t('giftModalClaim')}
              </button>
            )}
            <button type="button" className={styles.close} disabled={isLoading} onClick={() => setOpen(false)}>
              {done ? t('giftModalClose') : t('dialogBack')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
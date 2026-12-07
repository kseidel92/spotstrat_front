import { useTranslation } from 'react-i18next';
import styles from './PlanGiftBanner.module.css';

function GiftIcon() {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" className={styles.icon}>
      <rect x="10" y="26" width="44" height="32" rx="6" fill="currentColor" opacity="0.18" />
      <rect x="10" y="26" width="44" height="32" rx="6" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M32 26V58M10 34h44" stroke="currentColor" strokeWidth="2.2" />
      <path d="M32 26c-6-8-14-10-18-6 4 4 18 6 18 6s14-2 18-6c-4-4-12-2-18 6Z" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export default function PlanGiftBanner() {
  const { t } = useTranslation();
  return (
    <aside className={styles.banner} aria-labelledby="plan-gift-title">
      <span className={styles.pulse} aria-hidden="true" />
      <div className={styles.art}>
        <GiftIcon />
        <span className={styles.badge}>{t('planGiftBadge')}</span>
      </div>
      <div className={styles.copy}>
        <h2 id="plan-gift-title">{t('planGiftTitle')}</h2>
        <p>{t('planGiftLead')}</p>
        <ul>
          <li>{t('planGiftPerk1')}</li>
          <li>{t('planGiftPerk2')}</li>
          <li>{t('planGiftPerk3')}</li>
        </ul>
        <p className={styles.note}>{t('planGiftNote')}</p>
      </div>
    </aside>
  );
}
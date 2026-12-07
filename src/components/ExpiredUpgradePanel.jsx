import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './ExpiredUpgradePanel.module.css';

function GiftGlyph() {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
      <rect x="8" y="20" width="32" height="22" rx="4" fill="#22c55e" opacity="0.25" stroke="#22c55e" strokeWidth="2" />
      <path d="M24 20v22M8 26h32" stroke="#4ade80" strokeWidth="2" />
      <path d="M24 20c-4-5-8-6-11-4 3 2 8 4 11 4s8-2 11-4c-3-2-7-1-11 4Z" fill="#22c55e" opacity="0.4" />
    </svg>
  );
}

export default function ExpiredUpgradePanel() {
  const { t } = useTranslation();
  const { lng } = useParams();
  const prices = `/${lng}/app/precos`;
  return (
    <section className={styles.panel} aria-labelledby="expired-gift-title">
      <h1 id="expired-gift-title">{t('expiredGiftTitle')}</h1>
      <p className={styles.lede}>{t('expiredGiftBody')}</p>
      <h2 id="expired-gift-chest-title" className={styles.chestTitle}>{t('expiredGiftChestTitle')}</h2>
      <div className={styles.chest}>
        <GiftGlyph />
        <p>{t('expiredGiftChestBody')}</p>
        <ul>
          <li>{t('planGiftPerk1')}</li>
          <li>{t('planGiftPerk2')}</li>
        </ul>
      </div>
      <div className={styles.actions}>
        <Link className="solid" to={prices}>{t('expiredGiftCta')}</Link>
        <Link className="ghost" to={prices}>{t('expiredGiftSecondary')}</Link>
      </div>
      <p className={styles.micro}>{t('expiredGiftMicro')}</p>
    </section>
  );
}
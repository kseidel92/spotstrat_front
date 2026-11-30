import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackSignupClick } from '../lib/analytics';
import styles from './GiftPromo.module.css';

function GiftIcon() {
  return (
    <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true" className={styles.icon}>
      <rect x="10" y="26" width="44" height="32" rx="6" fill="currentColor" opacity="0.14" />
      <rect x="10" y="26" width="44" height="32" rx="6" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M32 26V58M10 34h44" stroke="currentColor" strokeWidth="2.2" />
      <path d="M32 26c-6-8-14-10-18-6 4 4 18 6 18 6s14-2 18-6c-4-4-12-2-18 6Z" fill="currentColor" opacity="0.22" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 14v12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export default function GiftPromo() {
  const { t } = useTranslation();
  const { lng } = useParams();
  return (
    <section className={styles.wrap} aria-labelledby="gift-promo-title">
      <div className={styles.box}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.art}>
          <GiftIcon />
          <span className={styles.badge}>{t('giftPromoBadge')}</span>
        </div>
        <div className={styles.copy}>
          <p className={styles.kicker}>{t('giftPromoKicker')}</p>
          <h2 id="gift-promo-title">{t('giftPromoTitle')}</h2>
          <p className={styles.lede}>{t('giftPromoBody')}</p>
          <ul className={styles.perks}>
            <li>{t('giftPromoPerk1')}</li>
            <li>{t('giftPromoPerk2')}</li>
            <li>{t('giftPromoPerk3')}</li>
          </ul>
          <Link
            className={styles.cta}
            to={`/${lng}/register`}
            data-cta="signup"
            data-cta-placement="gift-promo"
            onClick={() => trackSignupClick('gift-promo')}
          >
            {t('giftPromoCta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
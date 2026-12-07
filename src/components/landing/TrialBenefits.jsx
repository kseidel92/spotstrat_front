import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackSignupClick } from '../../lib/analytics';
import styles from './LandingCro.module.css';

const CARDS = [
  { title: 'benefit1Title', body: 'benefit1Body', lock: 'benefit1Lock' },
  { title: 'benefit2Title', body: 'benefit2Body', lock: 'benefit2Lock' },
  { title: 'benefit3Title', body: 'benefit3Body', lock: 'benefit3Lock' },
];

export default function TrialBenefits() {
  const { t } = useTranslation();
  const { lng } = useParams();
  return (
    <section className={styles.benefits} aria-labelledby="benefits-title">
      <h2 id="benefits-title">{t('benefitsTitle')}</h2>
      <p className={styles.sectionLede}>{t('benefitsLede')}</p>
      <div className={styles.benefitGrid}>
        {CARDS.map((card) => (
          <article key={card.title} className={styles.benefitCard}>
            <h3>{t(card.title)}</h3>
            <p>{t(card.body)}</p>
            <p className={styles.benefitLock}>{t(card.lock)}</p>
          </article>
        ))}
      </div>
      <div className={styles.ctaRow}>
        <Link
          className={styles.ctaPrimary}
          to={`/${lng}/register`}
          data-cta="signup"
          data-cta-placement="benefits"
          onClick={() => trackSignupClick('benefits')}
        >
          {t('ctaAfterBenefits')}
        </Link>
      </div>
    </section>
  );
}
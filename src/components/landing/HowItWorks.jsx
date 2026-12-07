import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackSignupClick } from '../../lib/analytics';
import HeroPanel from '../HeroPanel';
import styles from './LandingCro.module.css';

const STEPS = [
  { n: 1, title: 'how1Title', body: 'how1Body', demo: false },
  { n: 2, title: 'how2Title', body: 'how2Body', demo: true },
  { n: 3, title: 'how3Title', body: 'how3Body', demo: false },
];

export default function HowItWorks() {
  const { t } = useTranslation();
  const { lng } = useParams();
  return (
    <section id="como" className={styles.howItWorks} aria-labelledby="how-title">
      <h2 id="how-title">{t('howTitle')}</h2>
      <p className={styles.sectionLede}>{t('howLede')}</p>
      <ol className={styles.stepList}>
        {STEPS.map((step) => (
          <li key={step.n} className={styles.stepItem}>
            <span className={styles.stepBadge}>{step.n}</span>
            <div className={styles.stepCopy}>
              <h3>{t(step.title)}</h3>
              <p>{t(step.body)}</p>
            </div>
            {step.demo && (
              <div className={styles.stepDemo}>
                <HeroPanel />
              </div>
            )}
          </li>
        ))}
      </ol>
      <div className={styles.ctaRow}>
        <Link
          className={styles.ctaPrimary}
          to={`/${lng}/register`}
          data-cta="signup"
          data-cta-placement="steps"
          onClick={() => trackSignupClick('steps')}
        >
          {t('ctaAfterSteps')}
        </Link>
        <p className={styles.ctaNote}>{t('ctaAfterStepsNote')}</p>
      </div>
    </section>
  );
}
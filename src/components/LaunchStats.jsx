import { useTranslation } from 'react-i18next';
import styles from './LaunchStats.module.css';

const ITEMS = [
  ['statsAccountsN', 'statsAccountsL'],
  ['statsStrategiesN', 'statsStrategiesL'],
  ['statsTestsN', 'statsTestsL'],
  ['statsTimeN', 'statsTimeL'],
];

export default function LaunchStats() {
  const { t } = useTranslation();
  return (
    <section className={styles.wrap} aria-label={t('statsKicker')}>
      <div className={styles.inner}>
        <p className={styles.kicker}>{t('statsKicker')}</p>
        <ul className={styles.grid}>
          {ITEMS.map(([n, l]) => (
            <li key={n}>
              <strong>{t(n)}</strong>
              <span>{t(l)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

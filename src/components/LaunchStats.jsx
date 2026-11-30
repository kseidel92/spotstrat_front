import { useTranslation } from 'react-i18next';
import { useSocialProofStats } from '../hooks/useSocialProofStats';
import styles from './LaunchStats.module.css';

const ITEMS = [
  { kind: 'accounts', labelKey: 'statsAccountsL' },
  { kind: 'strategies', labelKey: 'statsStrategiesL' },
  { kind: 'time', nKey: 'statsTimeN', labelKey: 'statsTimeL' },
];

export default function LaunchStats() {
  const { t } = useTranslation();
  const social = useSocialProofStats();

  function valueFor(item) {
    if (item.kind === 'accounts') {
      return t('statsMoreThan', { n: social.accounts });
    }
    if (item.kind === 'strategies') {
      return t('statsMoreThan', { n: social.strategies });
    }
    return t(item.nKey);
  }

  return (
    <section className={styles.wrap} aria-label={t('statsKicker')}>
      <div className={styles.inner}>
        <p className={styles.kicker}>{t('statsKicker')}</p>
        <ul className={styles.grid}>
          {ITEMS.map((item) => (
            <li key={item.labelKey}>
              <strong>{valueFor(item)}</strong>
              <span>{t(item.labelKey)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
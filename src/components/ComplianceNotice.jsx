import { useTranslation } from 'react-i18next';
import { ADS_COMPLIANCE_MODE } from '../config/adsCompliance';
import styles from './ComplianceNotice.module.css';

export default function ComplianceNotice() {
  const { t } = useTranslation();
  if (!ADS_COMPLIANCE_MODE) return null;
  const items = ['compliance1', 'compliance2', 'compliance3', 'compliance4'];
  return (
    <section className={styles.wrap} aria-labelledby="compliance-title">
      <div className={styles.inner}>
        <h2 id="compliance-title">{t('complianceTitle')}</h2>
        <ul>
          {items.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
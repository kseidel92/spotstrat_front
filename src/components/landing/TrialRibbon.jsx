import { useTranslation } from 'react-i18next';
import styles from './LandingCro.module.css';

function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export default function TrialRibbon() {
  const { t } = useTranslation();
  return (
    <div className={styles.trialRibbon} role="status">
      <ClockIcon />
      <span>{t('trialRibbon')}</span>
    </div>
  );
}
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackSignupClick } from '../lib/analytics';
import styles from './ForWho.module.css';

const STEPS = [
  ['appS1t', 'appS1'],
  ['appS2t', 'appS2'],
  ['appS3t', 'appS3'],
];

const LOCKS = [
  ['machine', 'appLock1'],
  ['key', 'appLock2'],
  ['money', 'appLock3'],
];

function LockIcon({ kind }) {
  if (kind === 'key') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  if (kind === 'money') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d="M12 3l7 3v6c0 4.2-2.8 7.4-7 8.5C7.8 19.4 5 16.2 5 12V6l7-3z" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 20h8M12 16v4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function ForWho() {
  const { t } = useTranslation();
  const { lng } = useParams();
  return (
    <section id="para-quem" className={styles.wrap} aria-labelledby="app-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.kicker}>{t('appK')}</p>
          <h2 id="app-title" className={styles.title}>{t('appT')}</h2>
          <p className={styles.lede}>{t('appL')}</p>
          <ol className={styles.steps}>
            {STEPS.map(([title, body], index) => (
              <li key={title}>
                <span className={styles.num}>{index + 1}</span>
                <div>
                  <h3>{t(title)}</h3>
                  <p>{t(body)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className={styles.stage} aria-label={t('appT')}>
          <div className={styles.card}>
            <p className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              {t('appStatus')}
            </p>
            <p className={styles.name}>{t('ready1t')}</p>
            <p className={styles.note}>{t('appCardNote')}</p>
            <Link
              className={styles.btn}
              to={`/${lng}/register`}
              data-cta="signup"
              data-cta-placement="app"
              onClick={() => trackSignupClick('app')}
            >
              {t('appBtn')}
            </Link>
            <p className={styles.micro}>{t('appMicro')}</p>
            <ul className={styles.locks}>
              {LOCKS.map(([kind, key]) => (
                <li key={key}>
                  <LockIcon kind={kind} />
                  <span>{t(key)}</span>
                </li>
              ))}
            </ul>
            <p className={styles.honest}>{t('appHonest')}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

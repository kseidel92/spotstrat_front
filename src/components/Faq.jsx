import { useTranslation } from 'react-i18next';
import { landingFaqItems } from '../i18n/landingTrialV3';
import styles from './Faq.module.css';

export default function Faq({ band = false }) {
  const { t } = useTranslation();
  return (
    <section id="faq" className={band ? styles.band : styles.faq} aria-labelledby="faq-title">
      <div className={band ? styles.inner : undefined}>
        <h2 id="faq-title">{t('faqT')}</h2>
        <div className={styles.list}>
          {landingFaqItems.map(([q, a]) => (
            <details key={q} className={styles.item}>
              <summary>{t(q)}</summary>
              <p>{t(a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
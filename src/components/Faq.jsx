import { useTranslation } from 'react-i18next';
import styles from './Faq.module.css';

const ITEMS = [
  ['faq1q', 'faq1a'],
  ['faq2q', 'faq2a'],
  ['faq3q', 'faq3a'],
  ['faq4q', 'faq4a'],
  ['faq5q', 'faq5a'],
  ['faq6q', 'faq6a'],
  ['faq7q', 'faq7a'],
  ['faq8q', 'faq8a'],
  ['faq9q', 'faq9a'],
];

export default function Faq({ band = false }) {
  const { t } = useTranslation();
  return (
    <section id="faq" className={band ? styles.band : styles.faq} aria-labelledby="faq-title">
      <div className={band ? styles.inner : undefined}>
        <h2 id="faq-title">{t('faqT')}</h2>
        <div className={styles.list}>
          {ITEMS.map(([q, a]) => (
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

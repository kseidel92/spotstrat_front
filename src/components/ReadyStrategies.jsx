import { useTranslation } from 'react-i18next';
import styles from './ReadyStrategies.module.css';

const CARDS = [
  { t: 'ready1t', b: 'ready1', n: '01' },
  { t: 'ready2t', b: 'ready2', n: '02' },
  { t: 'ready3t', b: 'ready3', n: '03' },
];

export default function ReadyStrategies() {
  const { t } = useTranslation();
  return (
    <section id="estrategias" className={styles.wrap} aria-labelledby="ready-title">
      <div className={styles.inner}>
        <p className={styles.kicker}>{t('readyK')}</p>
        <h2 id="ready-title" className={styles.title}>{t('readyT')}</h2>
        <ul className={styles.cards}>
          {CARDS.map((card) => (
            <li key={card.n} className={styles.card}>
              <span className={styles.num}>{card.n}</span>
              <h3>{t(card.t)}</h3>
              <p>{t(card.b)}</p>
            </li>
          ))}
        </ul>
        <p className={styles.foot}>{t('readyFoot')}</p>
      </div>
    </section>
  );
}

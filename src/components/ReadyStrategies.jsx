import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackSignupClick } from '../lib/analytics';
import styles from './ReadyStrategies.module.css';

const CARDS = [
  { t: 'ready1t', b: 'ready1', n: '01', placement: 'ready-bounce' },
  { t: 'ready2t', b: 'ready2', n: '02', placement: 'ready-cross' },
  { t: 'ready3t', b: 'ready3', n: '03', placement: 'ready-range' },
];

export default function ReadyStrategies() {
  const { t } = useTranslation();
  const { lng } = useParams();
  return (
    <section id="estrategias" className={styles.wrap} aria-labelledby="ready-title">
      <div className={styles.inner}>
        <p className={styles.kicker}>{t('readyK')}</p>
        <h2 id="ready-title" className={styles.title}>{t('readyT')}</h2>
        <ul className={styles.cards}>
          {CARDS.map((card) => (
            <li key={card.n}>
              <Link
                className={styles.card}
                to={`/${lng}/register`}
                data-cta="signup"
                data-cta-placement={card.placement}
                onClick={() => trackSignupClick(card.placement)}
              >
                <span className={styles.num}>{card.n}</span>
                <h3>{t(card.t)}</h3>
                <p>{t(card.b)}</p>
                <span className={styles.action}>{t('readyAction')}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={styles.foot}>{t('readyFoot')}</p>
      </div>
    </section>
  );
}

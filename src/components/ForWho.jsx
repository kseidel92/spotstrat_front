import { useTranslation } from 'react-i18next';
import styles from './ForWho.module.css';

const YES = ['forWhoYes1', 'forWhoYes2', 'forWhoYes3', 'forWhoYes4'];
const NO = ['forWhoNo1', 'forWhoNo2', 'forWhoNo3'];

export default function ForWho() {
  const { t } = useTranslation();
  return (
    <section id="para-quem" className={styles.wrap} aria-labelledby="forwho-title">
      <div className={styles.inner}>
        <p className={styles.kicker}>{t('forWhoK')}</p>
        <h2 id="forwho-title" className={styles.title}>{t('forWhoT')}</h2>
        <div className={styles.grid}>
          <article className={styles.yes}>
            <h3>{t('forWhoYesT')}</h3>
            <ul>
              {YES.map((key) => <li key={key}>{t(key)}</li>)}
            </ul>
          </article>
          <article className={styles.no}>
            <h3>{t('forWhoNoT')}</h3>
            <ul>
              {NO.map((key) => <li key={key}>{t(key)}</li>)}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

import { useTranslation } from 'react-i18next';
import RegisterCta from './RegisterCta';
import styles from './LandingJourney.module.css';

const STEPS = [
  { t: 'stepCreateT', b: 'stepCreate', n: '01' },
  { t: 'stepSimT', b: 'stepSim', n: '02' },
  { t: 'stepLiveT', b: 'stepLive', n: '03' },
];

export default function LandingJourney() {
  const { t } = useTranslation();
  return (
    <section id="como" className={styles.wrap} aria-labelledby="journey-title">
      <div className={styles.inner}>
        <p className={styles.kicker}>{t('idealK')}</p>
        <h2 id="journey-title" className={styles.title}>{t('idealT')}</h2>
        <p className={styles.lede}>{t('idealL')}</p>
        <ol className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step.n} className={styles.step}>
              <span className={styles.num}>{step.n}</span>
              <h3>{t(step.t)}</h3>
              <p>{t(step.b)}</p>
            </li>
          ))}
        </ol>
        <aside className={styles.example} aria-labelledby="example-title">
          <p className={styles.exampleKicker}>{t('exampleK')}</p>
          <h3 id="example-title">{t('exampleT')}</h3>
          <p>{t('exampleB')}</p>
        </aside>
        <div className={styles.cta}>
          <RegisterCta placement="steps" className={styles.btn} />
        </div>
      </div>
    </section>
  );
}

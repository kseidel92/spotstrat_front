import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackSignupClick } from '../lib/analytics';
import { useLandingAb } from '../lib/landingAb';
import styles from './Hero.module.css';
import img1 from './img_1.jpg';
import img3 from './img_3.jpg';
import HeroPanel from './HeroPanel';

function scrollToComo(event) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const node = document.getElementById('como');
  if (!node) return;
  event.preventDefault();
  node.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

export default function Hero() {
  const { t } = useTranslation();
  const { lng } = useParams();
  const variantB = useLandingAb();
  const headline = t(variantB ? 'headlineB' : 'headlineA');
  const ctaLabel = t(variantB ? 'ctaPrimaryB' : 'ctaPrimaryA');

  return (
    <section className={styles.hero}>
      <img className={styles.bg} src={img3} alt="" aria-hidden="true" />
      <div className={styles.overlay} />
      <div className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.trialBadge}>{t('trialBadge')}</p>
          <p className={styles.kicker}>{t('heroKicker')}</p>
          <h1 className={styles.title}>{headline}</h1>
          <p className={styles.subtitle}>{t('subheadline')}</p>
          <div className={styles.actions}>
            <Link
              className={styles.cta}
              to={`/${lng}/register`}
              aria-label={ctaLabel}
              data-cta="signup"
              data-cta-placement="hero"
              onClick={() => trackSignupClick('hero')}
            >
              {ctaLabel}
            </Link>
            <a className={styles.secondary} href="#como" onClick={scrollToComo}>
              {t('ctaSecondary')}
            </a>
          </div>
          <p className={styles.note}>{t('ctaMicroHero')}</p>
          <ol className={styles.rail}>
            <li><span>1</span>{t('stepsRail1')}</li>
            <li><span>2</span>{t('stepsRail2')}</li>
            <li><span>3</span>{t('stepsRail3')}</li>
          </ol>
        </div>
        <div className={styles.visual}>
          <span className={styles.visualGlow} aria-hidden="true" />
          <img className={styles.glow} src={img1} alt="" aria-hidden="true" />
          <div className={styles.frame}>
            <HeroPanel />
          </div>
        </div>
      </div>
    </section>
  );
}
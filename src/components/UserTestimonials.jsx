import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TESTIMONIAL_SLIDES } from '../data/testimonials';
import styles from './UserTestimonials.module.css';

function usePerView() {
  const [n, setN] = useState(() => (typeof window !== 'undefined' && window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3));
  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      setN(w < 640 ? 1 : w < 1024 ? 2 : 3);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return n;
}

export default function UserTestimonials() {
  const { t } = useTranslation();
  const perView = usePerView();
  const maxStart = Math.max(0, TESTIMONIAL_SLIDES.length - perView);
  const [start, setStart] = useState(0);

  useEffect(() => {
    setStart((s) => Math.min(s, maxStart));
  }, [maxStart]);

  const prev = useCallback(() => {
    setStart((s) => (s <= 0 ? maxStart : s - 1));
  }, [maxStart]);

  const next = useCallback(() => {
    setStart((s) => (s >= maxStart ? 0 : s + 1));
  }, [maxStart]);

  const visible = TESTIMONIAL_SLIDES.slice(start, start + perView);
  const dots = maxStart + 1;

  return (
    <section className={styles.wrap} aria-labelledby="testimonials-title">
      <header className={styles.head}>
        <p className={styles.kicker}>{t('testimonialsKicker')}</p>
        <h2 id="testimonials-title" className={styles.title}>{t('testimonialsTitle')}</h2>
        <p className={styles.lede}>{t('testimonialsLede')}</p>
      </header>

      <div className={styles.stage}>
        <button
          type="button"
          className={styles.navBtn}
          onClick={prev}
          aria-label={t('testimonialsPrev')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <Track className={styles.track} perView={perView}>
          {visible.map(({ avatar, i }) => (
            <article key={i} className={styles.card}>
              <div className={styles.quoteMark} aria-hidden="true">“</div>
              <blockquote className={styles.quote}>
                <p>{t(`testimonial${i}Quote`)}</p>
              </blockquote>
              <footer className={styles.who}>
                <img
                  className={styles.avatar}
                  src={avatar}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                />
                <span className={styles.name}>{t(`testimonial${i}Name`)}</span>
              </footer>
            </article>
          ))}
        </Track>

        <button
          type="button"
          className={styles.navBtn}
          onClick={next}
          aria-label={t('testimonialsNext')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className={styles.mobileNav}>
        <button type="button" className={styles.navBtn} onClick={prev} aria-label={t('testimonialsPrev')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" className={styles.navBtn} onClick={next} aria-label={t('testimonialsNext')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className={styles.dots} role="tablist" aria-label={t('testimonialsDotsAria')}>
        {Array.from({ length: dots }, (_, d) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={start === d}
            className={start === d ? styles.dotOn : styles.dot}
            onClick={() => setStart(d)}
          />
        ))}
      </div>
    </section>
  );
}

function Track({ className, perView, children }) {
  return (
    <div className={className} style={{ '--per-view': perView }}>
      {children}
    </div>
  );
}
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { TESTIMONIAL_SLIDES } from '../data/testimonials';
import { useSiteQuery } from '../store';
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
  const { lng } = useParams();
  const { data: site } = useSiteQuery(undefined, { pollingInterval: 120000 });
  const perView = usePerView();
  const pageCount = Math.max(1, Math.ceil(TESTIMONIAL_SLIDES.length / perView));
  const [page, setPage] = useState(0);

  useEffect(() => {
    setPage((p) => Math.min(p, pageCount - 1));
  }, [pageCount]);

  const prev = useCallback(() => {
    setPage((p) => (p <= 0 ? pageCount - 1 : p - 1));
  }, [pageCount]);

  const next = useCallback(() => {
    setPage((p) => (p >= pageCount - 1 ? 0 : p + 1));
  }, [pageCount]);

  const windowStart = page * perView;
  const visible = TESTIMONIAL_SLIDES.slice(windowStart, windowStart + perView);
  const accounts = site?.accounts;
  const proof = accounts != null && accounts > 0
    ? t('testimonialsProof', { accounts })
    : t('testimonialsProofFallback');

  return (
    <section className={styles.wrap} aria-labelledby="testimonials-title">
      <header className={styles.head}>
        <p className={styles.kicker}>{t('testimonialsKicker')}</p>
        <h2 id="testimonials-title" className={styles.title}>{t('testimonialsTitle')}</h2>
        <p className={styles.lede}>{t('testimonialsLede')}</p>
        <p className={styles.proof} role="status">{proof}</p>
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
            <article key={`${avatar}-${i}`} className={styles.card}>
              <div className={styles.quoteMark} aria-hidden="true">“</div>
              <blockquote className={styles.quote}>
                <p>{t(`testimonial${i}Quote`)}</p>
              </blockquote>
              <footer className={styles.who}>
                <img
                  className={styles.avatar}
                  src={avatar}
                  alt=""
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                />
                <div className={styles.whoMeta}>
                  <span className={styles.name}>{t(`testimonial${i}Name`)}</span>
                  <span className={styles.context}>{t(`testimonial${i}Context`)}</span>
                </div>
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
        {Array.from({ length: pageCount }, (_, d) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={page === d}
            className={page === d ? styles.dotOn : styles.dot}
            onClick={() => setPage(d)}
          />
        ))}
      </div>

      <p className={styles.ctaLead}>{t('testimonialsCta')}</p>
      <Link className={styles.ctaBtn} to={`/${lng}/register`}>{t('testimonialsCtaBtn')} →</Link>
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
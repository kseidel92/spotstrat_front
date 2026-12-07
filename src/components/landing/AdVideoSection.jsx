import { useTranslation } from 'react-i18next';
import styles from './LandingCro.module.css';

const YT_EMBED = 'https://www.youtube-nocookie.com/embed/krHvrLLkhtI?rel=0&modestbranding=1';

export default function AdVideoSection() {
  const { t } = useTranslation();
  return (
    <section id="video-anuncio" className={styles.adVideo} aria-labelledby="ad-video-title">
      <div className={styles.adVideoGrid}>
        <div className={styles.adVideoEmbedWrap}>
          <iframe
            className={styles.adVideoEmbed}
            src={YT_EMBED}
            title={t('adVideoIframeTitle')}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div className={styles.adVideoCopy}>
          <p className={styles.eyebrow}>{t('adVideoEyebrow')}</p>
          <h2 id="ad-video-title">{t('adVideoTitle')}</h2>
          <p>{t('adVideoBody')}</p>
          <p className={styles.adVideoCaption}>{t('adVideoCaption')}</p>
        </div>
      </div>
    </section>
  );
}
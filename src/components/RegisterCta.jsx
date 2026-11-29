import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackSignupClick } from '../lib/analytics';
import styles from './RegisterCta.module.css';

export default function RegisterCta({
  placement,
  className,
  clusterClass,
  label,
  note = true,
  stacked = false,
}) {
  const { t } = useTranslation();
  const { lng } = useParams();
  return (
    <div className={`${styles.cluster}${stacked ? ` ${styles.stacked}` : ''}${clusterClass ? ` ${clusterClass}` : ''}`}>
      <Link
        className={className}
        to={`/${lng}/register`}
        data-cta="signup"
        data-cta-placement={placement}
        onClick={() => trackSignupClick(placement)}
      >
        {label || t('lCta')}
      </Link>
      {note && <p className={styles.micro}>{t('ctaMicro')}</p>}
    </div>
  );
}

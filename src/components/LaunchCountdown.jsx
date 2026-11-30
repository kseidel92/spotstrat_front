import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useConfigQuery, useSiteQuery } from '../store';
import styles from './LaunchCountdown.module.css';

/** 3 Dez 2026, 15:00 Brasília (GMT−3). O instante é absoluto; a exibição usa o fuso do aparelho. */
export const LAUNCH_AT = Date.UTC(2026, 11, 3, 18, 0, 0);

/** Compras (plano / produção) só depois do lançamento, salvo API com vendas liberadas. */
export function salesOpen(now = Date.now(), { apiSalesOpen } = {}) {
  if (import.meta.env.VITE_SALES_OPEN === 'false') return false;
  if (apiSalesOpen === false) return false;
  if (apiSalesOpen === true) return true;
  if (import.meta.env.VITE_SALES_OPEN === 'true') return true;
  return now >= LAUNCH_AT;
}

export function useCanBuySales() {
  const { data: config } = useConfigQuery(undefined, { pollingInterval: 60000 });
  return salesOpen(Date.now(), { apiSalesOpen: config?.salesOpen });
}

function partsOf(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return { days, hours, minutes, seconds };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

function localeOf(lang) {
  if (!lang) return undefined;
  if (lang === 'pt') return 'pt-BR';
  return lang;
}

function formatLaunch(lang, { withTime }) {
  const locale = localeOf(lang);
  const opts = withTime
    ? {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'shortOffset',
    }
    : { year: 'numeric', month: 'long', day: 'numeric' };
  try {
    return new Intl.DateTimeFormat(locale, opts).format(LAUNCH_AT);
  } catch {
    try {
      return new Intl.DateTimeFormat(locale, withTime
        ? { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
        : { year: 'numeric', month: 'long', day: 'numeric' }).format(LAUNCH_AT);
    } catch {
      return new Intl.DateTimeFormat(undefined, opts).format(LAUNCH_AT);
    }
  }
}

export default function LaunchCountdown() {
  const { t, i18n } = useTranslation();
  const { data } = useSiteQuery(undefined, { pollingInterval: 60000 });
  const { isSuccess: salesKnown } = useConfigQuery(undefined, { pollingInterval: 60000 });
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const canBuy = useCanBuySales();
  const left = LAUNCH_AT - now;
  const launched = left <= 0;
  const parts = partsOf(left);
  const accounts = data?.accounts;
  const when = useMemo(
    () => formatLaunch(i18n.language, { withTime: !launched }),
    [i18n.language, launched],
  );

  const units = [
    [parts.days, 'launchDays'],
    [pad(parts.hours), 'launchHours'],
    [pad(parts.minutes), 'launchMinutes'],
    [pad(parts.seconds), 'launchSeconds'],
  ];

  return (
    <section className={styles.wrap} aria-labelledby="launch-title">
      <article className={styles.card}>
        {launched ? (
          <h2 id="launch-title">{t('launchDone', { when })}</h2>
        ) : (
          <>
            <p className={styles.kicker}>{t('launchEarlyKicker')}</p>
            <h2 id="launch-title">{t('launchEarlyTitle')}</h2>
            <p className={styles.salesWhen}>{t('launchSalesWhen', { when })}</p>
            <dl className={styles.clock} aria-live="polite">
              {units.map(([value, key]) => (
                <div key={key}>
                  <dt>{value}</dt>
                  <dd>{t(key)}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
        {!launched && salesKnown && (
          <p className={styles.trialNote}>{t(canBuy ? 'launchTrialNoteOpen' : 'launchTrialNote')}</p>
        )}
        {accounts != null && (
          <p className={styles.accounts}>
            <strong>{accounts}</strong>
            <span>{t('launchAccounts')}</span>
          </p>
        )}
      </article>
    </section>
  );
}

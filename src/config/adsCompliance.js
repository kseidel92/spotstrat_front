/**
 * Modo Google Ads / compliance: remove promessas de operar ao vivo e oculta compras.
 * Para voltar ao modo normal:
 *   VITE_ADS_COMPLIANCE_MODE=false
 *   VITE_SALES_OPEN=true
 *   SALES_OPEN=true na API
 */
export const ADS_COMPLIANCE_MODE =
  (import.meta.env.VITE_ADS_COMPLIANCE_MODE ?? 'true') !== 'false';
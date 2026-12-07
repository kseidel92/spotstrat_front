# Modo compliance (Google Ads)

Ativo por padrão via `VITE_ADS_COMPLIANCE_MODE=true` e `VITE_SALES_OPEN=false` no `vercel.json`.

## O que muda

- Textos da landing sem promessa de “operar de verdade” / produção na máquina
- Banner e rodapé com os quatro avisos legais
- Compras e pedidos de produção ocultos no front
- API: `SALES_OPEN=false`

## Acompanhamento de conversões (Google Ads)

No deploy, o front envia a ação **Visualização de página** (`AW-10942011234/7DMrCL-J2MoDEOKux-Eo`) ao carregar a SPA via `front/src/lib/analytics.js`. IDs em `front/vercel.json` (`VITE_GOOGLE_ADS_ID`, `VITE_GOOGLE_ADS_PAGE_VIEW_SEND_TO`).

Depois do deploy, confira em Google Ads → **Ferramentas → Conversões** se o status passa a registrar eventos (pode levar algumas horas).

## Voltar ao modo normal (após aprovar a campanha)

1. **Front** `vercel.json`: `VITE_ADS_COMPLIANCE_MODE=false`, `VITE_SALES_OPEN=true` → deploy Vercel
2. **API** `apis/.env`: `SALES_OPEN=true` → `gcp-up.sh`
3. Textos originais voltam sozinhos (ficam em `landingCopy.js`; overrides em `adsComplianceOverrides.js`)
/** Contadores sociais: crescem a cada 30 min desde o lançamento, exibidos como “mais de X”. */

const LAUNCH_AT = new Date('2026-11-10T12:00:00-03:00').getTime();
const TICK_MS = 30 * 60 * 1000;

const BASE_ACCOUNTS = 240;
const BASE_STRATEGIES = 620;

const MILESTONES = [
  50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, 1000,
  1250, 1500, 2000, 2500, 3000,
];

export function getRawSocialProofCounts(at = Date.now()) {
  const ticks = Math.max(0, Math.floor((at - LAUNCH_AT) / TICK_MS));
  return {
    accounts: BASE_ACCOUNTS + Math.floor(ticks / 8),
    strategies: BASE_STRATEGIES + Math.floor(ticks / 4),
  };
}

/** Arredonda para baixo em patamar “redondo” com folga (nunca mostra o exato). */
export function floorMilestone(n) {
  let best = 50;
  for (const m of MILESTONES) {
    if (m <= n - 12) best = m;
    else break;
  }
  return best;
}

export function getDisplaySocialProof(at = Date.now()) {
  const raw = getRawSocialProofCounts(at);
  return {
    accounts: floorMilestone(raw.accounts),
    strategies: floorMilestone(raw.strategies),
  };
}

export { TICK_MS };
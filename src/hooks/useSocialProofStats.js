import { useEffect, useState } from 'react';
import { TICK_MS, getDisplaySocialProof } from '../lib/socialProofStats';

export function useSocialProofStats() {
  const [stats, setStats] = useState(() => getDisplaySocialProof());

  useEffect(() => {
    const refresh = () => setStats(getDisplaySocialProof());
    refresh();
    const id = window.setInterval(refresh, TICK_MS);
    const minute = window.setInterval(refresh, 60_000);
    return () => {
      window.clearInterval(id);
      window.clearInterval(minute);
    };
  }, []);

  return stats;
}
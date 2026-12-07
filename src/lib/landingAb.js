import { useSearchParams } from 'react-router-dom';

/** Landing A/B: ?v=b swaps headline and primary CTA copy. */
export function useLandingAb() {
  const [search] = useSearchParams();
  return search.get('v') === 'b';
}
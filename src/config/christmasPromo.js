import { useEffect, useState } from 'react';

// The promotion includes 1 January at 00:01 in Paris.
export const CHRISTMAS_PROMO_END_ISO = '2027-01-01T00:01:00+01:00';
export const CHRISTMAS_PROMO_END = Date.parse(CHRISTMAS_PROMO_END_ISO);

export function useChristmasPromo() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    let timeout;
    const refresh = () => {
      window.clearTimeout(timeout);
      const current = Date.now();
      setNow(current);
      if (current < CHRISTMAS_PROMO_END) {
        const nextMinute = 60000 - (current % 60000);
        timeout = window.setTimeout(refresh, Math.min(nextMinute, CHRISTMAS_PROMO_END - current));
      }
    };
    refresh();
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return {
    active: now !== null && now < CHRISTMAS_PROMO_END,
    remainingMs: now === null ? null : Math.max(0, CHRISTMAS_PROMO_END - now),
  };
}

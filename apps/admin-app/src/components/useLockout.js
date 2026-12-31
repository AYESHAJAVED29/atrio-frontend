import { useEffect, useState } from 'react';

// Lockout countdown from backend retryAfterSeconds (contract: 429 ACCOUNT_LOCKED).
export default function useLockout() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (seconds <= 0) return undefined;
    const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [seconds > 0]);
  const start = (retryAfterSeconds) => setSeconds(retryAfterSeconds || 900);
  const label = seconds > 0
    ? `Try again in ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}.`
    : '';
  return { locked: seconds > 0, seconds, start, label };
}

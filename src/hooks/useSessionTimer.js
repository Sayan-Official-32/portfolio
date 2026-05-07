/**
 * useSessionTimer — reads the fixed expiry timestamp from sessionStorage
 *
 * Returns the remaining seconds until the session expires.
 * Persists correctly across page refreshes since it reads the stored absolute timestamp.
 *
 * @param {string} expiryKey - sessionStorage key holding the expiry timestamp (ms)
 * @returns {number}         - seconds remaining (0 when expired)
 */

import { useState, useEffect, useCallback } from 'react';

export function useSessionTimer(expiryKey, storageType = 'sessionStorage') {
  const getSecondsLeft = useCallback(() => {
    const storage = window[storageType];
    const expiry = storage.getItem(expiryKey);
    if (!expiry) return 0;
    return Math.max(0, Math.floor((Number(expiry) - Date.now()) / 1000));
  }, [expiryKey, storageType]);

  const [secondsLeft, setSecondsLeft] = useState(getSecondsLeft);

  useEffect(() => {
    // Update every second
    const interval = setInterval(() => {
      setSecondsLeft(getSecondsLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, [getSecondsLeft]);

  return secondsLeft;
}

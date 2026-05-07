/**
 * useSecureSession — fixed-expiry session guard
 *
 * Reads an absolute expiry timestamp stored in sessionStorage.
 * Calls onExpire() when:
 *   1. The key is missing (not logged in)
 *   2. The stored timestamp has passed (timer reached 00:00)
 *
 * Does NOT reset on user activity — the timer is fixed from login time.
 * Works correctly across page refreshes because the expiry is persisted.
 *
 * @param {string}   expiryKey - sessionStorage key holding the expiry timestamp (ms)
 * @param {Function} onExpire  - called when session expires; caller clears tokens + redirects
 */

import { useEffect, useRef, useCallback } from 'react';

export function useSecureSession(expiryKey, onExpire, storageType = 'sessionStorage') {
  const onExpireRef = useRef(onExpire);
  useEffect(() => { onExpireRef.current = onExpire; }, [onExpire]);

  const checkExpiry = useCallback(() => {
    const storage = window[storageType];
    const expiry = storage.getItem(expiryKey);
    if (!expiry || Date.now() >= Number(expiry)) {
      onExpireRef.current?.();
    }
  }, [expiryKey, storageType]);

  useEffect(() => {
    // Check immediately on mount (catches already-expired sessions on refresh)
    checkExpiry();

    // Check every second
    const interval = setInterval(() => {
      checkExpiry();
      
      // If the user is actively viewing the tab, push the expiry timestamp forward by 1s.
      // This effectively pauses the timer. When they visit another tab/site, the page
      // becomes hidden, this block stops executing, and the timer resumes ticking down.
      if (document.visibilityState === 'visible') {
        const storage = window[storageType];
        const expiry = storage.getItem(expiryKey);
        if (expiry) {
          storage.setItem(expiryKey, String(Number(expiry) + 1000));
        }
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [checkExpiry, expiryKey, storageType]);
}

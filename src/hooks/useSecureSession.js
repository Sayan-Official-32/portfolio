/**
 * useSecureSession — fixed-expiry session guard with visibility-aware pausing
 *
 * Reads an absolute expiry timestamp stored in sessionStorage.
 * 
 * TIMER BEHAVIOR:
 *   - When the user is VIEWING this tab → timer is PAUSED (expiry pushed forward)
 *   - When the user switches to another tab/site → timer RESUMES counting down
 *   - This ensures the session only expires based on time spent AWAY from the page
 *
 * Calls onExpire() when:
 *   1. The key is missing (not logged in)
 *   2. The stored timestamp has passed (timer reached 00:00)
 *
 * Works correctly across page refreshes because the expiry is persisted.
 *
 * @param {string}   expiryKey   - sessionStorage key holding the expiry timestamp (ms)
 * @param {Function} onExpire    - called when session expires; caller clears tokens + redirects
 * @param {string}   storageType - 'sessionStorage' (default) or 'localStorage'
 */

import { useEffect, useRef, useCallback } from 'react';

export function useSecureSession(expiryKey, onExpire, storageType = 'sessionStorage') {
  const onExpireRef = useRef(onExpire);
  useEffect(() => { onExpireRef.current = onExpire; }, [onExpire]);

  // Track the last tick time so we know exactly how much real time passed
  const lastTickRef = useRef(Date.now());

  const checkAndPause = useCallback(() => {
    const storage = window[storageType];
    const expiry = storage.getItem(expiryKey);

    // No expiry key = not logged in
    if (!expiry) {
      onExpireRef.current?.();
      return;
    }

    const now = Date.now();
    const expiryMs = Number(expiry);

    // If the user is actively viewing this tab, push the expiry forward
    // by the elapsed interval. This effectively freezes the countdown.
    if (document.visibilityState === 'visible') {
      const elapsed = now - lastTickRef.current;
      storage.setItem(expiryKey, String(expiryMs + elapsed));
    }

    lastTickRef.current = now;

    // Now check if expired (read fresh value after possible push)
    const currentExpiry = Number(storage.getItem(expiryKey));
    if (now >= currentExpiry) {
      onExpireRef.current?.();
    }
  }, [expiryKey, storageType]);

  useEffect(() => {
    // Initialize the last tick reference
    lastTickRef.current = Date.now();

    // Check immediately on mount (catches already-expired sessions on refresh)
    checkAndPause();

    // Check every second
    const interval = setInterval(checkAndPause, 1000);
    return () => clearInterval(interval);
  }, [checkAndPause]);
}

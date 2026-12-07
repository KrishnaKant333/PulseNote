import { useCallback, useEffect, useRef, useState } from 'react';

export type ClipboardStatus = 'idle' | 'copied' | 'error';

interface UseClipboardReturn {
  status: ClipboardStatus;
  copied: boolean;
  error: string | null;
  copy: (text: string) => Promise<boolean>;
  reset: () => void;
}

const COPY_ERROR_MESSAGE =
  'Clipboard unavailable or blocked. Select the Markdown text to copy manually.';

/**
 * Copies text to the clipboard with verified success/error state,
 * fallback handling, and race-safe timer cleanup.
 */
export function useClipboard(resetDelayMs = 2000): UseClipboardReturn {
  const [status, setStatus] = useState<ClipboardStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const requestIdRef = useRef(0);
  const mountedRef = useRef(true);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clearPendingTimer();
    };
  }, [clearPendingTimer]);

  const reset = useCallback(() => {
    requestIdRef.current += 1;
    clearPendingTimer();
    if (mountedRef.current) {
      setStatus('idle');
      setError(null);
    }
  }, [clearPendingTimer]);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      const requestId = ++requestIdRef.current;
      clearPendingTimer();

      let succeeded = false;

      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          succeeded = true;
        } catch {
          succeeded = false;
        }
      }

      if (!succeeded) {
        try {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          succeeded = document.execCommand('copy');
          document.body.removeChild(textarea);
        } catch {
          succeeded = false;
        }
      }

      if (!mountedRef.current || requestId !== requestIdRef.current) {
        return false;
      }

      if (succeeded) {
        setStatus('copied');
        setError(null);
        timerRef.current = window.setTimeout(() => {
          if (mountedRef.current && requestId === requestIdRef.current) {
            setStatus('idle');
          }
        }, resetDelayMs);
        return true;
      }

      setStatus('error');
      setError(COPY_ERROR_MESSAGE);
      return false;
    },
    [clearPendingTimer, resetDelayMs]
  );

  return {
    status,
    copied: status === 'copied',
    error,
    copy,
    reset,
  };
}

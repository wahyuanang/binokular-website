'use client';

import {useCallback, useEffect, useRef, useState} from 'react';

/**
 * Copies text to the clipboard and exposes a `copied` flag that resets after `resetMs`.
 * When the Clipboard API is unavailable, falls back to a prompt showing `fallbackPrompt`.
 */
export function useCopyToClipboard({fallbackPrompt, resetMs = 2000}: {fallbackPrompt: string; resetMs?: number}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), resetMs);
      } catch {
        window.prompt(fallbackPrompt, text);
      }
    },
    [fallbackPrompt, resetMs],
  );

  return {copied, copy};
}

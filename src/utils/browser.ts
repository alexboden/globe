/**
 * Returns true when the primary input device is a coarse pointer (touchscreen).
 * Used to avoid unexpectedly opening virtual keyboards via programmatic `.focus()`.
 */
export function isCoarsePointer(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches
  );
}

/**
 * Safely copies text to the clipboard without throwing unhandled promise rejections
 * when permissions are denied or Clipboard API is unavailable.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Clipboard write rejected (e.g., insecure context or permission denied); try fallback below
  }

  if (typeof document !== 'undefined' && document.body) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const copied = typeof document.execCommand === 'function' && document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) return true;
    } catch {
      // Ignore fallback failures
    }
  }

  return false;
}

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
    // Clipboard write rejected (e.g., insecure context or permission denied)
  }
  return false;
}

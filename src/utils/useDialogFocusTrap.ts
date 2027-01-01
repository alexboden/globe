import { useEffect, useRef, type RefObject } from 'react';
import { isCoarsePointer } from './browser';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null && !el.hasAttribute('aria-hidden'),
  );
}

interface UseDialogFocusTrapOptions {
  /** Optional Escape-key handler to close the dialog. */
  onClose?: () => void;
  /** Whether the trap is currently active (defaults to true). */
  active?: boolean;
}

const activeTrapStack: HTMLElement[] = [];

/**
 * Accessible dialog focus management hook:
 * - Saves `document.activeElement` before moving focus into the dialog.
 * - Focuses the first focusable control on mount (avoiding text inputs on coarse touch devices).
 * - Traps Tab / Shift+Tab cycling within the topmost active dialog container.
 * - Handles Escape to invoke `onClose` on the topmost active dialog when provided.
 * - Restores prior focus on unmount.
 */
export function useDialogFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  options: UseDialogFocusTrapOptions = {},
): void {
  const { onClose, active = true } = options;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;

    activeTrapStack.push(container);

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    // Move focus into the dialog on mount
    const focusables = getFocusableElements(container);
    if (focusables.length > 0) {
      if (isCoarsePointer()) {
        // Avoid focusing text inputs on touch devices so the virtual keyboard doesn't pop up
        const firstNonText = focusables.find(
          (el) => el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA',
        );
        (firstNonText ?? container).focus({ preventScroll: true });
      } else {
        focusables[0].focus({ preventScroll: true });
      }
    } else {
      container.focus({ preventScroll: true });
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      // Only the topmost active modal handles Escape / Tab cycling
      if (activeTrapStack[activeTrapStack.length - 1] !== container) return;

      if (e.key === 'Escape' && onCloseRef.current) {
        e.preventDefault();
        e.stopPropagation();
        onCloseRef.current();
        return;
      }

      if (e.key !== 'Tab') return;
      const items = getFocusableElements(container);
      if (items.length === 0) {
        e.preventDefault();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!current || current === first || !container.contains(current)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (!current || current === last || !container.contains(current)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      const idx = activeTrapStack.lastIndexOf(container);
      if (idx >= 0) activeTrapStack.splice(idx, 1);
      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [containerRef, active]);
}

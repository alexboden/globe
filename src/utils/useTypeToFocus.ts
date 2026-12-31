import { useEffect, useRef, type RefObject } from 'react';

interface TypeToFocusOptions {
  enabled: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  onChar: (char: string) => void;
  onBackspace?: () => void;
  ignoreKeys?: readonly string[];
}

/**
 * Automatically engages the active text box whenever the user starts typing anywhere on the page
 * (e.g., right after spinning the 3D globe or clicking a HUD button), without losing the first keystroke.
 */
export function useTypeToFocus({
  enabled,
  inputRef,
  onChar,
  onBackspace,
  ignoreKeys,
}: TypeToFocusOptions): void {
  const onCharRef = useRef(onChar);
  const onBackspaceRef = useRef(onBackspace);
  const ignoreKeysRef = useRef(ignoreKeys);
  onCharRef.current = onChar;
  onBackspaceRef.current = onBackspace;
  ignoreKeysRef.current = ignoreKeys;

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
      if (document.querySelector('.modal-backdrop')) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const input = inputRef.current;
      if (!input || input.disabled) return;

      if (e.key === 'Backspace' && onBackspaceRef.current) {
        e.preventDefault();
        input.focus();
        onBackspaceRef.current();
        return;
      }

      if (e.key.length === 1 && e.key !== ' ' && !ignoreKeysRef.current?.includes(e.key)) {
        e.preventDefault();
        input.focus();
        onCharRef.current(e.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, inputRef]);
}

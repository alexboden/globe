import { normalizeGeoText } from '../data/countries';

/**
 * Returns true when a blocking overlay (modal dialog or open dropdown menu) is mounted,
 * so background gameplay shortcuts and type-to-focus do not fire behind it.
 */
export function hasBlockingOverlay(): boolean {
  return Boolean(document.querySelector('.modal-backdrop, [role="menu"]'));
}

/**
 * Returns true when an event target is a text entry or form field.
 */
export function isTextInputTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT' ||
    target.isContentEditable
  );
}

const INTERACTIVE_CONTROL_SELECTOR = [
  'button',
  'a[href]',
  'input',
  'textarea',
  'select',
  '[contenteditable="true"]',
  '[role="button"]',
  '[role="menuitem"]',
  '[role="menuitemradio"]',
  '[role="tab"]',
  '[role="switch"]',
].join(', ');

/**
 * Returns true when an event originated inside an interactive control that handles
 * Enter / Space activation itself (e.g. buttons, links, tabs, switches, menu items).
 */
export function isInteractiveControlTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest(INTERACTIVE_CONTROL_SELECTOR));
}

/**
 * Ranks a candidate label (+ optional aliases) against an already-normalized query:
 * - 0: exact match on label or alias
 * - 1: prefix match on label or alias
 * - 2: substring match on label or alias
 * - null: no match
 */
export function rankSuggestionMatch(
  normQuery: string,
  label: string,
  aliases?: readonly string[],
): 0 | 1 | 2 | null {
  const normLabel = normalizeGeoText(label);
  const normAliases = aliases?.map((a) => normalizeGeoText(a)) ?? [];

  if (normLabel === normQuery || normAliases.some((a) => a === normQuery)) {
    return 0;
  }
  if (normLabel.startsWith(normQuery) || normAliases.some((a) => a.startsWith(normQuery))) {
    return 1;
  }
  if (normLabel.includes(normQuery) || normAliases.some((a) => a.includes(normQuery))) {
    return 2;
  }
  return null;
}

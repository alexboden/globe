import { describe, expect, it } from 'vitest';
import { sanitizePreferences } from './preferences';
import { UI_THEMES, UI_THEME_BY_ID, UI_THEME_IDS, isValidUiTheme } from './themes';

describe('UI themes registry and preferences sanitization', () => {
  it('registers all 10 curated dark and light themes with valid metadata', () => {
    expect(UI_THEMES).toHaveLength(10);
    expect(UI_THEMES.filter((t) => t.mode === 'dark')).toHaveLength(6);
    expect(UI_THEMES.filter((t) => t.mode === 'light')).toHaveLength(4);

    for (const id of UI_THEME_IDS) {
      expect(isValidUiTheme(id)).toBe(true);
      const meta = UI_THEME_BY_ID[id];
      expect(meta.name.length).toBeGreaterThan(0);
      expect(meta.metaColor).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });

  it('preserves valid new themes in sanitizePreferences and falls back on unknown values', () => {
    for (const id of UI_THEME_IDS) {
      expect(sanitizePreferences({ theme: id }).theme).toBe(id);
    }

    expect(sanitizePreferences({ theme: 'nonexistent-theme' }).theme).toBe('oceanic');
    expect(sanitizePreferences({ theme: 42 }).theme).toBe('oceanic');
    expect(sanitizePreferences(null).theme).toBe('oceanic');
  });
});

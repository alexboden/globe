import { isValidUiTheme, type UiThemeId } from './themes';
import type {
  DrillFilter,
  LearnBatchSize,
  LearnDailyNewLimit,
  LearnRecallStyle,
  LearnTrack,
} from './srs';
import type {
  BlitzDuration,
  BordersSubMode,
  CapitalsSubMode,
  FlagsSubMode,
  RoundLength,
} from './types';

export const PREFERENCES_STORAGE_KEY = 'meridian_preferences_v1';

export interface UserPreferences {
  theme: UiThemeId;
  colorblindMode: boolean;
  soundEnabled: boolean;
  showMicrostateDots: boolean;
  showWaterLabels: boolean;
  showCapitalPins: boolean;
  exploreLabelsEnabled: boolean;
  transparentGlobe: boolean;
  roundLength: RoundLength;
  capitalsSubMode: CapitalsSubMode;
  flagsSubMode: FlagsSubMode;
  bordersSubMode: BordersSubMode;
  blitzDuration: BlitzDuration;
  blitzAutoPan: boolean;
  learnTrack: LearnTrack;
  learnRecallStyle: LearnRecallStyle;
  learnDailyNewLimit: LearnDailyNewLimit;
  learnBurySiblings: boolean;
  learnTypingAutocomplete: boolean;
  learnBatchSize: LearnBatchSize;
  learnSnowballMix: boolean;
  learnDrillFilter: DrillFilter;
  syncQuizToSrs: boolean;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'oceanic',
  colorblindMode: false,
  soundEnabled: true,
  showMicrostateDots: true,
  showWaterLabels: true,
  showCapitalPins: true,
  exploreLabelsEnabled: true,
  transparentGlobe: false,
  roundLength: 10,
  capitalsSubMode: 'name-capital',
  flagsSubMode: 'name-country',
  bordersSubMode: 'chain',
  blitzDuration: 0,
  blitzAutoPan: true,
  learnTrack: 'countries',
  learnRecallStyle: 'mixed',
  learnDailyNewLimit: 10,
  learnBurySiblings: true,
  learnTypingAutocomplete: false,
  learnBatchSize: 5,
  learnSnowballMix: true,
  learnDrillFilter: 'all-learned',
  syncQuizToSrs: true,
};

function isOneOf<T>(val: unknown, allowed: readonly T[]): val is T {
  return allowed.includes(val as T);
}

export function sanitizePreferences(raw: unknown): UserPreferences {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ...DEFAULT_PREFERENCES };
  const p = raw as Partial<UserPreferences>;
  return {
    theme: isValidUiTheme(p.theme) ? p.theme : DEFAULT_PREFERENCES.theme,
    colorblindMode:
      typeof p.colorblindMode === 'boolean' ? p.colorblindMode : DEFAULT_PREFERENCES.colorblindMode,
    soundEnabled:
      typeof p.soundEnabled === 'boolean' ? p.soundEnabled : DEFAULT_PREFERENCES.soundEnabled,
    showMicrostateDots:
      typeof p.showMicrostateDots === 'boolean'
        ? p.showMicrostateDots
        : DEFAULT_PREFERENCES.showMicrostateDots,
    showWaterLabels:
      typeof p.showWaterLabels === 'boolean'
        ? p.showWaterLabels
        : DEFAULT_PREFERENCES.showWaterLabels,
    showCapitalPins:
      typeof p.showCapitalPins === 'boolean'
        ? p.showCapitalPins
        : DEFAULT_PREFERENCES.showCapitalPins,
    exploreLabelsEnabled:
      typeof p.exploreLabelsEnabled === 'boolean'
        ? p.exploreLabelsEnabled
        : DEFAULT_PREFERENCES.exploreLabelsEnabled,
    transparentGlobe:
      typeof p.transparentGlobe === 'boolean'
        ? p.transparentGlobe
        : DEFAULT_PREFERENCES.transparentGlobe,
    roundLength: isOneOf(p.roundLength, [10, 20, 'all'] as const)
      ? p.roundLength
      : DEFAULT_PREFERENCES.roundLength,
    capitalsSubMode: isOneOf(p.capitalsSubMode, ['name-capital', 'find-globe'] as const)
      ? p.capitalsSubMode
      : DEFAULT_PREFERENCES.capitalsSubMode,
    flagsSubMode: isOneOf(p.flagsSubMode, ['name-country', 'find-globe'] as const)
      ? p.flagsSubMode
      : DEFAULT_PREFERENCES.flagsSubMode,
    bordersSubMode: isOneOf(p.bordersSubMode, ['chain', 'neighbors'] as const)
      ? p.bordersSubMode
      : DEFAULT_PREFERENCES.bordersSubMode,
    blitzDuration: isOneOf(p.blitzDuration, [0, 180, 300, 600] as const)
      ? p.blitzDuration
      : DEFAULT_PREFERENCES.blitzDuration,
    blitzAutoPan:
      typeof p.blitzAutoPan === 'boolean' ? p.blitzAutoPan : DEFAULT_PREFERENCES.blitzAutoPan,
    learnTrack: isOneOf(p.learnTrack, ['countries', 'capitals', 'flags'] as const)
      ? p.learnTrack
      : DEFAULT_PREFERENCES.learnTrack,
    learnRecallStyle: isOneOf(p.learnRecallStyle, ['mixed', 'pinpoint', 'identify'] as const)
      ? p.learnRecallStyle
      : DEFAULT_PREFERENCES.learnRecallStyle,
    learnDailyNewLimit: isOneOf(p.learnDailyNewLimit, [5, 10, 20, 999] as const)
      ? p.learnDailyNewLimit
      : DEFAULT_PREFERENCES.learnDailyNewLimit,
    learnBurySiblings:
      typeof p.learnBurySiblings === 'boolean'
        ? p.learnBurySiblings
        : DEFAULT_PREFERENCES.learnBurySiblings,
    learnTypingAutocomplete:
      typeof p.learnTypingAutocomplete === 'boolean'
        ? p.learnTypingAutocomplete
        : DEFAULT_PREFERENCES.learnTypingAutocomplete,
    learnBatchSize: isOneOf(p.learnBatchSize, [5, 10, 'all'] as const)
      ? p.learnBatchSize
      : DEFAULT_PREFERENCES.learnBatchSize,
    learnSnowballMix:
      typeof p.learnSnowballMix === 'boolean'
        ? p.learnSnowballMix
        : DEFAULT_PREFERENCES.learnSnowballMix,
    learnDrillFilter: isOneOf(p.learnDrillFilter, [
      'all-learned',
      'learning',
      'familiar',
      'mastered',
    ] as const)
      ? p.learnDrillFilter
      : DEFAULT_PREFERENCES.learnDrillFilter,
    syncQuizToSrs:
      typeof p.syncQuizToSrs === 'boolean' ? p.syncQuizToSrs : DEFAULT_PREFERENCES.syncQuizToSrs,
  };
}

export function loadPreferences(): UserPreferences {
  if (typeof window === 'undefined') return { ...DEFAULT_PREFERENCES };
  try {
    const raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFERENCES };
    return sanitizePreferences(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

export function savePreferences(prefs: UserPreferences): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore quota/private-browsing errors
  }
}

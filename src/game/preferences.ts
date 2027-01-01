import { isCoarsePointer } from '../utils/browser';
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

function getDefaultPreferences(): UserPreferences {
  return {
    ...DEFAULT_PREFERENCES,
    learnTypingAutocomplete: isCoarsePointer(),
  };
}

function isOneOf<T>(val: unknown, allowed: readonly T[]): val is T {
  return allowed.includes(val as T);
}

export function sanitizePreferences(raw: unknown): UserPreferences {
  const defaults = getDefaultPreferences();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return defaults;
  const p = raw as Partial<UserPreferences>;
  return {
    theme: isValidUiTheme(p.theme) ? p.theme : defaults.theme,
    colorblindMode:
      typeof p.colorblindMode === 'boolean' ? p.colorblindMode : defaults.colorblindMode,
    soundEnabled:
      typeof p.soundEnabled === 'boolean' ? p.soundEnabled : defaults.soundEnabled,
    showMicrostateDots:
      typeof p.showMicrostateDots === 'boolean'
        ? p.showMicrostateDots
        : defaults.showMicrostateDots,
    showWaterLabels:
      typeof p.showWaterLabels === 'boolean'
        ? p.showWaterLabels
        : defaults.showWaterLabels,
    showCapitalPins:
      typeof p.showCapitalPins === 'boolean'
        ? p.showCapitalPins
        : defaults.showCapitalPins,
    exploreLabelsEnabled:
      typeof p.exploreLabelsEnabled === 'boolean'
        ? p.exploreLabelsEnabled
        : defaults.exploreLabelsEnabled,
    transparentGlobe:
      typeof p.transparentGlobe === 'boolean'
        ? p.transparentGlobe
        : defaults.transparentGlobe,
    roundLength: isOneOf(p.roundLength, [10, 20, 'all'] as const)
      ? p.roundLength
      : defaults.roundLength,
    capitalsSubMode: isOneOf(p.capitalsSubMode, ['name-capital', 'find-globe'] as const)
      ? p.capitalsSubMode
      : defaults.capitalsSubMode,
    flagsSubMode: isOneOf(p.flagsSubMode, ['name-country', 'find-globe'] as const)
      ? p.flagsSubMode
      : defaults.flagsSubMode,
    bordersSubMode: isOneOf(p.bordersSubMode, ['chain', 'neighbors'] as const)
      ? p.bordersSubMode
      : defaults.bordersSubMode,
    blitzDuration: isOneOf(p.blitzDuration, [0, 180, 300, 600] as const)
      ? p.blitzDuration
      : defaults.blitzDuration,
    blitzAutoPan:
      typeof p.blitzAutoPan === 'boolean' ? p.blitzAutoPan : defaults.blitzAutoPan,
    learnTrack: isOneOf(p.learnTrack, ['countries', 'capitals', 'flags'] as const)
      ? p.learnTrack
      : defaults.learnTrack,
    learnRecallStyle: isOneOf(p.learnRecallStyle, ['mixed', 'pinpoint', 'identify'] as const)
      ? p.learnRecallStyle
      : defaults.learnRecallStyle,
    learnDailyNewLimit: isOneOf(p.learnDailyNewLimit, [5, 10, 20, 999] as const)
      ? p.learnDailyNewLimit
      : defaults.learnDailyNewLimit,
    learnBurySiblings:
      typeof p.learnBurySiblings === 'boolean'
        ? p.learnBurySiblings
        : defaults.learnBurySiblings,
    learnTypingAutocomplete:
      typeof p.learnTypingAutocomplete === 'boolean'
        ? p.learnTypingAutocomplete
        : defaults.learnTypingAutocomplete,
    learnBatchSize: isOneOf(p.learnBatchSize, [5, 10, 'all'] as const)
      ? p.learnBatchSize
      : defaults.learnBatchSize,
    learnSnowballMix:
      typeof p.learnSnowballMix === 'boolean'
        ? p.learnSnowballMix
        : defaults.learnSnowballMix,
    learnDrillFilter: isOneOf(p.learnDrillFilter, [
      'all-learned',
      'learning',
      'familiar',
      'mastered',
    ] as const)
      ? p.learnDrillFilter
      : defaults.learnDrillFilter,
    syncQuizToSrs:
      typeof p.syncQuizToSrs === 'boolean' ? p.syncQuizToSrs : defaults.syncQuizToSrs,
  };
}

export function loadPreferences(): UserPreferences {
  if (typeof window === 'undefined') return getDefaultPreferences();
  try {
    const raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return getDefaultPreferences();
    return sanitizePreferences(JSON.parse(raw));
  } catch {
    return getDefaultPreferences();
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

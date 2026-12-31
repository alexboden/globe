export type UiThemeId =
  | 'oceanic'
  | 'midnight'
  | 'orbital'
  | 'obsidian'
  | 'topo'
  | 'nord'
  | 'brass'
  | 'swiss'
  | 'botanical'
  | 'frost';

export const UI_THEME_IDS: readonly UiThemeId[] = [
  'oceanic',
  'midnight',
  'orbital',
  'obsidian',
  'topo',
  'nord',
  'brass',
  'swiss',
  'botanical',
  'frost',
] as const;

export interface UiThemeMeta {
  id: UiThemeId;
  name: string;
  tagline: string;
  mode: 'dark' | 'light';
  vibe: string;
  fontsLabel: string;
  /** Optional Google Fonts stylesheet URL loaded on demand when this theme is activated. */
  googleFontsHref?: string;
  /** Browser theme-color meta value */
  metaColor: string;
  /** Mini-card preview colors: [background, surface, text, accent, secondary, ocean] */
  preview: {
    bg: string;
    surface: string;
    border: string;
    text: string;
    accent: string;
    secondary: string;
    ocean: string;
    land: string;
  };
}

export const UI_THEMES: readonly UiThemeMeta[] = [
  {
    id: 'oceanic',
    name: 'Oceanic Atlas',
    tagline: 'Deep navy frosted glass, warm parchment land & amber gold',
    mode: 'dark',
    vibe: 'Default · Cartographic',
    fontsLabel: 'Fraunces · Inter',
    metaColor: '#07111e',
    preview: {
      bg: '#071221',
      surface: '#0b1b30',
      border: 'rgba(186, 214, 242, 0.25)',
      text: '#f2f5f8',
      accent: '#f5a623',
      secondary: '#19b879',
      ocean: '#1d527d',
      land: '#dfd8c8',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight Globe',
    tagline: 'Deep night ocean, slate continents & crisp sky contours',
    mode: 'dark',
    vibe: 'Night · High Contrast',
    fontsLabel: 'Fraunces · Inter',
    metaColor: '#040812',
    preview: {
      bg: '#050b16',
      surface: '#0a1628',
      border: 'rgba(125, 211, 252, 0.24)',
      text: '#f2f5f8',
      accent: '#f59e0b',
      secondary: '#38bdf8',
      ocean: '#0d2340',
      land: '#26384d',
    },
  },
  {
    id: 'orbital',
    name: 'Orbital Telemetry',
    tagline: 'Satellite mission control HUD with crisp cyan vector globe',
    mode: 'dark',
    vibe: 'Sci-Fi · Technical',
    fontsLabel: 'Chakra Petch · Inter',
    googleFontsHref:
      'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&display=swap',
    metaColor: '#050a11',
    preview: {
      bg: '#050a11',
      surface: '#071019',
      border: 'rgba(34, 211, 238, 0.4)',
      text: '#e6f6ff',
      accent: '#22d3ee',
      secondary: '#34d399',
      ocean: '#0b2438',
      land: '#143347',
    },
  },
  {
    id: 'obsidian',
    name: 'Obsidian & Champagne',
    tagline: 'Ultra-refined matte carbon with brushed champagne gold',
    mode: 'dark',
    vibe: 'Luxury · Minimal',
    fontsLabel: 'Instrument Serif · Inter',
    googleFontsHref:
      'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap',
    metaColor: '#0b0b0e',
    preview: {
      bg: '#0b0b0e',
      surface: '#141418',
      border: 'rgba(212, 175, 104, 0.34)',
      text: '#f3efe6',
      accent: '#d4af68',
      secondary: '#48b888',
      ocean: '#1a1b22',
      land: '#2f2e34',
    },
  },
  {
    id: 'topo',
    name: 'Topographic Night',
    tagline: 'Expedition field GPS — forest charcoal, sage & trail amber',
    mode: 'dark',
    vibe: 'Outdoor · Utilitarian',
    fontsLabel: 'Space Grotesk · Inter',
    googleFontsHref:
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap',
    metaColor: '#0e1613',
    preview: {
      bg: '#0e1613',
      surface: '#15221d',
      border: 'rgba(152, 189, 165, 0.28)',
      text: '#edf3ee',
      accent: '#f59e0b',
      secondary: '#4ade80',
      ocean: '#193530',
      land: '#354c41',
    },
  },
  {
    id: 'nord',
    name: 'Nord Polar Slate',
    tagline: 'Arctic Nord palette — polar slate, frost cyan & aurora green',
    mode: 'dark',
    vibe: 'Arctic · Calm',
    fontsLabel: 'Inter · JetBrains Mono',
    metaColor: '#2e3440',
    preview: {
      bg: '#242933',
      surface: '#2e3440',
      border: 'rgba(136, 192, 208, 0.28)',
      text: '#eceff4',
      accent: '#88c0d0',
      secondary: '#a3be8c',
      ocean: '#3b526b',
      land: '#4c566a',
    },
  },
  {
    id: 'brass',
    name: "Cartographer's Brass",
    tagline: '19th-century museum atlas — warm vellum & engraved brass',
    mode: 'light',
    vibe: 'Editorial · Heritage',
    fontsLabel: 'Cormorant Garamond · Jakarta',
    googleFontsHref:
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
    metaColor: '#efe6d5',
    preview: {
      bg: '#efe6d5',
      surface: '#fbf7ef',
      border: '#c9b89b',
      text: '#231d17',
      accent: '#a8762c',
      secondary: '#256f5c',
      ocean: '#99b6c7',
      land: '#ede2ca',
    },
  },
  {
    id: 'swiss',
    name: 'Swiss Cartographic',
    tagline: 'Crisp national-map precision — zero blur, grid & signal red',
    mode: 'light',
    vibe: 'Minimal · Architectural',
    fontsLabel: 'Space Grotesk · Inter',
    googleFontsHref:
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap',
    metaColor: '#edf0f4',
    preview: {
      bg: '#edf0f4',
      surface: '#ffffff',
      border: '#cbd3dc',
      text: '#111315',
      accent: '#e63926',
      secondary: '#14855d',
      ocean: '#b8d4ea',
      land: '#f2f1ec',
    },
  },
  {
    id: 'botanical',
    name: 'Botanical Editorial',
    tagline: 'Calm travel desk — eucalyptus mist, warm stone & terracotta',
    mode: 'light',
    vibe: 'Organic · Calm',
    fontsLabel: 'Fraunces · DM Sans',
    googleFontsHref:
      'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap',
    metaColor: '#dde4da',
    preview: {
      bg: '#dde4da',
      surface: '#fbf8f2',
      border: 'rgba(58, 79, 64, 0.22)',
      text: '#1f2b24',
      accent: '#c75c3a',
      secondary: '#447256',
      ocean: '#9fbdb3',
      land: '#efe8d8',
    },
  },
  {
    id: 'frost',
    name: 'Nordic Spatial Frost',
    tagline: 'Luminous frosted acrylic panes over bright daylight oceans',
    mode: 'light',
    vibe: 'Spatial · Glass',
    fontsLabel: 'Inter · JetBrains Mono',
    metaColor: '#ccdbe9',
    preview: {
      bg: '#ccdbe9',
      surface: 'rgba(255, 255, 255, 0.85)',
      border: 'rgba(15, 23, 42, 0.14)',
      text: '#0f172a',
      accent: '#007aff',
      secondary: '#059669',
      ocean: '#59a2e6',
      land: '#eef2f6',
    },
  },
] as const;

export const UI_THEME_BY_ID: Record<UiThemeId, UiThemeMeta> = Object.fromEntries(
  UI_THEMES.map((t) => [t.id, t]),
) as Record<UiThemeId, UiThemeMeta>;

export function isValidUiTheme(value: unknown): value is UiThemeId {
  return typeof value === 'string' && UI_THEME_IDS.includes(value as UiThemeId);
}

const loadedFontHrefs = new Set<string>();

/** Lazily inject Google Fonts stylesheet for a theme's bespoke display/body typeface once. */
export function ensureThemeFontsLoaded(themeId: UiThemeId): void {
  if (typeof document === 'undefined') return;
  const meta = UI_THEME_BY_ID[themeId];
  const href = meta?.googleFontsHref;
  if (!href || loadedFontHrefs.has(href)) return;
  loadedFontHrefs.add(href);

  const existing = document.querySelector(`link[rel="stylesheet"][href="${href}"]`);
  if (existing) return;

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

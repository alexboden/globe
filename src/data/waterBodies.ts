export type WaterBodyTier = 'ocean' | 'sea' | 'minor';

export interface WaterBodyLabel {
  id: string;
  /** Single-line or multi-line cartographic label (use '\n' for stacked ocean names) */
  name: string;
  /** [longitude, latitude] in degrees */
  center: [number, number];
  tier: WaterBodyTier;
  /** True when the name directly reveals a sovereign country name (hidden during active quiz guessing) */
  spoilerInQuiz?: boolean;
}

/**
 * Curated major oceans, seas, gulfs, bays, straits, and inland seas for 3D atlas labeling.
 * Coordinates are positioned over open water to stay clear of coastlines and island chains.
 */
export const WATER_BODY_LABELS: WaterBodyLabel[] = [
  // ===================== OCEANS (Tier 1) =====================
  { id: 'north-pacific', name: 'NORTH PACIFIC\nOCEAN', center: [-152, 24], tier: 'ocean' },
  { id: 'south-pacific', name: 'SOUTH PACIFIC\nOCEAN', center: [-126, -26], tier: 'ocean' },
  { id: 'north-atlantic', name: 'NORTH ATLANTIC\nOCEAN', center: [-40, 31], tier: 'ocean' },
  { id: 'south-atlantic', name: 'SOUTH ATLANTIC\nOCEAN', center: [-17, -25], tier: 'ocean' },
  { id: 'indian-ocean', name: 'INDIAN\nOCEAN', center: [78, -21], tier: 'ocean' },
  { id: 'arctic-ocean', name: 'ARCTIC OCEAN', center: [15, 82], tier: 'ocean' },
  { id: 'southern-ocean-e', name: 'SOUTHERN OCEAN', center: [75, -62], tier: 'ocean' },
  { id: 'southern-ocean-w', name: 'SOUTHERN OCEAN', center: [-105, -64], tier: 'ocean' },

  // ===================== MAJOR SEAS, GULFS & BAYS (Tier 2) =====================
  { id: 'mediterranean', name: 'Mediterranean Sea', center: [17.5, 35.2], tier: 'sea' },
  { id: 'caribbean', name: 'Caribbean Sea', center: [-75.5, 15.2], tier: 'sea' },
  { id: 'gulf-of-mexico', name: 'Gulf of Mexico', center: [-90.2, 25.0], tier: 'sea', spoilerInQuiz: true },
  { id: 'hudson-bay', name: 'Hudson Bay', center: [-85.0, 59.8], tier: 'sea' },
  { id: 'arabian-sea', name: 'Arabian Sea', center: [64.5, 15.5], tier: 'sea' },
  { id: 'bay-of-bengal', name: 'Bay of Bengal', center: [88.5, 14.8], tier: 'sea' },
  { id: 'south-china-sea', name: 'South China Sea', center: [114.2, 13.5], tier: 'sea', spoilerInQuiz: true },
  { id: 'philippine-sea', name: 'Philippine Sea', center: [134.5, 20.5], tier: 'sea', spoilerInQuiz: true },
  { id: 'coral-sea', name: 'Coral Sea', center: [155.5, -18.2], tier: 'sea' },
  { id: 'tasman-sea', name: 'Tasman Sea', center: [160.5, -38.0], tier: 'sea' },
  { id: 'bering-sea', name: 'Bering Sea', center: [-175.5, 58.2], tier: 'sea' },
  { id: 'sea-of-okhotsk', name: 'Sea of Okhotsk', center: [148.5, 54.0], tier: 'sea' },
  { id: 'norwegian-sea', name: 'Norwegian Sea', center: [3.5, 67.5], tier: 'sea', spoilerInQuiz: true },
  { id: 'barents-sea', name: 'Barents Sea', center: [38.0, 74.2], tier: 'sea' },
  { id: 'north-sea', name: 'North Sea', center: [3.2, 56.4], tier: 'sea' },
  { id: 'baltic-sea', name: 'Baltic Sea', center: [19.6, 57.6], tier: 'sea' },
  { id: 'black-sea', name: 'Black Sea', center: [34.4, 43.3], tier: 'sea' },
  { id: 'caspian-sea', name: 'Caspian Sea', center: [51.2, 41.8], tier: 'sea' },
  { id: 'red-sea', name: 'Red Sea', center: [38.4, 20.6], tier: 'sea' },
  { id: 'persian-gulf', name: 'Persian Gulf', center: [51.6, 26.8], tier: 'sea' },
  { id: 'gulf-of-aden', name: 'Gulf of Aden', center: [47.8, 12.6], tier: 'sea' },
  { id: 'gulf-of-guinea', name: 'Gulf of Guinea', center: [2.0, 1.8], tier: 'sea', spoilerInQuiz: true },
  { id: 'mozambique-channel', name: 'Mozambique Channel', center: [41.2, -18.5], tier: 'sea', spoilerInQuiz: true },
  { id: 'labrador-sea', name: 'Labrador Sea', center: [-52.0, 57.5], tier: 'sea' },
  { id: 'gulf-of-alaska', name: 'Gulf of Alaska', center: [-144.5, 56.8], tier: 'sea' },
  { id: 'sargasso-sea', name: 'Sargasso Sea', center: [-65.5, 28.5], tier: 'sea' },
  { id: 'bay-of-biscay', name: 'Bay of Biscay', center: [-5.2, 45.2], tier: 'sea' },
  { id: 'east-china-sea', name: 'East China Sea', center: [125.2, 29.5], tier: 'sea', spoilerInQuiz: true },
  { id: 'sea-of-japan', name: 'Sea of Japan', center: [135.2, 40.0], tier: 'sea', spoilerInQuiz: true },
  { id: 'andaman-sea', name: 'Andaman Sea', center: [95.8, 10.6], tier: 'sea' },
  { id: 'java-sea', name: 'Java Sea', center: [111.4, -5.2], tier: 'sea' },
  { id: 'arafura-sea', name: 'Arafura Sea', center: [135.5, -9.2], tier: 'sea' },
  { id: 'timor-sea', name: 'Timor Sea', center: [127.4, -11.4], tier: 'sea', spoilerInQuiz: true },
  { id: 'great-australian-bight', name: 'Great Australian Bight', center: [130.0, -35.2], tier: 'sea', spoilerInQuiz: true },
  { id: 'weddell-sea', name: 'Weddell Sea', center: [-44.0, -72.5], tier: 'sea' },
  { id: 'ross-sea', name: 'Ross Sea', center: [177.0, -75.0], tier: 'sea' },
  { id: 'drake-passage', name: 'Drake Passage', center: [-64.5, -58.8], tier: 'sea' },

  // ===================== REGIONAL SEAS, STRAITS & GREAT LAKES (Tier 3) =====================
  { id: 'adriatic-sea', name: 'Adriatic Sea', center: [15.8, 43.1], tier: 'minor' },
  { id: 'aegean-sea', name: 'Aegean Sea', center: [25.1, 38.4], tier: 'minor' },
  { id: 'tyrrhenian-sea', name: 'Tyrrhenian Sea', center: [12.4, 40.1], tier: 'minor' },
  { id: 'ionian-sea', name: 'Ionian Sea', center: [18.5, 37.3], tier: 'minor' },
  { id: 'english-channel', name: 'English Channel', center: [-2.2, 50.0], tier: 'minor' },
  { id: 'irish-sea', name: 'Irish Sea', center: [-4.8, 53.7], tier: 'minor', spoilerInQuiz: true },
  { id: 'yellow-sea', name: 'Yellow Sea', center: [123.5, 35.8], tier: 'minor' },
  { id: 'gulf-of-thailand', name: 'Gulf of Thailand', center: [101.6, 9.6], tier: 'minor', spoilerInQuiz: true },
  { id: 'strait-of-malacca', name: 'Strait of Malacca', center: [100.4, 3.4], tier: 'minor' },
  { id: 'gulf-of-oman', name: 'Gulf of Oman', center: [58.4, 24.4], tier: 'minor', spoilerInQuiz: true },
  { id: 'gulf-of-california', name: 'Gulf of California', center: [-110.8, 27.2], tier: 'minor' },
  { id: 'baffin-bay', name: 'Baffin Bay', center: [-67.0, 73.0], tier: 'minor' },
  { id: 'beaufort-sea', name: 'Beaufort Sea', center: [-136.5, 72.5], tier: 'minor' },
  { id: 'kara-sea', name: 'Kara Sea', center: [74.5, 75.8], tier: 'minor' },
  { id: 'laptev-sea', name: 'Laptev Sea', center: [126.0, 76.2], tier: 'minor' },
  { id: 'chukchi-sea', name: 'Chukchi Sea', center: [-171.0, 69.2], tier: 'minor' },
  { id: 'celebes-sea', name: 'Celebes Sea', center: [122.0, 3.4], tier: 'minor' },
  { id: 'banda-sea', name: 'Banda Sea', center: [128.0, -5.6], tier: 'minor' },
  { id: 'gulf-of-carpentaria', name: 'Gulf of Carpentaria', center: [139.0, -14.2], tier: 'minor' },
  { id: 'gulf-of-bothnia', name: 'Gulf of Bothnia', center: [20.2, 62.6], tier: 'minor' },
  { id: 'great-lakes', name: 'Great Lakes', center: [-84.8, 45.5], tier: 'minor' },
  { id: 'lake-victoria', name: 'Lake Victoria', center: [33.0, -1.1], tier: 'minor' },
];

import {
  BookmarkPlus,
  Compass,
  Crosshair,
  Eye,
  Globe2,
  GraduationCap,
  Landmark,
  ListChecks,
  Moon,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CONTINENTS, COUNTRIES } from '../data/countries';
import type { CustomList } from '../game/customLists';
import {
  isCustomListSelection,
  type GameMode,
  type PoolSelection,
  type RegionFilter,
} from '../game/types';
import type { GlobeTheme } from '../globe/GlobeEngine';

interface TopBarProps {
  mode: GameMode;
  onModeChange: (mode: GameMode) => void;
  selection: PoolSelection;
  onSelectionChange: (selection: PoolSelection) => void;
  customLists: CustomList[];
  onOpenListsModal: () => void;
  recordsCount: number;
  onOpenRecordsModal: () => void;
  srsDueCount?: number;
  theme: GlobeTheme;
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const MODE_ITEMS: { id: GameMode; label: string; icon: typeof Crosshair }[] = [
  { id: 'learn', label: 'Learn', icon: GraduationCap },
  { id: 'pinpoint', label: 'Pinpoint', icon: Crosshair },
  { id: 'identify', label: 'Identify', icon: Eye },
  { id: 'capitals', label: 'Capitals', icon: Landmark },
  { id: 'blitz', label: 'Name All', icon: ListChecks },
  { id: 'explore', label: 'Explore', icon: Compass },
];

function getRegionCount(region: RegionFilter): number {
  if (region === 'World') return COUNTRIES.length;
  return COUNTRIES.filter((c) => c.continent === region).length;
}

export function TopBar({
  mode,
  onModeChange,
  selection,
  onSelectionChange,
  customLists,
  onOpenListsModal,
  recordsCount,
  onOpenRecordsModal,
  srsDueCount = 0,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
}: TopBarProps) {
  const usingCustomList = isCustomListSelection(selection);

  return (
    <header className="top-bar">
      <div className="brand-chip glass-panel hud-interactive">
        <div className="brand-mark">
          <Globe2 size={15} strokeWidth={2.2} />
        </div>
        <span className="brand-title">MERIDIAN</span>
      </div>

      <nav className="mode-tabs glass-panel hud-interactive" aria-label="Game Modes">
        {MODE_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`mode-tab ${mode === id ? 'active' : ''}`}
            onClick={() => onModeChange(id)}
          >
            <Icon size={15} strokeWidth={2} />
            <span>{label}</span>
            {id === 'learn' && srsDueCount > 0 && (
              <span className="tab-due-badge" title={`${srsDueCount} countries due for review`}>
                {srsDueCount > 99 ? '99+' : srsDueCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="utility-group hud-interactive">
        <label
          className={`region-select-wrap glass-panel ${usingCustomList ? 'custom-active' : ''}`}
          title="Choose active region or custom practice list"
        >
          <Globe2 size={14} color={usingCustomList ? 'var(--accent-gold)' : undefined} />
          <select
            className="region-select"
            value={selection}
            onChange={(e) => onSelectionChange(e.target.value as PoolSelection)}
            aria-label="Region or practice list"
          >
            <optgroup label="Regions">
              <option value="World">World ({getRegionCount('World')})</option>
              {CONTINENTS.map((cont) => (
                <option key={cont} value={cont}>
                  {cont} ({getRegionCount(cont)})
                </option>
              ))}
            </optgroup>
            {customLists.length > 0 && (
              <optgroup label="My Practice Lists">
                {customLists.map((list) => (
                  <option key={list.id} value={`list:${list.id}`}>
                    ★ {list.name} ({list.countryIds.length})
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </label>

        <button
          type="button"
          className={`lists-trigger-btn glass-panel ${usingCustomList ? 'active' : ''}`}
          onClick={onOpenListsModal}
          title="Create or manage custom practice lists"
        >
          <BookmarkPlus size={15} />
          <span>Lists</span>
          {customLists.length > 0 && (
            <span className="lists-count-badge">{customLists.length}</span>
          )}
        </button>

        <button
          type="button"
          className={`icon-btn glass-panel ${recordsCount > 0 ? 'has-records' : ''}`}
          onClick={onOpenRecordsModal}
          title="View personal records"
          aria-label="View personal records"
        >
          <Trophy size={16} />
        </button>

        <button
          type="button"
          className="icon-btn glass-panel"
          onClick={onToggleTheme}
          title={theme === 'oceanic' ? 'Switch to Midnight Globe' : 'Switch to Oceanic Atlas'}
          aria-label="Toggle globe theme"
        >
          {theme === 'oceanic' ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        <button
          type="button"
          className="icon-btn glass-panel"
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          aria-label="Toggle sound effects"
        >
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>
    </header>
  );
}

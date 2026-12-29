import { useEffect, useRef, useState } from 'react';
import {
  BookmarkPlus,
  CalendarDays,
  Check,
  ChevronDown,
  Compass,
  Crosshair,
  Eye,
  Flag,
  GitBranch,
  Globe2,
  GraduationCap,
  Landmark,
  ListChecks,
  Moon,
  Settings2,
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
import { COUNTRIES_BY_CONTINENT } from '../utils/countryGroups';

interface TopBarProps {
  mode: GameMode;
  onModeChange: (mode: GameMode) => void;
  selection: PoolSelection;
  onSelectionChange: (selection: PoolSelection) => void;
  customLists: CustomList[];
  onOpenListsModal: () => void;
  recordsCount: number;
  onOpenRecordsModal: () => void;
  onOpenSettingsModal: () => void;
  srsDueCount?: number;
  dailyCompletedToday?: boolean;
  theme: GlobeTheme;
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const MODE_ITEMS: {
  id: GameMode;
  label: string;
  desc: string;
  icon: typeof Crosshair;
}[] = [
  { id: 'learn', label: 'Learn', desc: 'Spaced repetition & tours', icon: GraduationCap },
  { id: 'daily', label: 'Daily', desc: '10-question daily expedition', icon: CalendarDays },
  { id: 'pinpoint', label: 'Pinpoint', desc: 'Click countries on globe', icon: Crosshair },
  { id: 'identify', label: 'Identify', desc: 'Name highlighted country', icon: Eye },
  { id: 'capitals', label: 'Capitals', desc: 'Match world capitals', icon: Landmark },
  { id: 'flags', label: 'Flags', desc: 'Recognize world flags', icon: Flag },
  { id: 'borders', label: 'Borders', desc: 'Border chains & neighbors', icon: GitBranch },
  { id: 'blitz', label: 'Name All', desc: 'Timed or untimed blitz', icon: ListChecks },
  { id: 'explore', label: 'Explore', desc: 'Interactive 3D atlas', icon: Compass },
];

function getRegionCount(region: RegionFilter): number {
  if (region === 'World') return COUNTRIES.length;
  return COUNTRIES_BY_CONTINENT[region].length;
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
  onOpenSettingsModal,
  srsDueCount = 0,
  dailyCompletedToday = false,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement | null>(null);
  const usingCustomList = isCustomListSelection(selection);

  const activeItem = MODE_ITEMS.find((m) => m.id === mode) ?? MODE_ITEMS[0];
  const ActiveIcon = activeItem.icon;

  // Close mode menu on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="top-bar">
      <div className="brand-chip glass-panel hud-interactive">
        <div className="brand-mark">
          <Globe2 size={15} strokeWidth={2.2} />
        </div>
        <span className="brand-title">GLOBE</span>
      </div>

      {/* Collapsible Mode Switcher */}
      <nav ref={switcherRef} className="mode-switcher hud-interactive" aria-label="Game Modes">
        <button
          type="button"
          className={`mode-switcher-trigger glass-panel ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          title="Switch game mode"
        >
          <ActiveIcon size={15} strokeWidth={2.1} className="mode-trigger-icon" />
          <span className="mode-trigger-label">{activeItem.label}</span>
          {mode === 'learn' && srsDueCount > 0 ? (
            <span className="tab-due-badge">
              {srsDueCount > 99 ? '99+' : srsDueCount}
            </span>
          ) : srsDueCount > 0 ? (
            <span
              className="mode-due-dot"
              title={`${srsDueCount} cards due for spaced-repetition review`}
            />
          ) : null}
          <ChevronDown size={14} className={`mode-trigger-chevron ${menuOpen ? 'open' : ''}`} />
        </button>

        {menuOpen && (
          <div className="mode-switcher-menu glass-panel" role="menu">
            {MODE_ITEMS.map(({ id, label, desc, icon: Icon }) => {
              const isActive = mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isActive}
                  className={`mode-menu-item ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    onModeChange(id);
                    setMenuOpen(false);
                  }}
                >
                  <span className="mode-menu-icon">
                    <Icon size={15} strokeWidth={2} />
                  </span>
                  <span className="mode-menu-copy">
                    <span className="mode-menu-label">
                      {label}
                      {id === 'learn' && srsDueCount > 0 && (
                        <span className="tab-due-badge">
                          {srsDueCount > 99 ? '99+' : srsDueCount} due
                        </span>
                      )}
                      {id === 'daily' && !dailyCompletedToday && (
                        <span className="tab-due-badge daily-new-badge">New</span>
                      )}
                    </span>
                    <span className="mode-menu-desc">{desc}</span>
                  </span>
                  {isActive && <Check size={14} className="mode-menu-check" />}
                </button>
              );
            })}
          </div>
        )}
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
          aria-label={
            customLists.length > 0
              ? `Practice lists (${customLists.length})`
              : 'Practice lists'
          }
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
          onClick={onOpenSettingsModal}
          title="Settings, accessibility & data backup"
          aria-label="Open settings and backup"
        >
          <Settings2 size={16} />
        </button>

        <button
          type="button"
          className="icon-btn glass-panel desktop-only-topbar-btn"
          onClick={onToggleTheme}
          title={theme === 'oceanic' ? 'Switch to Midnight Globe' : 'Switch to Oceanic Atlas'}
          aria-label={theme === 'oceanic' ? 'Switch to Midnight Globe theme' : 'Switch to Oceanic Atlas theme'}
          aria-pressed={theme === 'midnight'}
        >
          {theme === 'oceanic' ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        <button
          type="button"
          className="icon-btn glass-panel desktop-only-topbar-btn"
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          aria-pressed={soundEnabled}
        >
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>
    </header>
  );
}

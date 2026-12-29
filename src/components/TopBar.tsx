import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  Bookmark,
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
  MapPin,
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
  getCustomListId,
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

/** Strip a redundant trailing "(85)" when the UI already displays the country count pill. */
function formatListDisplayName(name: string, count: number): string {
  const trimmed = name.trim();
  const suffix = `(${count})`;
  if (trimmed.endsWith(suffix)) {
    const stripped = trimmed.slice(0, -suffix.length).trim();
    if (stripped.length > 0) return stripped;
  }
  return trimmed;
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
  const [openMenu, setOpenMenu] = useState<'mode' | 'region' | null>(null);
  const switcherRef = useRef<HTMLDivElement | null>(null);
  const modeTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modeMenuRef = useRef<HTMLDivElement | null>(null);
  const regionSwitcherRef = useRef<HTMLDivElement | null>(null);
  const regionTriggerRef = useRef<HTMLButtonElement | null>(null);
  const regionMenuRef = useRef<HTMLDivElement | null>(null);

  const modeMenuOpen = openMenu === 'mode';
  const regionMenuOpen = openMenu === 'region';

  const usingCustomList = isCustomListSelection(selection);
  const activeCustomListId = getCustomListId(selection);
  const activeCustomList = activeCustomListId
    ? customLists.find((l) => l.id === activeCustomListId) ?? null
    : null;

  const activeRegionLabel = activeCustomList
    ? formatListDisplayName(activeCustomList.name, activeCustomList.countryIds.length)
    : usingCustomList
      ? 'Custom List'
      : selection;
  const activeRegionCount = activeCustomList
    ? activeCustomList.countryIds.length
    : usingCustomList
      ? 0
      : getRegionCount(selection as RegionFilter);

  const activeItem = MODE_ITEMS.find((m) => m.id === mode) ?? MODE_ITEMS[0];
  const ActiveIcon = activeItem.icon;

  // Close active menu on outside pointerdown or Escape (restoring trigger focus on Escape)
  useEffect(() => {
    if (!openMenu) return;
    const activeContainer = openMenu === 'mode' ? switcherRef.current : regionSwitcherRef.current;
    const activeTrigger = openMenu === 'mode' ? modeTriggerRef.current : regionTriggerRef.current;

    const onPointerDown = (e: PointerEvent) => {
      if (activeContainer && !activeContainer.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpenMenu(null);
        activeTrigger?.focus();
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

  const handleMenuListKeyDown = (
    e: ReactKeyboardEvent<HTMLDivElement>,
    container: HTMLDivElement | null,
  ) => {
    if (!container) return;
    const items = Array.from(
      container.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"], [role="menuitem"]'),
    );
    if (items.length === 0) return;

    const currentIndex = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(currentIndex + 1) % items.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(currentIndex - 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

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
          ref={modeTriggerRef}
          type="button"
          className={`mode-switcher-trigger glass-panel ${modeMenuOpen ? 'open' : ''}`}
          onClick={() => setOpenMenu((m) => (m === 'mode' ? null : 'mode'))}
          aria-haspopup="menu"
          aria-expanded={modeMenuOpen}
          title="Switch game mode"
        >
          <ActiveIcon size={15} strokeWidth={2.1} className="mode-trigger-icon" aria-hidden="true" />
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
          <ChevronDown
            size={14}
            className={`mode-trigger-chevron ${modeMenuOpen ? 'open' : ''}`}
            aria-hidden="true"
          />
        </button>

        {modeMenuOpen && (
          <div
            ref={modeMenuRef}
            className="mode-switcher-menu glass-panel"
            role="menu"
            aria-label="Game Modes"
            onKeyDown={(e) => handleMenuListKeyDown(e, modeMenuRef.current)}
          >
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
                    setOpenMenu(null);
                  }}
                >
                  <span className="mode-menu-icon" aria-hidden="true">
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
                  {isActive && <Check size={14} className="mode-menu-check" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}
      </nav>

      <div className="utility-group hud-interactive">
        {/* Custom Dark-Glass Region & Practice List Switcher */}
        <div ref={regionSwitcherRef} className="region-switcher">
          <button
            ref={regionTriggerRef}
            type="button"
            className={`region-select-wrap region-switcher-trigger glass-panel ${
              usingCustomList ? 'custom-active' : ''
            } ${regionMenuOpen ? 'open' : ''}`}
            onClick={() => setOpenMenu((m) => (m === 'region' ? null : 'region'))}
            aria-haspopup="menu"
            aria-expanded={regionMenuOpen}
            aria-label={`Region or practice list: ${activeRegionLabel} (${activeRegionCount} countries)`}
            title="Choose active region or custom practice list"
          >
            {usingCustomList ? (
              <Bookmark
                size={14}
                strokeWidth={2.1}
                className="region-trigger-icon custom"
                aria-hidden="true"
              />
            ) : (
              <Globe2
                size={14}
                strokeWidth={2}
                className="region-trigger-icon"
                aria-hidden="true"
              />
            )}
            <span className="region-trigger-label">{activeRegionLabel}</span>
            <span className="region-trigger-count">{activeRegionCount}</span>
            <ChevronDown
              size={14}
              className={`mode-trigger-chevron ${regionMenuOpen ? 'open' : ''}`}
              aria-hidden="true"
            />
          </button>

          {regionMenuOpen && (
            <div
              ref={regionMenuRef}
              className="region-switcher-menu glass-panel"
              role="menu"
              aria-label="Regions and practice lists"
              onKeyDown={(e) => handleMenuListKeyDown(e, regionMenuRef.current)}
            >
              <div className="region-menu-scroll">
                <div className="region-menu-section-label">Regions</div>

                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={selection === 'World'}
                  className={`region-menu-item ${selection === 'World' ? 'active' : ''}`}
                  onClick={() => {
                    onSelectionChange('World');
                    setOpenMenu(null);
                  }}
                >
                  <span className="region-menu-leading" aria-hidden="true">
                    <Globe2 size={14} strokeWidth={2} />
                  </span>
                  <span className="region-menu-name">World</span>
                  <span className="region-menu-count">{getRegionCount('World')}</span>
                  <span className="region-menu-check-slot" aria-hidden="true">
                    {selection === 'World' && <Check size={14} className="mode-menu-check" />}
                  </span>
                </button>

                {CONTINENTS.map((cont) => {
                  const isActive = selection === cont;
                  return (
                    <button
                      key={cont}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isActive}
                      className={`region-menu-item ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        onSelectionChange(cont);
                        setOpenMenu(null);
                      }}
                    >
                      <span className="region-menu-leading subtle" aria-hidden="true">
                        <MapPin size={13} strokeWidth={1.9} />
                      </span>
                      <span className="region-menu-name">{cont}</span>
                      <span className="region-menu-count">{getRegionCount(cont)}</span>
                      <span className="region-menu-check-slot" aria-hidden="true">
                        {isActive && <Check size={14} className="mode-menu-check" />}
                      </span>
                    </button>
                  );
                })}

                {customLists.length > 0 && (
                  <>
                    <div className="region-menu-divider" role="separator" />
                    <div className="region-menu-section-label">My Practice Lists</div>
                    {customLists.map((list) => {
                      const val = `list:${list.id}` as PoolSelection;
                      const isActive = selection === val;
                      const displayName = formatListDisplayName(list.name, list.countryIds.length);
                      return (
                        <button
                          key={list.id}
                          type="button"
                          role="menuitemradio"
                          aria-checked={isActive}
                          className={`region-menu-item custom-list-item ${isActive ? 'active' : ''}`}
                          onClick={() => {
                            onSelectionChange(val);
                            setOpenMenu(null);
                          }}
                        >
                          <span className="region-menu-leading custom" aria-hidden="true">
                            <Bookmark size={13} strokeWidth={2} />
                          </span>
                          <span className="region-menu-name" title={displayName}>
                            {displayName}
                          </span>
                          <span className="region-menu-count">{list.countryIds.length}</span>
                          <span className="region-menu-check-slot" aria-hidden="true">
                            {isActive && <Check size={14} className="mode-menu-check" />}
                          </span>
                        </button>
                      );
                    })}
                  </>
                )}
              </div>

              <div className="region-menu-footer">
                <button
                  type="button"
                  role="menuitem"
                  className="region-menu-manage-btn"
                  onClick={() => {
                    setOpenMenu(null);
                    onOpenListsModal();
                  }}
                >
                  <BookmarkPlus size={14} aria-hidden="true" />
                  <span>
                    {customLists.length > 0 ? 'Manage Practice Lists…' : 'New Practice List…'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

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
          aria-label={
            theme === 'oceanic'
              ? 'Switch to Midnight Globe theme'
              : 'Switch to Oceanic Atlas theme'
          }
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

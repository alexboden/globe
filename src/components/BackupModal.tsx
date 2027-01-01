import { useRef, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  ChevronRight,
  CircleDot,
  Copy,
  Database,
  Download,
  Eye,
  Globe,
  GraduationCap,
  MapPin,
  Palette,
  Settings2,
  Tag,
  Trophy,
  Upload,
  Volume2,
  VolumeX,
  Waves,
  X,
} from 'lucide-react';
import {
  applyBackupPayload,
  exportBackupJson,
  parseAndValidateBackupJson,
  type GlobeBackupPayload,
} from '../game/backup';
import { UI_THEMES, type UiThemeId } from '../game/themes';
import { copyTextToClipboard } from '../utils/browser';
import { useDialogFocusTrap } from '../utils/useDialogFocusTrap';

interface BackupModalProps {
  theme: UiThemeId;
  onSelectTheme: (theme: UiThemeId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  colorblindMode: boolean;
  onToggleColorblindMode: () => void;
  syncQuizToSrs: boolean;
  onToggleSyncQuizToSrs: () => void;
  showCapitalPins: boolean;
  onToggleShowCapitalPins: () => void;
  showWaterLabels: boolean;
  onToggleWaterLabels: () => void;
  showMicrostateDots: boolean;
  onToggleMicrostateDots: () => void;
  exploreLabelsEnabled: boolean;
  onToggleExploreLabels: () => void;
  transparentGlobe: boolean;
  onToggleTransparentGlobe: () => void;
  customListsCount: number;
  usingCustomList: boolean;
  recordsCount: number;
  onOpenListsModal: () => void;
  onOpenRecordsModal: () => void;
  onImportSuccess: (payload: GlobeBackupPayload) => void;
  onClose: () => void;
}

type SettingsTab = 'general' | 'backup';
type ThemeFilter = 'all' | 'dark' | 'light';

export function BackupModal({
  theme,
  onSelectTheme,
  soundEnabled,
  onToggleSound,
  colorblindMode,
  onToggleColorblindMode,
  syncQuizToSrs,
  onToggleSyncQuizToSrs,
  showCapitalPins,
  onToggleShowCapitalPins,
  showWaterLabels,
  onToggleWaterLabels,
  showMicrostateDots,
  onToggleMicrostateDots,
  exploreLabelsEnabled,
  onToggleExploreLabels,
  transparentGlobe,
  onToggleTransparentGlobe,
  customListsCount,
  usingCustomList,
  recordsCount,
  onOpenListsModal,
  onOpenRecordsModal,
  onImportSuccess,
  onClose,
}: BackupModalProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [themeFilter, setThemeFilter] = useState<ThemeFilter>('all');
  const [pasteJson, setPasteJson] = useState('');
  const [status, setStatus] = useState<{ tone: 'ok' | 'err'; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useDialogFocusTrap(modalRef, { onClose });

  const visibleThemes =
    themeFilter === 'all'
      ? UI_THEMES
      : UI_THEMES.filter((item) => item.mode === themeFilter);

  const handleDownload = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `globe-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus({ tone: 'ok', text: 'Backup JSON downloaded.' });
  };

  const handleCopyJson = async () => {
    const json = exportBackupJson();
    const ok = await copyTextToClipboard(json);
    if (ok) {
      setCopied(true);
      setStatus({ tone: 'ok', text: 'Backup JSON copied to clipboard.' });
      setTimeout(() => setCopied(false), 1800);
    } else {
      setStatus({ tone: 'err', text: 'Clipboard unavailable — use Download Backup instead.' });
    }
  };

  const runImport = (raw: string) => {
    const result = parseAndValidateBackupJson(raw);
    if (!result.ok || !result.payload) {
      setStatus({ tone: 'err', text: result.error ?? 'Import failed.' });
      return;
    }
    applyBackupPayload(result.payload);
    onImportSuccess(result.payload);
    setPasteJson('');
    setStatus({
      tone: 'ok',
      text: `Restored backup (${result.payload.customLists.length} lists, ${Object.keys(result.payload.srs.countries.cards).length} country cards).`,
    });
  };

  return (
    <div
      className="modal-backdrop hud-interactive"
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget && (e.pointerType !== 'mouse' || e.button === 0)) {
          onClose();
        }
      }}
    >
      <div ref={modalRef} tabIndex={-1} className="lists-modal settings-modal glass-panel">
        <div className="lists-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="brand-mark" style={{ width: 32, height: 32 }}>
              <Settings2 size={16} />
            </div>
            <div>
              <h2 className="lists-modal-title">Settings</h2>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                UI theme, map overlays, practice tools &amp; local backup
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-ghost"
            style={{ padding: 6 }}
            onClick={onClose}
            aria-label="Close settings"
          >
            <X size={18} />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="settings-tabs-bar">
          <div className="segmented-control" role="tablist" aria-label="Settings sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'general'}
              className={`seg-btn ${activeTab === 'general' ? 'active' : ''}`}
              onClick={() => setActiveTab('general')}
            >
              <Palette size={12} style={{ verticalAlign: -1, marginRight: 5 }} aria-hidden="true" />
              UI &amp; Controls
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'backup'}
              className={`seg-btn ${activeTab === 'backup' ? 'active' : ''}`}
              onClick={() => setActiveTab('backup')}
            >
              <Database size={12} style={{ verticalAlign: -1, marginRight: 5 }} aria-hidden="true" />
              Backup &amp; Data
            </button>
          </div>
        </div>

        <div className="lists-modal-body">
          {activeTab === 'general' ? (
            <>
              {/* Quick Tools (moved from Top Bar) */}
              <div className="lists-section">
                <div className="lists-section-label">Library &amp; Records</div>
                <div className="settings-quick-actions">
                  <button
                    type="button"
                    className={`settings-action-card ${usingCustomList ? 'active' : ''}`}
                    onClick={() => {
                      onClose();
                      onOpenListsModal();
                    }}
                  >
                    <span className="settings-action-icon" aria-hidden="true">
                      <BookmarkPlus size={16} />
                    </span>
                    <span className="settings-action-copy">
                      <span className="settings-action-title">
                        Practice Lists
                        {customListsCount > 0 && (
                          <span className="lists-count-badge">{customListsCount}</span>
                        )}
                      </span>
                      <span className="settings-action-sub">
                        {customListsCount > 0
                          ? `Manage or share ${customListsCount} custom ${customListsCount === 1 ? 'list' : 'lists'}`
                          : 'Build custom country sets to drill'}
                      </span>
                    </span>
                    <ChevronRight size={15} className="settings-action-arrow" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    className="settings-action-card"
                    onClick={() => {
                      onClose();
                      onOpenRecordsModal();
                    }}
                  >
                    <span className="settings-action-icon" aria-hidden="true">
                      <Trophy size={16} />
                    </span>
                    <span className="settings-action-copy">
                      <span className="settings-action-title">
                        Personal Records
                        {recordsCount > 0 && (
                          <span className="lists-count-badge">{recordsCount}</span>
                        )}
                      </span>
                      <span className="settings-action-sub">
                        {recordsCount > 0
                          ? 'View high scores, streaks & fast times'
                          : 'Complete a round to track bests'}
                      </span>
                    </span>
                    <ChevronRight size={15} className="settings-action-arrow" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* UI & Globe Theme Picker */}
              <div className="lists-section">
                <div className="theme-section-head">
                  <div className="lists-section-label">UI &amp; Globe Theme</div>
                  <div className="segmented-control" role="group" aria-label="Filter themes">
                    <button
                      type="button"
                      className={`seg-btn ${themeFilter === 'all' ? 'active' : ''}`}
                      onClick={() => setThemeFilter('all')}
                    >
                      All ({UI_THEMES.length})
                    </button>
                    <button
                      type="button"
                      className={`seg-btn ${themeFilter === 'dark' ? 'active' : ''}`}
                      onClick={() => setThemeFilter('dark')}
                    >
                      Dark (6)
                    </button>
                    <button
                      type="button"
                      className={`seg-btn ${themeFilter === 'light' ? 'active' : ''}`}
                      onClick={() => setThemeFilter('light')}
                    >
                      Light (4)
                    </button>
                  </div>
                </div>

                <div className="theme-picker-grid" role="radiogroup" aria-label="UI and globe theme">
                  {visibleThemes.map((item) => {
                    const isActive = item.id === theme;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        className={`theme-card ${isActive ? 'active' : ''}`}
                        onClick={() => onSelectTheme(item.id)}
                      >
                        <span
                          className="theme-mini-preview"
                          style={{ background: item.preview.bg }}
                          aria-hidden="true"
                        >
                          <span
                            className="theme-mini-pill"
                            style={{
                              background: item.preview.surface,
                              border: `1px solid ${item.preview.border}`,
                            }}
                          >
                            <span
                              className="theme-mini-dot"
                              style={{ background: item.preview.accent }}
                            />
                            <span
                              className="theme-mini-dot"
                              style={{ background: item.preview.secondary }}
                            />
                          </span>
                          <span
                            className="theme-mini-globe"
                            style={{ background: item.preview.ocean }}
                          >
                            <span
                              className="theme-mini-land"
                              style={{ background: item.preview.land }}
                            />
                            <span
                              className="theme-mini-land-2"
                              style={{ background: item.preview.land }}
                            />
                          </span>
                        </span>

                        <span className="theme-card-body">
                          <span className="theme-card-title-row">
                            <span className="theme-card-name">{item.name}</span>
                            <span className="theme-mode-tag">{item.mode}</span>
                          </span>
                          <span className="theme-card-tagline">{item.tagline}</span>
                          <span className="theme-card-footer">
                            <span className="theme-swatch-dots" aria-hidden="true">
                              <span
                                className="theme-swatch-dot"
                                style={{ background: item.preview.surface }}
                              />
                              <span
                                className="theme-swatch-dot"
                                style={{ background: item.preview.ocean }}
                              />
                              <span
                                className="theme-swatch-dot"
                                style={{ background: item.preview.accent }}
                              />
                              <span
                                className="theme-swatch-dot"
                                style={{ background: item.preview.secondary }}
                              />
                            </span>
                            {isActive && (
                              <span className="theme-active-check">
                                <Check size={11} strokeWidth={2.6} aria-hidden="true" />
                                Active
                              </span>
                            )}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Globe & Map Display Toggles (moved from bottom-right GlobeControls) */}
              <div className="lists-section">
                <div className="lists-section-label">Globe &amp; Map Display</div>
                <div className="settings-toggle-grid">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showWaterLabels}
                    className={`settings-toggle-row ${showWaterLabels ? 'active' : ''}`}
                    onClick={onToggleWaterLabels}
                  >
                    <div className="settings-toggle-copy">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                        <Waves size={14} /> Ocean &amp; Sea Labels
                      </span>
                      <span className="settings-toggle-desc">
                        Show water body names on the globe
                      </span>
                    </div>
                    <span className={`toggle-pill ${showWaterLabels ? 'on' : ''}`}>
                      {showWaterLabels ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={showMicrostateDots}
                    className={`settings-toggle-row ${showMicrostateDots ? 'active' : ''}`}
                    onClick={onToggleMicrostateDots}
                  >
                    <div className="settings-toggle-copy">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                        <CircleDot size={14} /> Microstate Rings
                      </span>
                      <span className="settings-toggle-desc">
                        Locator rings for tiny islands &amp; city-states
                      </span>
                    </div>
                    <span className={`toggle-pill ${showMicrostateDots ? 'on' : ''}`}>
                      {showMicrostateDots ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={exploreLabelsEnabled}
                    className={`settings-toggle-row ${exploreLabelsEnabled ? 'active' : ''}`}
                    onClick={onToggleExploreLabels}
                  >
                    <div className="settings-toggle-copy">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                        <Tag size={14} /> Country Labels
                      </span>
                      <span className="settings-toggle-desc">
                        Show country names on globe in Explore
                      </span>
                    </div>
                    <span className={`toggle-pill ${exploreLabelsEnabled ? 'on' : ''}`}>
                      {exploreLabelsEnabled ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={showCapitalPins}
                    className={`settings-toggle-row ${showCapitalPins ? 'active' : ''}`}
                    onClick={onToggleShowCapitalPins}
                  >
                    <div className="settings-toggle-copy">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                        <MapPin size={14} /> Capital City Pins
                      </span>
                      <span className="settings-toggle-desc">
                        Plot capital coordinates on globe
                      </span>
                    </div>
                    <span className={`toggle-pill ${showCapitalPins ? 'on' : ''}`}>
                      {showCapitalPins ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={transparentGlobe}
                    className={`settings-toggle-row settings-toggle-row-wide ${transparentGlobe ? 'active' : ''}`}
                    onClick={onToggleTransparentGlobe}
                  >
                    <div className="settings-toggle-copy">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                        <Globe size={14} /> Transparent Globe
                      </span>
                      <span className="settings-toggle-desc">
                        Hide solid ocean sphere to see borders &amp; coastlines on the far side of the world
                      </span>
                    </div>
                    <span className={`toggle-pill ${transparentGlobe ? 'on' : ''}`}>
                      {transparentGlobe ? 'ON' : 'OFF'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Audio, Accessibility & Study */}
              <div className="lists-section">
                <div className="lists-section-label">Audio, Accessibility &amp; Study</div>
                <div className="settings-toggle-stack">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={soundEnabled}
                    className={`settings-toggle-row ${soundEnabled ? 'active' : ''}`}
                    onClick={onToggleSound}
                  >
                    <div className="settings-toggle-copy">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 600 }}>
                        {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />} Sound Effects
                      </span>
                      <span className="settings-toggle-desc">
                        Subtle chime feedback for correct answers, streaks, and completed sessions
                      </span>
                    </div>
                    <span className={`toggle-pill ${soundEnabled ? 'on' : ''}`}>
                      {soundEnabled ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={colorblindMode}
                    className={`settings-toggle-row ${colorblindMode ? 'active' : ''}`}
                    onClick={onToggleColorblindMode}
                  >
                    <div className="settings-toggle-copy">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 600 }}>
                        <Eye size={14} /> Colorblind-Safe Palette
                      </span>
                      <span className="settings-toggle-desc">
                        High-contrast blue / sky / yellow / magenta colors on globe and badges
                      </span>
                    </div>
                    <span className={`toggle-pill ${colorblindMode ? 'on' : ''}`}>
                      {colorblindMode ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={syncQuizToSrs}
                    className={`settings-toggle-row ${syncQuizToSrs ? 'active' : ''}`}
                    onClick={onToggleSyncQuizToSrs}
                  >
                    <div className="settings-toggle-copy">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 600 }}>
                        <GraduationCap size={14} /> Sync Quiz Results to Learn FSRS
                      </span>
                      <span className="settings-toggle-desc">
                        Due or new cards answered in Pinpoint, Identify, Capitals, and Flags update their matching direction card (non-due cards won&apos;t inflate)
                      </span>
                    </div>
                    <span className={`toggle-pill ${syncQuizToSrs ? 'on' : ''}`}>
                      {syncQuizToSrs ? 'ON' : 'OFF'}
                    </span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Export / Import Backup Tab */
            <div className="lists-section">
              <div className="lists-section-label">Export &amp; Restore Progress</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary" onClick={handleDownload}>
                  <Download size={14} />
                  <span>Download Backup (.json)</span>
                </button>
                <button type="button" className="btn" onClick={() => void handleCopyJson()}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={14} />
                  <span>Import File (.json)</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  aria-label="Import backup JSON file"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === 'string') {
                        runImport(reader.result);
                      }
                    };
                    reader.readAsText(file);
                    e.target.value = '';
                  }}
                />
              </div>

              <div className="paste-box-panel" style={{ marginTop: 8 }}>
                <textarea
                  className="paste-textarea"
                  rows={5}
                  value={pasteJson}
                  onChange={(e) => setPasteJson(e.target.value)}
                  aria-label="Paste backup JSON"
                  placeholder="Or paste a previously exported Globe backup JSON here to restore…"
                />
                <div className="paste-box-footer">
                  <span
                    role="status"
                    aria-live="polite"
                    style={{
                      fontSize: 12,
                      color:
                        status?.tone === 'err'
                          ? 'var(--text-danger)'
                          : status?.tone === 'ok'
                            ? 'var(--text-success)'
                            : 'var(--text-secondary)',
                    }}
                  >
                    {status?.text ?? 'Includes all 3 SRS tracks, custom lists, daily streak, records & settings.'}
                  </span>
                  <button
                    type="button"
                    className="btn btn-emerald"
                    style={{ fontSize: 12, padding: '5px 12px' }}
                    disabled={!pasteJson.trim()}
                    onClick={() => runImport(pasteJson)}
                  >
                    Restore JSON
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

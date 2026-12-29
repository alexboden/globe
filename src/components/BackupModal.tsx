import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Eye,
  GraduationCap,
  MapPin,
  Settings2,
  Upload,
  X,
} from 'lucide-react';
import {
  applyBackupPayload,
  exportBackupJson,
  parseAndValidateBackupJson,
  type GlobeBackupPayload,
} from '../game/backup';

interface BackupModalProps {
  colorblindMode: boolean;
  onToggleColorblindMode: () => void;
  syncQuizToSrs: boolean;
  onToggleSyncQuizToSrs: () => void;
  showCapitalPins: boolean;
  onToggleShowCapitalPins: () => void;
  onImportSuccess: (payload: GlobeBackupPayload) => void;
  onClose: () => void;
}

export function BackupModal({
  colorblindMode,
  onToggleColorblindMode,
  syncQuizToSrs,
  onToggleSyncQuizToSrs,
  showCapitalPins,
  onToggleShowCapitalPins,
  onImportSuccess,
  onClose,
}: BackupModalProps) {
  const [pasteJson, setPasteJson] = useState('');
  const [status, setStatus] = useState<{ tone: 'ok' | 'err'; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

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

  const handleCopyJson = () => {
    const json = exportBackupJson();
    void navigator.clipboard?.writeText(json);
    setCopied(true);
    setStatus({ tone: 'ok', text: 'Backup JSON copied to clipboard.' });
    setTimeout(() => setCopied(false), 1800);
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
      aria-label="Settings and Data Backup"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lists-modal records-modal glass-panel">
        <div className="lists-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="brand-mark" style={{ width: 32, height: 32 }}>
              <Settings2 size={16} />
            </div>
            <div>
              <h2 className="lists-modal-title">Settings &amp; Backup</h2>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                Accessibility, SRS sync, and local data export/import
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

        <div className="lists-modal-body">
          {/* Preferences & Accessibility Toggles */}
          <div className="lists-section">
            <div className="lists-section-label">Display &amp; Learning Preferences</div>
            <div className="settings-toggle-stack">
              <button
                type="button"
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

              <button
                type="button"
                className={`settings-toggle-row ${showCapitalPins ? 'active' : ''}`}
                onClick={onToggleShowCapitalPins}
              >
                <div className="settings-toggle-copy">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 600 }}>
                    <MapPin size={14} /> Capital City Pins on Globe
                  </span>
                  <span className="settings-toggle-desc">
                    Plot true geographic coordinates of capital cities during Explore, Tour, and Capitals
                  </span>
                </div>
                <span className={`toggle-pill ${showCapitalPins ? 'on' : ''}`}>
                  {showCapitalPins ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>
          </div>

          {/* Export / Import Backup */}
          <div className="lists-section">
            <div className="lists-section-label">Export &amp; Restore Progress</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={handleDownload}>
                <Download size={14} />
                <span>Download Backup (.json)</span>
              </button>
              <button type="button" className="btn" onClick={handleCopyJson}>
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
                rows={3}
                value={pasteJson}
                onChange={(e) => setPasteJson(e.target.value)}
                placeholder="Or paste a previously exported Globe backup JSON here to restore..."
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    fontSize: 12,
                    color:
                      status?.tone === 'err'
                        ? '#fca5a5'
                        : status?.tone === 'ok'
                          ? '#6ee7b7'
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
        </div>
      </div>
    </div>
  );
}

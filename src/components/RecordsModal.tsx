import { useEffect, useMemo, useState } from 'react';
import { Award, Clock, Flame, RotateCcw, Sparkles, Trash2, Trophy, X } from 'lucide-react';
import {
  formatBlitzDurationLabel,
  formatModeLabel,
  type BlitzRecord,
  type PersonalRecordsStore,
  type QuizMode,
  type QuizRecord,
} from '../game/records';
import { formatTime } from '../game/types';

interface RecordsModalProps {
  records: PersonalRecordsStore;
  onClose: () => void;
  onClearRecords: () => void;
}

type RecordsTab = 'all' | QuizMode | 'blitz';

function formatRelativeDate(ts: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  const days = Math.floor(diffSec / 86400);
  if (days < 14) return `${days}d ago`;
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function RecordsModal({ records, onClose, onClearRecords }: RecordsModalProps) {
  const [tab, setTab] = useState<RecordsTab>('all');
  const [confirmClear, setConfirmClear] = useState(false);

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

  const quizList = useMemo<QuizRecord[]>(() => {
    const all = Object.values(records.quiz);
    const filtered = tab === 'all' ? all : tab === 'blitz' ? [] : all.filter((r) => r.mode === tab);
    return filtered.sort((a, b) => b.updatedAt - a.updatedAt);
  }, [records.quiz, tab]);

  const blitzList = useMemo<BlitzRecord[]>(() => {
    if (tab !== 'all' && tab !== 'blitz') return [];
    return Object.values(records.blitz).sort((a, b) => b.updatedAt - a.updatedAt);
  }, [records.blitz, tab]);

  const totalSaved = Object.keys(records.quiz).length + Object.keys(records.blitz).length;

  return (
    <div
      className="modal-backdrop hud-interactive"
      role="dialog"
      aria-modal="true"
      aria-label="Personal Records"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lists-modal records-modal glass-panel">
        <div className="lists-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="brand-mark" style={{ width: 32, height: 32 }}>
              <Trophy size={16} />
            </div>
            <div>
              <h2 className="lists-modal-title">Personal Records</h2>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                Saved locally in your browser
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-ghost"
            style={{ padding: 6 }}
            onClick={onClose}
            aria-label="Close personal records"
          >
            <X size={18} />
          </button>
        </div>

        <div className="lists-modal-body">
          {/* Lifetime Overview */}
          <div className="records-lifetime-grid">
            <div className="metric-box">
              <span className="metric-value">{records.lifetime.totalRoundsCompleted}</span>
              <span className="metric-label">Rounds</span>
            </div>
            <div className="metric-box">
              <span className="metric-value" style={{ color: 'var(--accent-emerald)' }}>
                {records.lifetime.totalCountriesSolved.toLocaleString()}
              </span>
              <span className="metric-label">Solved</span>
            </div>
            <div className="metric-box">
              <span className="metric-value" style={{ color: 'var(--accent-gold)' }}>
                {records.lifetime.bestAllTimeStreak}
              </span>
              <span className="metric-label">Best Streak</span>
            </div>
            <div className="metric-box">
              <span className="metric-value" style={{ color: 'var(--accent-sky)' }}>
                {records.lifetime.perfectRounds}
              </span>
              <span className="metric-label">Perfect Runs</span>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="records-filter-row">
            <div className="segmented-control" role="tablist" aria-label="Filter records by mode">
              {(
                [
                  ['all', 'All'],
                  ['pinpoint', 'Pinpoint'],
                  ['identify', 'Identify'],
                  ['capitals', 'Capitals'],
                  ['flags', 'Flags'],
                  ['blitz', 'Name All'],
                ] as [RecordsTab, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  className={`seg-btn ${tab === id ? 'active' : ''}`}
                  onClick={() => setTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {quizList.length === 0 && blitzList.length === 0 ? (
            <div className="lists-empty">
              {totalSaved === 0
                ? 'Complete any quiz round or Name All session to start recording your personal bests!'
                : 'No personal records in this mode yet.'}
            </div>
          ) : (
            <div className="records-list">
              {quizList.map((rec) => (
                <div key={rec.key} className="record-row-card">
                  <div className="record-row-top">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="record-mode-pill">
                        {formatModeLabel(rec.mode, rec.capitalsSubMode, rec.flagsSubMode)}
                      </span>
                      <strong style={{ fontSize: 14 }}>{rec.selectionLabel}</strong>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        · {rec.roundLength === 'all' ? `All (${rec.totalCount})` : `${rec.roundLength} Qs`}
                      </span>
                    </div>
                    <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      {rec.gamesPlayed} {rec.gamesPlayed === 1 ? 'run' : 'runs'} · {formatRelativeDate(rec.updatedAt)}
                    </span>
                  </div>

                  <div className="record-row-stats">
                    <span className="stat-pill emerald">
                      <Award size={11} /> {rec.bestAccuracy}% ({rec.bestCorrect}/{rec.totalCount})
                    </span>
                    <span className="stat-pill gold-pill">
                      <Sparkles size={11} /> {rec.bestScore} pts
                    </span>
                    {rec.bestFirstTryCount > 0 && (
                      <span className="stat-pill">1st-try: {rec.bestFirstTryCount}/{rec.totalCount}</span>
                    )}
                    {rec.bestStreak > 0 && (
                      <span className="stat-pill streak">
                        <Flame size={11} /> {rec.bestStreak}
                      </span>
                    )}
                    {rec.fastestPerfectSeconds !== undefined && (
                      <span className="stat-pill">
                        <Clock size={11} /> 100% in {formatTime(rec.fastestPerfectSeconds)}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {blitzList.map((rec) => (
                <div key={rec.key} className="record-row-card">
                  <div className="record-row-top">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="record-mode-pill blitz">Name All</span>
                      <strong style={{ fontSize: 14 }}>{rec.selectionLabel}</strong>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        · {formatBlitzDurationLabel(rec.duration)}
                      </span>
                    </div>
                    <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      {rec.gamesPlayed} {rec.gamesPlayed === 1 ? 'run' : 'runs'} · {formatRelativeDate(rec.updatedAt)}
                    </span>
                  </div>

                  <div className="record-row-stats">
                    <span className="stat-pill emerald">
                      <Trophy size={11} /> {rec.bestFound}/{rec.totalCount} ({rec.bestPct}%)
                    </span>
                    {rec.fastestFullSeconds !== undefined && (
                      <span className="stat-pill gold-pill">
                        <Clock size={11} /> 100% in {formatTime(rec.fastestFullSeconds)}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {totalSaved > 0 && (
            <div className="editor-footer">
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Stored locally in browser cache (`localStorage`)
              </span>
              {!confirmClear ? (
                <button
                  type="button"
                  className="btn btn-danger-soft"
                  style={{ fontSize: 12, padding: '6px 10px' }}
                  onClick={() => setConfirmClear(true)}
                >
                  <Trash2 size={13} />
                  <span>Reset Records</span>
                </button>
              ) : (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="btn"
                    style={{ fontSize: 12, padding: '6px 10px' }}
                    onClick={() => setConfirmClear(false)}
                  >
                    <RotateCcw size={13} />
                    <span>Cancel</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-soft"
                    style={{ fontSize: 12, padding: '6px 10px' }}
                    onClick={() => {
                      onClearRecords();
                      setConfirmClear(false);
                    }}
                  >
                    <Trash2 size={13} />
                    <span>Confirm Reset</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

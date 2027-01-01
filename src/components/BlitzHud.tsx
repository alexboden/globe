import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  CheckCircle2,
  Clock,
  Flag,
  ListChecks,
  Navigation,
  RotateCcw,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { CONTINENTS, type CountryMeta } from '../data/countries';
import type { BlitzRecord } from '../game/records';
import { formatTime, type BlitzDuration, type FeedbackMessage } from '../game/types';
import { isCoarsePointer } from '../utils/browser';
import { useTypeToFocus } from '../utils/useTypeToFocus';
import { CountryFlag } from './CountryFlag';

export type BlitzAutoMatchResult = 'matched' | 'defer' | 'none';

interface BlitzHudProps {
  pool: CountryMeta[];
  foundIds: Set<string>;
  duration: BlitzDuration;
  onDurationChange: (dur: BlitzDuration) => void;
  elapsedSeconds: number;
  finished: boolean;
  autoPan: boolean;
  onToggleAutoPan: () => void;
  personalBest?: BlitzRecord | null;
  recordBadges?: string[];
  feedback: FeedbackMessage | null;
  onInputChange: (value: string) => BlitzAutoMatchResult;
  onSubmitInput: (value: string) => boolean;
  onGiveUp: () => void;
  onReset: () => void;
  onFlyToCountry: (countryId: string) => void;
  onSaveAsList: (suggestedName: string, countryIds: string[]) => void;
}

const DURATION_OPTIONS: { label: string; value: BlitzDuration }[] = [
  { label: 'No Limit', value: 0 },
  { label: '3m', value: 180 },
  { label: '5m', value: 300 },
  { label: '10m', value: 600 },
];

export function BlitzHud({
  pool,
  foundIds,
  duration,
  onDurationChange,
  elapsedSeconds,
  finished,
  autoPan,
  onToggleAutoPan,
  personalBest,
  recordBadges,
  feedback,
  onInputChange,
  onSubmitInput,
  onGiveUp,
  onReset,
  onFlyToCountry,
  onSaveAsList,
}: BlitzHudProps) {
  const [inputValue, setInputValue] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [shake, setShake] = useState(false);
  const [confirmGiveUp, setConfirmGiveUp] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const deferMatchTimerRef = useRef<number | null>(null);

  const clearDeferTimer = () => {
    if (deferMatchTimerRef.current !== null) {
      window.clearTimeout(deferMatchTimerRef.current);
      deferMatchTimerRef.current = null;
    }
  };

  useEffect(() => () => clearDeferTimer(), []);

  const handleTypingValue = (next: string) => {
    clearDeferTimer();
    const res = onInputChange(next);
    if (res === 'matched') {
      setInputValue('');
      return;
    }
    setInputValue(next);
    if (res === 'defer') {
      // Exact match is also a prefix of another unfound country (e.g. "Niger" -> "Nigeria");
      // give the user 480ms to keep typing before claiming the shorter name!
      deferMatchTimerRef.current = window.setTimeout(() => {
        deferMatchTimerRef.current = null;
        if (onSubmitInput(next)) {
          setInputValue('');
        }
      }, 480);
    }
  };

  useEffect(() => {
    if (!finished) {
      setConfirmGiveUp(false);
      if (!isCoarsePointer()) {
        inputRef.current?.focus();
      }
    } else {
      setConfirmGiveUp(false);
      clearDeferTimer();
    }
  }, [finished, duration]);

  useTypeToFocus({
    enabled: !finished,
    inputRef,
    onChar: (ch) => {
      handleTypingValue(inputValue + ch);
    },
    onBackspace: () => {
      clearDeferTimer();
      setInputValue((prev) => prev.slice(0, -1));
    },
  });

  // Open drawer automatically when finishing so user can inspect missed countries on the globe
  useEffect(() => {
    if (finished) setDrawerOpen(true);
  }, [finished]);

  const remainingSeconds = duration > 0 ? Math.max(0, duration - elapsedSeconds) : elapsedSeconds;
  const isUrgent = duration > 0 && remainingSeconds <= 30 && !finished;
  const pct = pool.length > 0 ? Math.round((foundIds.size / pool.length) * 100) : 0;

  // Split localeCompare sort from foundIds grouping so typing a match doesn't re-sort 197 countries
  const sortedByContinent = useMemo(() => {
    return CONTINENTS.map((cont) => ({
      continent: cont,
      items: pool
        .filter((c) => c.continent === cont)
        .sort((a, b) => a.name.localeCompare(b.name)),
    })).filter((g) => g.items.length > 0);
  }, [pool]);

  const grouped = useMemo(() => {
    return sortedByContinent.map((g) => {
      const found = g.items.filter((c) => foundIds.has(c.id));
      const missed = g.items.filter((c) => !foundIds.has(c.id));
      return { continent: g.continent, items: g.items, found, missed };
    });
  }, [sortedByContinent, foundIds]);

  return (
    <>
      {/* Top-center Blitz Status Bar */}
      <div className="prompt-stack">
        <div className="prompt-card glass-panel hud-interactive">
          <div className="prompt-meta-row">
            <span className="prompt-kicker">
              <ListChecks size={13} /> {duration === 0 ? 'Name All Countries' : 'Timed World Blitz'}
            </span>

            <div className="stat-pills">
              <div className="segmented-control" role="group" aria-label="Timer preset">
                {DURATION_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`seg-btn ${duration === opt.value ? 'active' : ''}`}
                    onClick={() => {
                      setInputValue('');
                      onDurationChange(opt.value);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <span className={`stat-pill ${isUrgent ? 'urgent' : ''}`}>
                <Clock size={12} /> {formatTime(remainingSeconds)}
              </span>

              <span className="stat-pill emerald">
                {foundIds.size} / {pool.length} ({pct}%)
              </span>

              {personalBest && (
                <span
                  className="stat-pill pb-pill"
                  title={`Personal Best: ${personalBest.bestFound}/${personalBest.totalCount} (${personalBest.bestPct}%)${
                    personalBest.fastestFullSeconds !== undefined
                      ? ` · Fastest 100%: ${formatTime(personalBest.fastestFullSeconds)}`
                      : ''
                  }`}
                >
                  <Trophy size={11} /> PB {personalBest.bestFound}/{personalBest.totalCount}
                </span>
              )}
            </div>
          </div>

          {finished && recordBadges && recordBadges.length > 0 && (
            <div className="record-banner">
              <Trophy size={14} />
              <span>New Personal Record: {recordBadges.join(' · ')}</span>
            </div>
          )}

          <div className="prompt-main-row" style={{ gap: 10 }}>
            <div className="blitz-prompt-hint">
              {finished
                ? `Finished! You named ${foundIds.size} of ${pool.length} countries. Click any country in the list to fly to it.`
                : 'Type any country below — exact matches highlight instantly on the 3D globe!'}
            </div>

            <div className="prompt-actions">
              <button
                type="button"
                className="btn"
                aria-pressed={autoPan}
                onClick={onToggleAutoPan}
                title="Automatically rotate globe to each country you name"
                style={{
                  borderColor: autoPan ? 'var(--accent-gold-border)' : undefined,
                  color: autoPan ? 'var(--text-gold-soft)' : undefined,
                }}
              >
                <Navigation size={14} />
                <span>Auto-pan</span>
              </button>

              <button
                type="button"
                className="btn"
                aria-expanded={drawerOpen}
                onClick={() => setDrawerOpen((o) => !o)}
              >
                <ListChecks size={14} />
                <span>Progress</span>
              </button>

              {!finished ? (
                confirmGiveUp ? (
                  <>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => setConfirmGiveUp(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-soft"
                      onClick={() => {
                        setConfirmGiveUp(false);
                        onGiveUp();
                      }}
                    >
                      <Flag size={14} />
                      <span>Confirm Give Up</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-danger-soft"
                    onClick={() => {
                      if (foundIds.size > 0) {
                        setConfirmGiveUp(true);
                      } else {
                        onGiveUp();
                      }
                    }}
                    disabled={foundIds.size === 0 && elapsedSeconds === 0}
                  >
                    <Flag size={14} />
                    <span>Give Up</span>
                  </button>
                )
              ) : (
                <>
                  {pool.length - foundIds.size > 0 && (
                    <button
                      type="button"
                      className="btn"
                      onClick={() =>
                        onSaveAsList(
                          'Missed in Name All',
                          pool.filter((c) => !foundIds.has(c.id)).map((c) => c.id),
                        )
                      }
                      title="Save missed countries as a reusable Practice List"
                    >
                      <BookmarkPlus size={14} />
                      <span>Practice Missed</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setInputValue('');
                      onReset();
                    }}
                  >
                    <RotateCcw size={14} />
                    <span>Restart</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="thin-progress-track">
            <div className="thin-progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {feedback && (
          <div
            key={feedback.id}
            className={`feedback-toast glass-panel ${feedback.tone}`}
            role="status"
            aria-live="polite"
          >
            {feedback.tone === 'correct' && <CheckCircle2 size={16} />}
            {feedback.tone === 'wrong' && <XCircle size={16} />}
            <span>{feedback.title}</span>
            {feedback.subtitle && <span className="feedback-sub">— {feedback.subtitle}</span>}
          </div>
        )}
      </div>

      {/* Collapsible Continent Progress Drawer */}
      {drawerOpen && (
        <aside
          className={`blitz-drawer glass-panel hud-interactive${finished ? ' is-finished' : ''}`}
          aria-label="Continent progress"
        >
          <div className="drawer-header">
            <span className="drawer-title">
              Countries ({foundIds.size}/{pool.length})
            </span>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: 4 }}
              onClick={() => setDrawerOpen(false)}
              aria-label="Close progress drawer"
            >
              <X size={15} />
            </button>
          </div>
          <div className="drawer-body">
            {grouped.map((g) => {
              const gPct = g.items.length > 0 ? (g.found.length / g.items.length) * 100 : 0;
              return (
                <div key={g.continent} className="continent-group">
                  <div className="continent-row">
                    <span>{g.continent}</span>
                    <span className="continent-count">
                      {g.found.length}/{g.items.length}
                    </span>
                  </div>
                  <div className="thin-progress-track">
                    <div className="thin-progress-fill" style={{ width: `${gPct}%` }} />
                  </div>
                  {(g.found.length > 0 || (finished && g.missed.length > 0)) && (
                    <div className="country-chip-grid">
                      {g.found.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          className="country-chip"
                          onClick={() => onFlyToCountry(c.id)}
                          title={`${c.name} — Capital: ${c.capital}`}
                        >
                          <CountryFlag iso2={c.iso2} size="xs" /> {c.name}
                        </button>
                      ))}
                      {finished &&
                        g.missed.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            className="country-chip missed"
                            onClick={() => onFlyToCountry(c.id)}
                            title={`Missed: ${c.name} — Capital: ${c.capital}`}
                          >
                            <CountryFlag iso2={c.iso2} size="xs" /> {c.name}
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {(foundIds.size > 0 || (finished && pool.length - foundIds.size > 0)) && (
            <div className="drawer-footer">
              {pool.length - foundIds.size > 0 && (
                <button
                  type="button"
                  className="btn btn-danger-soft"
                  style={{ flex: 1, fontSize: 11.5, padding: '6px 8px' }}
                  onClick={() =>
                    onSaveAsList(
                      `Unfound (${pool.length - foundIds.size})`,
                      pool.filter((c) => !foundIds.has(c.id)).map((c) => c.id),
                    )
                  }
                >
                  <BookmarkPlus size={12} />
                  <span>{finished ? 'Save Missed' : 'Save Remaining'} ({pool.length - foundIds.size})</span>
                </button>
              )}
              {foundIds.size > 0 && (
                <button
                  type="button"
                  className="btn"
                  style={{ flex: 1, fontSize: 11.5, padding: '6px 8px' }}
                  onClick={() =>
                    onSaveAsList(`Found (${foundIds.size})`, [...foundIds])
                  }
                >
                  <BookmarkPlus size={12} />
                  <span>Save Found ({foundIds.size})</span>
                </button>
              )}
            </div>
          )}
        </aside>
      )}

      {/* Bottom Floating Instant-Match Input Bar */}
      {!finished && (
        <div className="bottom-dock hud-interactive">
          <form
            className={`input-dock-card glass-panel ${shake ? 'shake' : ''}`}
            onSubmit={(e) => {
              e.preventDefault();
              clearDeferTimer();
              if (!inputValue.trim()) return;
              const matched = onSubmitInput(inputValue);
              if (matched) {
                setInputValue('');
              } else {
                setShake(true);
                setTimeout(() => setShake(false), 320);
                if (!isCoarsePointer()) {
                  inputRef.current?.select();
                }
              }
            }}
          >
            <input
              ref={inputRef}
              type="text"
              className="geo-input"
              value={inputValue}
              onChange={(e) => {
                handleTypingValue(e.target.value);
              }}
              aria-label="Type a country name"
              placeholder="Type a country name (auto-matches as you type)…"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              enterKeyHint="go"
              spellCheck={false}
            />
            {inputValue.length > 0 && (
              <button
                type="button"
                className="btn btn-ghost input-clear-btn"
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => {
                  clearDeferTimer();
                  setInputValue('');
                }}
                aria-label="Clear input"
              >
                <X size={14} />
              </button>
            )}
            <button
              type="submit"
              className="btn btn-emerald"
              onPointerDown={(e) => e.preventDefault()}
            >
              Enter
            </button>
          </form>
        </div>
      )}
    </>
  );
}

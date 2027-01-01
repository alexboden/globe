import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  Crosshair,
  Eye,
  Flag,
  Flame,
  Lightbulb,
  Link2,
  LocateFixed,
  MapPin,
  SkipForward,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { COUNTRIES, COUNTRY_BY_ID, normalizeGeoText } from '../data/countries';
import {
  buildDailyShareText,
  buildShareableDailyUrl,
  formatDailyKindLabel,
  getTodayDateKey,
  type DailyCompletionRecord,
  type DailyQuestion,
  type DailyResultEntry,
} from '../game/daily';
import { formatTime, type FeedbackMessage } from '../game/types';
import { copyTextToClipboard, isCoarsePointer } from '../utils/browser';
import {
  hasBlockingOverlay,
  isInteractiveControlTarget,
  rankSuggestionMatch,
} from '../utils/keyboard';
import { useTypeToFocus } from '../utils/useTypeToFocus';
import { CountryFlag } from './CountryFlag';

interface DailyHudProps {
  dateKey: string;
  dailyStreak: number;
  questions: DailyQuestion[];
  currentIndex: number;
  entries: DailyResultEntry[];
  score: number;
  attemptsUsed: number;
  maxAttempts: number;
  hintLevel: number;
  awaitingNext: boolean;
  wasCorrect: boolean | null;
  completedRecord: DailyCompletionRecord | null;
  feedback: FeedbackMessage | null;
  onSubmitText: (value: string) => boolean;
  onRequestHint: () => void;
  onRevealOrSkip: () => void;
  onNextQuestion: () => void;
  onRecenter: () => void;
  onFlyToCountry: (countryId: string) => void;
  onPlayToday?: () => void;
  typingAutocomplete?: boolean;
  onTypingAutocompleteChange?: (enabled: boolean) => void;
  onNotify: (msg: string) => void;
}

export function DailyHud({
  dateKey,
  dailyStreak,
  questions,
  currentIndex,
  entries,
  score,
  attemptsUsed,
  maxAttempts,
  hintLevel,
  awaitingNext,
  wasCorrect,
  completedRecord,
  feedback,
  onSubmitText,
  onRequestHint,
  onRevealOrSkip,
  onNextQuestion,
  onRecenter,
  onFlyToCountry,
  onPlayToday,
  typingAutocomplete,
  onTypingAutocompleteChange,
  onNotify,
}: DailyHudProps) {
  const [inputValue, setInputValue] = useState('');
  const [shake, setShake] = useState(false);
  const [copiedResults, setCopiedResults] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [localShowSuggestions, setLocalShowSuggestions] = useState(() => isCoarsePointer());
  const [selectedSugIdx, setSelectedSugIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const showSuggestions = typingAutocomplete ?? localShowSuggestions;
  const toggleSuggestions = () => {
    const next = !showSuggestions;
    if (onTypingAutocompleteChange) {
      onTypingAutocompleteChange(next);
    } else {
      setLocalShowSuggestions(next);
    }
  };
  const copiedResultsTimerRef = useRef<number | null>(null);
  const copiedLinkTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copiedResultsTimerRef.current !== null) {
        window.clearTimeout(copiedResultsTimerRef.current);
      }
      if (copiedLinkTimerRef.current !== null) {
        window.clearTimeout(copiedLinkTimerRef.current);
      }
    };
  }, []);

  const dailyShareUrl = buildShareableDailyUrl();

  const handleCopyLink = () => {
    void copyTextToClipboard(dailyShareUrl).then((ok) => {
      if (ok) {
        setCopiedLink(true);
        onNotify('Copied daily challenge link to clipboard');
        if (copiedLinkTimerRef.current !== null) {
          window.clearTimeout(copiedLinkTimerRef.current);
        }
        copiedLinkTimerRef.current = window.setTimeout(() => {
          copiedLinkTimerRef.current = null;
          setCopiedLink(false);
        }, 2000);
      } else {
        onNotify('Clipboard unavailable — copy failed');
      }
    });
  };

  const handleCopyResults = (record: DailyCompletionRecord) => {
    const shareText = buildDailyShareText(record, dailyShareUrl);
    void copyTextToClipboard(shareText).then((ok) => {
      if (ok) {
        setCopiedResults(true);
        onNotify('Copied daily results & link to clipboard');
        if (copiedResultsTimerRef.current !== null) {
          window.clearTimeout(copiedResultsTimerRef.current);
        }
        copiedResultsTimerRef.current = window.setTimeout(() => {
          copiedResultsTimerRef.current = null;
          setCopiedResults(false);
        }, 2000);
      } else {
        onNotify('Clipboard unavailable — copy failed');
      }
    });
  };

  const currentQuestion = questions[currentIndex] ?? null;
  const isTyping =
    currentQuestion !== null &&
    (currentQuestion.kind === 'identify' || currentQuestion.kind === 'flags');

  useEffect(() => {
    setInputValue('');
    setSelectedSugIdx(0);
    if (!completedRecord && isTyping && !awaitingNext && !isCoarsePointer()) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 35);
      return () => window.clearTimeout(id);
    }
  }, [currentIndex, completedRecord, isTyping, awaitingNext]);

  useTypeToFocus({
    enabled: !completedRecord && isTyping && !awaitingNext,
    inputRef,
    ignoreKeys: ['?'],
    onChar: (ch) => {
      setInputValue((prev) => prev + ch);
      setSelectedSugIdx(0);
    },
    onBackspace: () => {
      setInputValue((prev) => prev.slice(0, -1));
      setSelectedSugIdx(0);
    },
  });

  // Unified keyboard shortcuts: ? Hint, Shift+Enter Reveal, ⌥C Recenter, Enter/Space Next
  useEffect(() => {
    if (completedRecord) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing || hasBlockingOverlay()) return;

      if (awaitingNext) {
        if (!e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) {
          if ((e.key === 'Enter' || e.key === ' ') && !isInteractiveControlTarget(e.target)) {
            e.preventDefault();
            onNextQuestion();
          }
        }
        return;
      }

      if (!e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === '?') {
          e.preventDefault();
          if (hintLevel < 2) onRequestHint();
          return;
        }
        if (e.key === 'Enter' && e.shiftKey) {
          e.preventDefault();
          onRevealOrSkip();
          return;
        }
      }

      if (e.altKey && !e.metaKey && !e.ctrlKey) {
        if (e.code === 'KeyC') {
          e.preventDefault();
          onRecenter();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    completedRecord,
    awaitingNext,
    hintLevel,
    onNextQuestion,
    onRequestHint,
    onRevealOrSkip,
    onRecenter,
  ]);

  const suggestions = useMemo(() => {
    if (!showSuggestions || !isTyping || awaitingNext || !currentQuestion) return [];
    const norm = normalizeGeoText(inputValue);
    if (norm.length < 2) return [];
    const buckets: [{ label: string; sub: string }[], { label: string; sub: string }[], { label: string; sub: string }[]] = [
      [],
      [],
      [],
    ];
    const seen = new Set<string>();
    for (const c of COUNTRIES) {
      const label = c.name;
      const key = normalizeGeoText(label);
      if (seen.has(key)) continue;
      const rank = rankSuggestionMatch(norm, label, c.aliases);
      if (rank !== null) {
        seen.add(key);
        buckets[rank].push({ label, sub: c.continent });
      }
    }
    return [...buckets[0], ...buckets[1], ...buckets[2]].slice(0, 6);
  }, [showSuggestions, isTyping, awaitingNext, currentQuestion, inputValue]);

  const handleSubmit = (val?: string) => {
    if (awaitingNext) {
      onNextQuestion();
      return;
    }
    const raw = (val ?? inputValue).trim();
    if (!raw) return;
    const ok = onSubmitText(raw);
    if (ok) {
      setInputValue('');
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 340);
      if (!isCoarsePointer()) {
        inputRef.current?.select();
      }
    }
  };

  // ==================== COMPLETED DAILY SUMMARY ====================
  if (completedRecord) {
    const pct =
      completedRecord.totalCount > 0
        ? Math.round((completedRecord.correctCount / completedRecord.totalCount) * 100)
        : 0;
    const isOtherDate = completedRecord.dateKey !== getTodayDateKey();

    return (
      <aside className="summary-panel glass-panel hud-interactive" aria-label="Daily challenge summary">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="brand-mark" style={{ width: 34, height: 34 }}>
            <CalendarDays size={18} />
          </div>
          <div>
            <h2 className="summary-title">Daily Challenge Complete</h2>
            <div
              style={{
                fontSize: 12.5,
                color: 'var(--text-secondary)',
                marginTop: 2,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                flexWrap: 'wrap',
              }}
            >
              <span title="Resets daily at midnight Eastern Time">
                {completedRecord.dateKey} ET · {formatTime(completedRecord.elapsedSeconds)}
              </span>
              {dailyStreak > 0 && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  · <Flame size={12} color="var(--accent-gold)" /> {dailyStreak}-day daily streak
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="summary-metrics">
          <div className="metric-box">
            <span className="metric-value" style={{ color: 'var(--accent-emerald)' }}>
              {pct}%
            </span>
            <span className="metric-label">Accuracy</span>
          </div>
          <div className="metric-box">
            <span className="metric-value">
              {completedRecord.correctCount}/{completedRecord.totalCount}
            </span>
            <span className="metric-label">Solved</span>
          </div>
          <div className="metric-box">
            <span className="metric-value" style={{ color: 'var(--accent-gold)' }}>
              {completedRecord.score}
            </span>
            <span className="metric-label">Score</span>
          </div>
        </div>

        {/* Visual emoji result strip & share actions */}
        <div className="daily-share-preview">
          <div className="daily-squares-row">
            {completedRecord.entries.map((entry, idx) => {
              const cls = !entry.correct
                ? 'sq-miss'
                : entry.attempts <= 1 && !entry.usedHint
                  ? 'sq-perfect'
                  : entry.attempts <= 2
                    ? 'sq-good'
                    : 'sq-hard';
              return (
                <span
                  key={idx}
                  className={`daily-sq ${cls}`}
                  title={`#${idx + 1} ${formatDailyKindLabel(entry.kind)}`}
                />
              );
            })}
          </div>
          <div className="daily-share-actions">
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => handleCopyResults(completedRecord)}
            >
              {copiedResults ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedResults ? 'Copied Results!' : 'Copy Results'}</span>
            </button>
            <button
              type="button"
              className="btn"
              onClick={handleCopyLink}
              title="Copy direct link to this daily challenge"
            >
              {copiedLink ? <Check size={14} /> : <Link2 size={14} />}
              <span>{copiedLink ? 'Link Copied!' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        <div className="summary-missed-list">
          {completedRecord.entries.map((entry, idx) => {
            const c = COUNTRY_BY_ID[entry.countryId];
            if (!c) return null;
            const severity = !entry.correct
              ? 'missed'
              : entry.attempts <= 1 && !entry.usedHint
                ? 'perfect'
                : entry.attempts <= 2
                  ? 'second'
                  : 'third';
            return (
              <button
                key={`${entry.countryId}-${idx}`}
                type="button"
                className={`missed-row severity-${severity}`}
                onClick={() => onFlyToCountry(c.id)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                  <CountryFlag iso2={c.iso2} size="xs" />
                  <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {c.name}
                  </strong>
                </span>
                <span className="missed-row-cap" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span className={`try-badge severity-${severity}`}>
                    {formatDailyKindLabel(entry.kind)}
                  </span>
                  <MapPin size={12} />
                </span>
              </button>
            );
          })}
        </div>

        {isOtherDate && onPlayToday && (
          <div className="summary-actions">
            <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={onPlayToday}>
              <CalendarDays size={14} />
              <span>Today&apos;s Daily</span>
            </button>
          </div>
        )}
      </aside>
    );
  }

  if (!currentQuestion) return null;

  const target = currentQuestion.country;
  const pct =
    questions.length > 0
      ? Math.min(100, ((currentIndex + (awaitingNext ? 1 : 0)) / questions.length) * 100)
      : 0;

  const hints: string[] = [];
  if (hintLevel >= 1) {
    hints.push(`Region: ${target.subregion} (${target.continent})`);
  }
  if (hintLevel >= 2) {
    hints.push(`Capital: ${target.capital}`);
    if (isTyping) hints.push(`Starts with "${target.name[0]}"`);
  }

  return (
    <>
      <div className="prompt-stack">
        <div className="prompt-card glass-panel hud-interactive">
          <div className="prompt-meta-row">
            <span className="prompt-kicker" title="Resets daily at midnight Eastern Time">
              <CalendarDays size={13} /> Daily · {dateKey} ET
              <span className="daily-kind-pill">
                {currentQuestion.kind === 'pinpoint' && (
                  <>
                    <Crosshair size={11} /> Pinpoint
                  </>
                )}
                {currentQuestion.kind === 'identify' && (
                  <>
                    <Eye size={11} /> Identify
                  </>
                )}
                {currentQuestion.kind === 'flags' && (
                  <>
                    <Flag size={11} /> Flag
                  </>
                )}
              </span>
            </span>

            <div className="stat-pills">
              <span className="stat-pill">
                {currentIndex + 1}/{questions.length}
              </span>
              <span className="stat-pill emerald">{score} pts</span>
              {dailyStreak > 0 && (
                <span className="stat-pill streak" title="Daily Challenge Streak">
                  <Flame size={11} /> {dailyStreak}d
                </span>
              )}
              <button
                type="button"
                className="stat-pill daily-copy-link-btn"
                onClick={handleCopyLink}
                title="Copy shareable link to this daily challenge"
                aria-label="Copy daily challenge link"
              >
                {copiedLink ? <Check size={11} /> : <Link2 size={11} />}
                <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          <div className="prompt-main-row">
            <div className="prompt-target-wrap">
              {currentQuestion.kind === 'flags' ? (
                <CountryFlag iso2={target.iso2} size="hero" />
              ) : currentQuestion.kind !== 'identify' || awaitingNext ? (
                <CountryFlag iso2={target.iso2} size="lg" />
              ) : null}

              <div>
                {currentQuestion.kind === 'pinpoint' && (
                  <>
                    <h1 className="prompt-target-text">{target.name}</h1>
                    <div className="prompt-subtext">
                      {awaitingNext ? (
                        `Capital: ${target.capital} · ${target.subregion}`
                      ) : (
                        <>
                          Click this country on the 3D globe ·{' '}
                          {maxAttempts === 1 ? (
                            <span>1 chance</span>
                          ) : (
                            <span className="strike-dots">
                              {Array.from({ length: maxAttempts }).map((_, i) => (
                                <span key={i} className={`strike-dot ${i < attemptsUsed ? 'used' : ''}`} />
                              ))}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </>
                )}

                {currentQuestion.kind === 'identify' && (
                  <>
                    <h1 className="prompt-target-text">
                      {awaitingNext ? target.name : 'Which country is highlighted?'}
                    </h1>
                    <div className="prompt-subtext">
                      {awaitingNext
                        ? `Capital: ${target.capital} · ${target.subregion}`
                        : maxAttempts === 1
                          ? 'Type the country name below · 1 chance'
                          : 'Type the country name below'}
                    </div>
                  </>
                )}

                {currentQuestion.kind === 'flags' && (
                  <>
                    <h1 className="prompt-target-text">
                      {awaitingNext ? target.name : 'Which country owns this flag?'}
                    </h1>
                    <div className="prompt-subtext">
                      {awaitingNext
                        ? `Capital: ${target.capital} · ${target.subregion}`
                        : maxAttempts === 1
                          ? 'Type the country name below · 1 chance'
                          : 'Type the country name below'}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="prompt-actions">
              {currentQuestion.kind === 'identify' && (
                <button
                  type="button"
                  className="btn"
                  onClick={onRecenter}
                  title="Re-center camera (⌥C)"
                  aria-label="Re-center camera on target country"
                >
                  <LocateFixed size={14} />
                </button>
              )}

              {!awaitingNext ? (
                <>
                  <button
                    type="button"
                    className="btn"
                    onClick={onRequestHint}
                    disabled={hintLevel >= 2}
                    title="Show a hint (?)"
                  >
                    <Lightbulb size={14} />
                    <span>Hint</span>
                    <kbd className="kbd-hint">?</kbd>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={onRevealOrSkip}
                    title="Reveal answer (Shift+Enter)"
                  >
                    <SkipForward size={14} />
                    <span>Reveal</span>
                    <kbd className="kbd-hint">⇧↵</kbd>
                  </button>
                </>
              ) : (
                <button type="button" className="btn btn-primary" onClick={onNextQuestion}>
                  <span>{currentIndex + 1 >= questions.length ? 'Finish Daily' : 'Next'}</span>
                  <ArrowRight size={14} />
                  <kbd className="kbd-hint dark">{isTyping ? '↵' : 'Space'}</kbd>
                </button>
              )}
            </div>
          </div>

          {hints.length > 0 && !awaitingNext && (
            <div className="hint-strip">
              {hints.map((h, i) => (
                <span key={i} className="hint-tag">
                  <Lightbulb size={12} /> {h}
                </span>
              ))}
            </div>
          )}

          {/* Mini live daily dots */}
          {entries.length > 0 && (
            <div className="daily-squares-row compact">
              {questions.map((_, idx) => {
                const e = entries[idx];
                const cls = !e
                  ? idx === currentIndex
                    ? 'sq-current'
                    : 'sq-pending'
                  : !e.correct
                    ? 'sq-miss'
                    : e.attempts <= 1 && !e.usedHint
                      ? 'sq-perfect'
                      : e.attempts <= 2
                        ? 'sq-good'
                        : 'sq-hard';
                return <span key={idx} className={`daily-sq ${cls}`} />;
              })}
            </div>
          )}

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

      {isTyping && (
        <div className="bottom-dock hud-interactive">
          {suggestions.length > 0 && (
            <div className="suggestions-list glass-panel" role="listbox" aria-label="Answer suggestions">
              {suggestions.map((sug, idx) => (
                <button
                  key={sug.label}
                  type="button"
                  role="option"
                  aria-selected={idx === selectedSugIdx}
                  className={`suggestion-item ${idx === selectedSugIdx ? 'highlighted' : ''}`}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    handleSubmit(sug.label);
                  }}
                >
                  <span>{sug.label}</span>
                  <span className="suggestion-sub">{sug.sub}</span>
                </button>
              ))}
            </div>
          )}

          <form
            className={`input-dock-card glass-panel ${shake ? 'shake' : ''}`}
            onSubmit={(e) => {
              e.preventDefault();
              if (suggestions.length > 0 && selectedSugIdx < suggestions.length) {
                handleSubmit(suggestions[selectedSugIdx].label);
              } else {
                handleSubmit();
              }
            }}
          >
            <input
              ref={inputRef}
              type="text"
              className="geo-input"
              value={inputValue}
              readOnly={awaitingNext}
              onChange={(e) => {
                if (awaitingNext) return;
                setInputValue(e.target.value);
                setSelectedSugIdx(0);
              }}
              onKeyDown={(e) => {
                if (awaitingNext) {
                  if (
                    !e.metaKey &&
                    !e.ctrlKey &&
                    !e.altKey &&
                    !e.shiftKey &&
                    (e.key === 'Enter' || e.key === ' ')
                  ) {
                    e.preventDefault();
                    e.stopPropagation();
                    onNextQuestion();
                  }
                  return;
                }
                if (suggestions.length > 0) {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setSelectedSugIdx((i) => (i + 1) % suggestions.length);
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setSelectedSugIdx((i) => (i - 1 + suggestions.length) % suggestions.length);
                  }
                }
              }}
              aria-label="Country name"
              placeholder={
                awaitingNext
                  ? wasCorrect
                    ? 'Press Enter for next…'
                    : 'Revealed — press Enter to continue…'
                  : 'Type the country name…'
              }
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              enterKeyHint={awaitingNext ? 'next' : 'go'}
              spellCheck={false}
            />
            {inputValue.length > 0 && !awaitingNext && (
              <button
                type="button"
                className="btn btn-ghost input-clear-btn"
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => {
                  setInputValue('');
                  setSelectedSugIdx(0);
                }}
                aria-label="Clear input"
              >
                <X size={14} />
              </button>
            )}
            <button
              type="button"
              className="btn btn-ghost auto-toggle-btn"
              aria-pressed={showSuggestions}
              style={{
                color: showSuggestions ? 'var(--accent-gold)' : 'var(--text-muted)',
              }}
              onPointerDown={(e) => e.preventDefault()}
              onClick={toggleSuggestions}
              title="Toggle autocomplete suggestions"
            >
              Auto {showSuggestions ? 'ON' : 'OFF'}
            </button>
            {awaitingNext ? (
              <button
                type="submit"
                className="btn btn-primary"
                onPointerDown={(e) => e.preventDefault()}
              >
                Next <ArrowRight size={14} />
              </button>
            ) : (
              <button
                type="submit"
                className="btn btn-primary"
                onPointerDown={(e) => e.preventDefault()}
              >
                <Trophy size={13} /> Check
              </button>
            )}
          </form>
        </div>
      )}
    </>
  );
}

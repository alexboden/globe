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
  Landmark,
  Lightbulb,
  LocateFixed,
  MapPin,
  RotateCcw,
  SkipForward,
  Trophy,
  XCircle,
} from 'lucide-react';
import { COUNTRIES, COUNTRY_BY_ID, normalizeGeoText } from '../data/countries';
import {
  buildDailyShareText,
  type DailyCompletionRecord,
  type DailyQuestion,
  type DailyResultEntry,
} from '../game/daily';
import { formatTime, type FeedbackMessage } from '../game/types';
import { copyTextToClipboard, isCoarsePointer } from '../utils/browser';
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
  onReplayPractice: () => void;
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
  onReplayPractice,
  onNotify,
}: DailyHudProps) {
  const [inputValue, setInputValue] = useState('');
  const [shake, setShake] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSugIdx, setSelectedSugIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const currentQuestion = questions[currentIndex] ?? null;
  const isTyping =
    currentQuestion !== null &&
    (currentQuestion.kind === 'identify' ||
      currentQuestion.kind === 'capitals' ||
      currentQuestion.kind === 'flags');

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
    onChar: (ch) => {
      setInputValue((prev) => prev + ch);
      setSelectedSugIdx(0);
    },
    onBackspace: () => {
      setInputValue((prev) => prev.slice(0, -1));
      setSelectedSugIdx(0);
    },
  });

  // Unified keyboard shortcuts
  useEffect(() => {
    if (completedRecord) return;
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('.modal-backdrop')) return;
      const inInput =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement;

      if (awaitingNext) {
        if (e.key === 'Enter' || (e.key === ' ' && !inInput)) {
          e.preventDefault();
          onNextQuestion();
        }
        return;
      }

      if (e.altKey && !e.metaKey && !e.ctrlKey) {
        if (e.code === 'KeyH' && hintLevel < 2) {
          e.preventDefault();
          onRequestHint();
        } else if (e.code === 'KeyR' || e.code === 'KeyS') {
          e.preventDefault();
          onRevealOrSkip();
        } else if (e.code === 'KeyC') {
          e.preventDefault();
          onRecenter();
        }
        return;
      }

      if (!isTyping && !inInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.code === 'KeyH' && hintLevel < 2) {
          e.preventDefault();
          onRequestHint();
        } else if (e.code === 'KeyR' || e.code === 'KeyS') {
          e.preventDefault();
          onRevealOrSkip();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    completedRecord,
    awaitingNext,
    isTyping,
    hintLevel,
    onNextQuestion,
    onRequestHint,
    onRevealOrSkip,
    onRecenter,
  ]);

  const suggestions = useMemo(() => {
    if (!showSuggestions || !isTyping || awaitingNext || !currentQuestion) return [];
    const norm = normalizeGeoText(inputValue);
    if (norm.length < 1) return [];
    const list: { label: string; sub: string }[] = [];
    const seen = new Set<string>();
    for (const c of COUNTRIES) {
      const label = currentQuestion.kind === 'capitals' ? c.capital : c.name;
      const key = normalizeGeoText(label);
      if (seen.has(key)) continue;
      if (
        key.includes(norm) ||
        (currentQuestion.kind !== 'capitals' &&
          (c.aliases ?? []).some((a) => normalizeGeoText(a).includes(norm)))
      ) {
        seen.add(key);
        list.push({ label, sub: c.continent });
      }
      if (list.length >= 6) break;
    }
    return list;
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
      inputRef.current?.select();
    }
  };

  // ==================== COMPLETED DAILY SUMMARY ====================
  if (completedRecord) {
    const shareText = buildDailyShareText(completedRecord);
    const pct =
      completedRecord.totalCount > 0
        ? Math.round((completedRecord.correctCount / completedRecord.totalCount) * 100)
        : 0;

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
              <span>
                {completedRecord.dateKey} · {formatTime(completedRecord.elapsedSeconds)}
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

        {/* Visual emoji result strip */}
        <div className="daily-share-preview">
          <div className="daily-squares-row">
            {completedRecord.entries.map((entry, idx) => {
              const cls = !entry.correct
                ? 'sq-miss'
                : entry.attempts <= 1 && !entry.usedHint
                  ? 'sq-perfect'
                  : entry.attempts === 2 || entry.usedHint
                    ? 'sq-good'
                    : 'sq-hard';
              return <span key={idx} className={`daily-sq ${cls}`} title={`#${idx + 1} ${entry.kind}`} />;
            })}
          </div>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => {
              void copyTextToClipboard(shareText).then((ok) => {
                if (ok) {
                  setCopied(true);
                  onNotify('Copied daily result to clipboard');
                  setTimeout(() => setCopied(false), 2000);
                } else {
                  onNotify('Clipboard unavailable — copy failed');
                }
              });
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copied!' : 'Copy Shareable Result'}</span>
          </button>
        </div>

        <div className="summary-missed-list">
          {completedRecord.entries.map((entry, idx) => {
            const c = COUNTRY_BY_ID[entry.countryId];
            if (!c) return null;
            const severity = !entry.correct
              ? 'missed'
              : entry.attempts <= 1 && !entry.usedHint
                ? 'perfect'
                : entry.attempts === 2 || entry.usedHint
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
                  <span className={`try-badge severity-${severity}`} style={{ textTransform: 'capitalize' }}>
                    {entry.kind}
                  </span>
                  <MapPin size={12} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="summary-actions">
          <button type="button" className="btn" style={{ flex: 1 }} onClick={onReplayPractice}>
            <RotateCcw size={14} />
            <span>Replay Practice Run</span>
          </button>
        </div>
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
    if (currentQuestion.kind === 'capitals') {
      hints.push(`Starts with "${target.capital[0]}" (${target.capital.length} chars)`);
    } else {
      hints.push(`Region: ${target.subregion} (${target.continent})`);
    }
  }
  if (hintLevel >= 2) {
    if (currentQuestion.kind === 'capitals') {
      const reveal = target.capital
        .split(' ')
        .map((w) => (w.length <= 2 ? w : `${w.slice(0, 2)}${'•'.repeat(Math.max(1, w.length - 2))}`))
        .join(' ');
      hints.push(`Pattern: ${reveal}`);
    } else {
      hints.push(`Capital: ${target.capital}`);
      if (isTyping) hints.push(`Starts with "${target.name[0]}"`);
    }
  }

  return (
    <>
      <div className="prompt-stack">
        <div className="prompt-card glass-panel hud-interactive">
          <div className="prompt-meta-row">
            <span className="prompt-kicker">
              <CalendarDays size={13} /> Daily · {dateKey}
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
                {currentQuestion.kind === 'capitals' && (
                  <>
                    <Landmark size={11} /> Capital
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
                      Click this country on the 3D globe
                      {!awaitingNext && (
                        <>
                          {' · '}
                          <span className="strike-dots">
                            {Array.from({ length: maxAttempts }).map((_, i) => (
                              <span key={i} className={`strike-dot ${i < attemptsUsed ? 'used' : ''}`} />
                            ))}
                          </span>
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
                        : 'Type the country name below'}
                    </div>
                  </>
                )}

                {currentQuestion.kind === 'capitals' && (
                  <>
                    <h1 className="prompt-target-text">{target.name}</h1>
                    <div className="prompt-subtext">
                      {awaitingNext
                        ? `Capital: ${target.capital} · ${target.subregion}`
                        : `Type the capital city of ${target.name}`}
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
                        : 'Type the country name below'}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="prompt-actions">
              {(currentQuestion.kind === 'identify' || currentQuestion.kind === 'capitals') && (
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
                    title={isTyping ? 'Show a hint (⌥H)' : 'Show a hint (H)'}
                  >
                    <Lightbulb size={14} />
                    <span>Hint</span>
                    <kbd className="kbd-hint">{isTyping ? '⌥H' : 'H'}</kbd>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={onRevealOrSkip}
                    title={isTyping ? 'Reveal answer (⌥R)' : 'Reveal answer (R)'}
                  >
                    <SkipForward size={14} />
                    <span>Reveal</span>
                    <kbd className="kbd-hint">{isTyping ? '⌥R' : 'R'}</kbd>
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
                      : e.attempts === 2 || e.usedHint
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
                  onMouseDown={(e) => {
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
              disabled={awaitingNext}
              onChange={(e) => {
                setInputValue(e.target.value);
                setSelectedSugIdx(0);
              }}
              onKeyDown={(e) => {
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
              aria-label={
                currentQuestion.kind === 'capitals'
                  ? `Capital of ${target.name}`
                  : 'Country name'
              }
              placeholder={
                awaitingNext
                  ? wasCorrect
                    ? 'Press Enter for next…'
                    : 'Revealed — press Enter to continue…'
                  : currentQuestion.kind === 'capitals'
                    ? `Type the capital of ${target.name}…`
                    : 'Type the country name…'
              }
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="button"
              className="btn btn-ghost"
              aria-pressed={showSuggestions}
              style={{
                fontSize: 11.5,
                padding: '5px 9px',
                color: showSuggestions ? 'var(--accent-gold)' : 'var(--text-muted)',
              }}
              onClick={() => setShowSuggestions((v) => !v)}
              title="Toggle autocomplete suggestions"
            >
              Auto {showSuggestions ? 'ON' : 'OFF'}
            </button>
            {awaitingNext ? (
              <button type="button" className="btn btn-primary" onClick={onNextQuestion}>
                Next <ArrowRight size={14} />
              </button>
            ) : (
              <button type="submit" className="btn btn-primary">
                <Trophy size={13} /> Check
              </button>
            )}
          </form>
        </div>
      )}
    </>
  );
}

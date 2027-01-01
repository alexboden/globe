import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Crosshair,
  Eye,
  Flag,
  Flame,
  Lightbulb,
  LocateFixed,
  RotateCcw,
  SkipForward,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { normalizeGeoText, type CountryMeta } from '../data/countries';
import type { QuizRecord } from '../game/records';
import type {
  CapitalsSubMode,
  FeedbackMessage,
  FlagsSubMode,
  GameMode,
  RoundLength,
} from '../game/types';
import { isCoarsePointer } from '../utils/browser';
import {
  hasBlockingOverlay,
  isInteractiveControlTarget,
  rankSuggestionMatch,
} from '../utils/keyboard';
import { useTypeToFocus } from '../utils/useTypeToFocus';
import { CountryFlag } from './CountryFlag';

interface QuizHudProps {
  mode: Extract<GameMode, 'pinpoint' | 'identify' | 'capitals' | 'flags'>;
  capitalsSubMode: CapitalsSubMode;
  onCapitalsSubModeChange: (sub: CapitalsSubMode) => void;
  flagsSubMode: FlagsSubMode;
  onFlagsSubModeChange: (sub: FlagsSubMode) => void;
  roundLength: RoundLength;
  onRoundLengthChange: (len: RoundLength) => void;
  currentTarget: CountryMeta | null;
  questionIndex: number;
  totalQuestions: number;
  score: number;
  streak: number;
  personalBest?: QuizRecord | null;
  attemptsUsed: number;
  maxAttempts: number;
  hintLevel: number;
  awaitingNext: boolean;
  wasCorrect: boolean | null;
  feedback: FeedbackMessage | null;
  pool: CountryMeta[];
  onSubmitText: (value: string) => boolean;
  onRequestHint: () => void;
  onRevealOrSkip: () => void;
  onNextQuestion: () => void;
  onRecenter: () => void;
  onRestart: () => void;
  typingAutocomplete?: boolean;
  onTypingAutocompleteChange?: (enabled: boolean) => void;
  onNotifySetting?: (message: string) => void;
}

export function QuizHud({
  mode,
  capitalsSubMode,
  onCapitalsSubModeChange,
  flagsSubMode,
  onFlagsSubModeChange,
  roundLength,
  onRoundLengthChange,
  currentTarget,
  questionIndex,
  totalQuestions,
  score,
  streak,
  personalBest,
  attemptsUsed,
  maxAttempts,
  hintLevel,
  awaitingNext,
  wasCorrect,
  feedback,
  pool,
  onSubmitText,
  onRequestHint,
  onRevealOrSkip,
  onNextQuestion,
  onRecenter,
  onRestart,
  typingAutocomplete,
  onTypingAutocompleteChange,
  onNotifySetting,
}: QuizHudProps) {
  const [inputValue, setInputValue] = useState('');
  const [shake, setShake] = useState(false);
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
      onNotifySetting?.(
        next ? 'Autocomplete suggestions enabled' : 'Autocomplete suggestions disabled',
      );
    }
  };

  const isTypingMode =
    mode === 'identify' ||
    (mode === 'capitals' && capitalsSubMode === 'name-capital') ||
    (mode === 'flags' && flagsSubMode === 'name-country');
  const isGlobeClickMode = !isTypingMode;

  // Reset input & focus on new question (skip programmatic focus on touch devices)
  useEffect(() => {
    setInputValue('');
    setSelectedSugIdx(0);
    if (isTypingMode && !awaitingNext && !isCoarsePointer()) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(id);
    }
  }, [questionIndex, mode, capitalsSubMode, flagsSubMode, isTypingMode, awaitingNext]);

  // Engage input automatically if user starts typing anywhere (e.g. after spinning the globe)
  useTypeToFocus({
    enabled: isTypingMode && !awaitingNext,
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
        if (e.code === 'KeyC' && isTypingMode && mode !== 'flags') {
          e.preventDefault();
          onRecenter();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    awaitingNext,
    isTypingMode,
    mode,
    hintLevel,
    onNextQuestion,
    onRequestHint,
    onRevealOrSkip,
    onRecenter,
  ]);

  const suggestions = useMemo(() => {
    if (!showSuggestions || !isTypingMode || awaitingNext) return [];
    const norm = normalizeGeoText(inputValue);
    if (norm.length < 2) return [];
    const buckets: [{ label: string; sub: string }[], { label: string; sub: string }[], { label: string; sub: string }[]] = [
      [],
      [],
      [],
    ];
    const seen = new Set<string>();
    for (const c of pool) {
      const label = mode === 'capitals' ? c.capital : c.name;
      const key = normalizeGeoText(label);
      if (seen.has(key)) continue;
      const rank = rankSuggestionMatch(norm, label, mode !== 'capitals' ? c.aliases : undefined);
      if (rank !== null) {
        seen.add(key);
        buckets[rank].push({ label, sub: c.continent });
      }
    }
    return [...buckets[0], ...buckets[1], ...buckets[2]].slice(0, 6);
  }, [showSuggestions, isTypingMode, awaitingNext, inputValue, pool, mode]);

  const handleSubmit = (valueToTest?: string) => {
    if (awaitingNext) {
      onNextQuestion();
      return;
    }
    const raw = (valueToTest ?? inputValue).trim();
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

  if (!currentTarget) return null;

  const progressPct =
    totalQuestions > 0
      ? Math.min(100, ((questionIndex + (awaitingNext ? 1 : 0)) / totalQuestions) * 100)
      : 0;

  // Build progressive hint pills
  const hints: string[] = [];
  if (hintLevel >= 1) {
    if (mode === 'pinpoint' || mode === 'flags') {
      hints.push(`Region: ${currentTarget.subregion} (${currentTarget.continent})`);
    } else if (mode === 'identify') {
      hints.push(`Region: ${currentTarget.subregion}`);
    } else if (mode === 'capitals' && capitalsSubMode === 'name-capital') {
      hints.push(`Starts with "${currentTarget.capital[0]}" (${currentTarget.capital.length} chars)`);
    } else {
      hints.push(`Region: ${currentTarget.subregion} (${currentTarget.continent})`);
    }
  }
  if (hintLevel >= 2) {
    if (mode === 'pinpoint') {
      hints.push(`Capital: ${currentTarget.capital}`);
    } else if (mode === 'identify') {
      hints.push(`Capital: ${currentTarget.capital}`);
      hints.push(`Starts with "${currentTarget.name[0]}"`);
    } else if (mode === 'flags') {
      hints.push(`Capital: ${currentTarget.capital}`);
      if (flagsSubMode === 'name-country') hints.push(`Starts with "${currentTarget.name[0]}"`);
    } else if (mode === 'capitals' && capitalsSubMode === 'name-capital') {
      const reveal = currentTarget.capital
        .split(' ')
        .map((w) => (w.length <= 2 ? w : `${w.slice(0, 2)}${'•'.repeat(Math.max(1, w.length - 2))}`))
        .join(' ');
      hints.push(`Pattern: ${reveal}`);
    } else {
      hints.push(`Country: ${currentTarget.name}`);
    }
  }

  return (
    <>
      <div className="prompt-stack">
        <div className="prompt-card glass-panel hud-interactive">
          {/* Top metadata row */}
          <div className="prompt-meta-row">
            <span className="prompt-kicker">
              {mode === 'pinpoint' && (
                <>
                  <Crosshair size={13} /> Pinpoint on the Globe
                </>
              )}
              {mode === 'identify' && (
                <>
                  <Eye size={13} /> Identify Highlighted Country
                </>
              )}
              {mode === 'capitals' && capitalsSubMode === 'name-capital' && (
                <>
                  <Sparkles size={13} /> Name the Capital City
                </>
              )}
              {mode === 'capitals' && capitalsSubMode === 'find-globe' && (
                <>
                  <Crosshair size={13} /> Pinpoint Capital on Globe
                </>
              )}
              {mode === 'flags' && flagsSubMode === 'name-country' && (
                <>
                  <Flag size={13} /> Name Country From Flag
                </>
              )}
              {mode === 'flags' && flagsSubMode === 'find-globe' && (
                <>
                  <Flag size={13} /> Find Flag on Globe
                </>
              )}
            </span>

            <div className="stat-pills">
              {mode === 'capitals' && (
                <div className="segmented-control" role="group" aria-label="Capitals sub-mode">
                  <button
                    type="button"
                    className={`seg-btn ${capitalsSubMode === 'name-capital' ? 'active' : ''}`}
                    onClick={() => onCapitalsSubModeChange('name-capital')}
                  >
                    Type Capital
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${capitalsSubMode === 'find-globe' ? 'active' : ''}`}
                    onClick={() => onCapitalsSubModeChange('find-globe')}
                  >
                    Click Globe
                  </button>
                </div>
              )}

              {mode === 'flags' && (
                <div className="segmented-control" role="group" aria-label="Flags sub-mode">
                  <button
                    type="button"
                    className={`seg-btn ${flagsSubMode === 'name-country' ? 'active' : ''}`}
                    onClick={() => onFlagsSubModeChange('name-country')}
                  >
                    Type Name
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${flagsSubMode === 'find-globe' ? 'active' : ''}`}
                    onClick={() => onFlagsSubModeChange('find-globe')}
                  >
                    Click Globe
                  </button>
                </div>
              )}

              <div className="segmented-control" role="group" aria-label="Round length">
                {([10, 20, 'all'] as RoundLength[]).map((len) => (
                  <button
                    key={String(len)}
                    type="button"
                    className={`seg-btn ${roundLength === len ? 'active' : ''}`}
                    onClick={() => onRoundLengthChange(len)}
                  >
                    {len === 'all' ? 'All' : len}
                  </button>
                ))}
              </div>

              <span className="stat-pill">
                {questionIndex + 1}/{totalQuestions}
              </span>
              <span className="stat-pill emerald">{score} pts</span>
              {personalBest && (
                <span
                  className="stat-pill pb-pill"
                  title={`Personal Best: ${personalBest.bestAccuracy}% accuracy · ${personalBest.bestScore} pts`}
                >
                  <Trophy size={11} /> PB {personalBest.bestScore}
                </span>
              )}
              {streak >= 2 && (
                <span className="stat-pill streak">
                  <Flame size={12} /> {streak}
                </span>
              )}
            </div>
          </div>

          {/* Main target heading row */}
          <div className="prompt-main-row">
            <div className="prompt-target-wrap">
              {mode === 'flags' ? (
                <CountryFlag iso2={currentTarget.iso2} size="hero" />
              ) : mode === 'pinpoint' ||
                (mode === 'capitals' && capitalsSubMode === 'name-capital') ||
                awaitingNext ? (
                <CountryFlag iso2={currentTarget.iso2} size="lg" />
              ) : null}

              <div>
                {mode === 'pinpoint' && (
                  <>
                    <h1 className="prompt-target-text">{currentTarget.name}</h1>
                    <div className="prompt-subtext">
                      Click this country on the 3D globe
                      {!awaitingNext && (
                        <>
                          {' · '}
                          <span className="strike-dots" title={`${maxAttempts - attemptsUsed} attempts left`}>
                            {Array.from({ length: maxAttempts }).map((_, i) => (
                              <span key={i} className={`strike-dot ${i < attemptsUsed ? 'used' : ''}`} />
                            ))}
                          </span>
                        </>
                      )}
                    </div>
                  </>
                )}

                {mode === 'identify' && (
                  <>
                    <h1 className="prompt-target-text">
                      {awaitingNext ? currentTarget.name : 'Which country is highlighted?'}
                    </h1>
                    <div className="prompt-subtext">
                      {awaitingNext
                        ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
                        : 'Drag to inspect neighbors or zoom in for borders'}
                    </div>
                  </>
                )}

                {mode === 'capitals' && capitalsSubMode === 'name-capital' && (
                  <>
                    <h1 className="prompt-target-text">{currentTarget.name}</h1>
                    <div className="prompt-subtext">
                      {awaitingNext
                        ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
                        : `Type the capital city of ${currentTarget.name}`}
                    </div>
                  </>
                )}

                {mode === 'capitals' && capitalsSubMode === 'find-globe' && (
                  <>
                    <h1 className="prompt-target-text">{currentTarget.capital}</h1>
                    <div className="prompt-subtext">
                      {awaitingNext ? (
                        `Capital of ${currentTarget.name} · ${currentTarget.subregion}`
                      ) : (
                        <>
                          Find the country with this capital on the globe{' · '}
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

                {mode === 'flags' && flagsSubMode === 'name-country' && (
                  <>
                    <h1 className="prompt-target-text">
                      {awaitingNext ? currentTarget.name : 'Which country owns this flag?'}
                    </h1>
                    <div className="prompt-subtext">
                      {awaitingNext
                        ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
                        : 'Start typing anywhere to answer'}
                    </div>
                  </>
                )}

                {mode === 'flags' && flagsSubMode === 'find-globe' && (
                  <>
                    <h1 className="prompt-target-text">
                      {awaitingNext ? currentTarget.name : 'Find this country on the globe'}
                    </h1>
                    <div className="prompt-subtext">
                      {awaitingNext ? (
                        `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
                      ) : (
                        <>
                          Click the matching country on the 3D globe{' · '}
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
              </div>
            </div>

            <div className="prompt-actions">
              {!isGlobeClickMode && mode !== 'flags' && (
                <button
                  type="button"
                  className="btn"
                  onClick={onRecenter}
                  title="Re-center camera on target country (⌥C)"
                  aria-label="Re-center camera on target country"
                >
                  <LocateFixed size={15} />
                </button>
              )}

              {!awaitingNext ? (
                <>
                  <button
                    type="button"
                    className="btn"
                    onClick={onRequestHint}
                    disabled={hintLevel >= 2}
                    title="Get a hint (?)"
                  >
                    <Lightbulb size={15} />
                    <span>Hint</span>
                    <kbd className="kbd-hint">?</kbd>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={onRevealOrSkip}
                    title="Reveal answer (Shift+Enter)"
                  >
                    <SkipForward size={15} />
                    <span>Reveal</span>
                    <kbd className="kbd-hint">⇧↵</kbd>
                  </button>
                </>
              ) : (
                <button type="button" className="btn btn-primary" onClick={onNextQuestion}>
                  <span>{questionIndex + 1 >= totalQuestions ? 'View Results' : 'Next'}</span>
                  <ArrowRight size={15} />
                  <kbd className="kbd-hint dark">{isTypingMode ? '↵' : 'Space'}</kbd>
                </button>
              )}

              <button
                type="button"
                className="btn btn-ghost"
                onClick={onRestart}
                title="Restart round"
                aria-label="Restart round"
                style={{ padding: '7px 9px' }}
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          {/* Progressive hints */}
          {hints.length > 0 && !awaitingNext && (
            <div className="hint-strip">
              {hints.map((h, idx) => (
                <span key={idx} className="hint-tag">
                  <Lightbulb size={12} /> {h}
                </span>
              ))}
            </div>
          )}

          {/* Progress bar */}
          <div className="thin-progress-track">
            <div className="thin-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        {/* Transient feedback toast */}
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

      {/* Floating Bottom Input Bar for Identify, Name Capital & Name Flag modes */}
      {isTypingMode && (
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
              aria-label={
                mode === 'capitals'
                  ? `Capital of ${currentTarget.name}`
                  : 'Country name'
              }
              placeholder={
                awaitingNext
                  ? wasCorrect
                    ? 'Press Enter for next country…'
                    : 'Revealed — press Enter to continue…'
                  : mode === 'capitals'
                    ? `Type the capital of ${currentTarget.name}…`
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
                Next <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="submit"
                className="btn btn-primary"
                onPointerDown={(e) => e.preventDefault()}
              >
                Check
              </button>
            )}
          </form>
        </div>
      )}
    </>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Lightbulb,
  LocateFixed,
  Network,
  RotateCcw,
  SkipForward,
  Undo2,
  X,
  XCircle,
} from 'lucide-react';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  normalizeGeoText,
  type CountryMeta,
} from '../data/countries';
import type { BorderChainChallenge } from '../game/borders';
import type { BordersSubMode, FeedbackMessage } from '../game/types';
import { isCoarsePointer } from '../utils/browser';
import { useTypeToFocus } from '../utils/useTypeToFocus';
import { CountryFlag } from './CountryFlag';

interface BordersHudProps {
  subMode: BordersSubMode;
  onSubModeChange: (sub: BordersSubMode) => void;
  // Border Chain state
  chainChallenge: BorderChainChallenge | null;
  chainPath: string[];
  chainComplete: boolean;
  chainRevealed: boolean;
  chainMistakes: number;
  onChainUndo: () => void;
  onChainBacktrack?: (index: number) => void;
  onChainHint: () => void;
  onChainReveal: () => void;
  // Find Neighbors state
  neighborsTarget: CountryMeta | null;
  neighborsExpectedIds: string[];
  neighborsFoundIds: Set<string>;
  neighborsComplete: boolean;
  neighborsRevealed: boolean;
  neighborsMistakes: number;
  onNeighborsHint: () => void;
  onNeighborsReveal: () => void;
  // Shared
  roundsSolved: number;
  feedback: FeedbackMessage | null;
  onSubmitCountry: (value: string) => boolean;
  onRecenter: () => void;
  onNextChallenge: () => void;
  typingAutocomplete?: boolean;
  onTypingAutocompleteChange?: (enabled: boolean) => void;
  onNotifySetting?: (message: string) => void;
}

export function BordersHud({
  subMode,
  onSubModeChange,
  chainChallenge,
  chainPath,
  chainComplete,
  chainRevealed,
  chainMistakes,
  onChainUndo,
  onChainBacktrack,
  onChainHint,
  onChainReveal,
  neighborsTarget,
  neighborsExpectedIds,
  neighborsFoundIds,
  neighborsComplete,
  neighborsRevealed,
  neighborsMistakes,
  onNeighborsHint,
  onNeighborsReveal,
  roundsSolved,
  feedback,
  onSubmitCountry,
  onRecenter,
  onNextChallenge,
  typingAutocomplete,
  onTypingAutocompleteChange,
  onNotifySetting,
}: BordersHudProps) {
  const [inputValue, setInputValue] = useState('');
  const [shake, setShake] = useState(false);
  const [localShowSuggestions, setLocalShowSuggestions] = useState(() => isCoarsePointer());
  const [selectedSugIdx, setSelectedSugIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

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

  const hasChallenge =
    subMode === 'chain' ? chainChallenge !== null : neighborsTarget !== null;
  const isDone =
    subMode === 'chain'
      ? chainComplete || chainRevealed
      : neighborsComplete || neighborsRevealed;
  const isRevealed = subMode === 'chain' ? chainRevealed : neighborsRevealed;

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
    };
  }, []);

  // Reset input & focus on new challenge or sub-mode change (skip programmatic focus on touch devices)
  useEffect(() => {
    setInputValue('');
    setSelectedSugIdx(0);
    if (hasChallenge && !isDone && !isCoarsePointer()) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(id);
    }
  }, [subMode, chainChallenge, neighborsTarget, hasChallenge, isDone]);

  // Engage input automatically if user starts typing anywhere (e.g. after spinning the globe)
  useTypeToFocus({
    enabled: hasChallenge && !isDone,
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

  // Unified keyboard shortcuts: ? Hint, Shift+Enter Reveal, ⌥C Recenter, ⌥Z Undo, Enter/Space Next
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing || document.querySelector('.modal-backdrop')) return;
      const inInput =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement;

      if (isDone) {
        if (!e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) {
          if (e.key === 'Enter' || (e.key === ' ' && !inInput)) {
            e.preventDefault();
            onNextChallenge();
          }
        }
        return;
      }

      if (!e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === '?') {
          e.preventDefault();
          if (subMode === 'chain') onChainHint();
          else onNeighborsHint();
          return;
        }
        if (e.key === 'Enter' && e.shiftKey) {
          e.preventDefault();
          if (subMode === 'chain') onChainReveal();
          else onNeighborsReveal();
          return;
        }
      }

      if (e.altKey && !e.metaKey && !e.ctrlKey) {
        if (e.code === 'KeyC') {
          e.preventDefault();
          onRecenter();
          return;
        }
        if (e.code === 'KeyZ' && subMode === 'chain' && chainPath.length > 1) {
          e.preventDefault();
          onChainUndo();
          return;
        }
      }

      if (
        (e.metaKey || e.ctrlKey) &&
        !e.altKey &&
        !e.shiftKey &&
        e.code === 'KeyZ' &&
        subMode === 'chain' &&
        chainPath.length > 1 &&
        (!inInput || inputValue.length === 0)
      ) {
        e.preventDefault();
        onChainUndo();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    isDone,
    subMode,
    chainPath.length,
    inputValue.length,
    onNextChallenge,
    onChainHint,
    onNeighborsHint,
    onChainReveal,
    onNeighborsReveal,
    onChainUndo,
    onRecenter,
  ]);

  const suggestions = useMemo(() => {
    if (!showSuggestions || !hasChallenge || isDone) return [];
    const norm = normalizeGeoText(inputValue);
    if (norm.length < 2) return [];
    const prefixMatches: { label: string; sub: string }[] = [];
    const substringMatches: { label: string; sub: string }[] = [];
    const seen = new Set<string>();
    for (const c of COUNTRIES) {
      const key = normalizeGeoText(c.name);
      if (seen.has(key)) continue;
      const aliases = (c.aliases ?? []).map((a) => normalizeGeoText(a));
      if (key.startsWith(norm) || aliases.some((a) => a.startsWith(norm))) {
        seen.add(key);
        prefixMatches.push({ label: c.name, sub: c.continent });
      } else if (key.includes(norm) || aliases.some((a) => a.includes(norm))) {
        seen.add(key);
        substringMatches.push({ label: c.name, sub: c.continent });
      }
    }
    return [...prefixMatches, ...substringMatches].slice(0, 6);
  }, [showSuggestions, hasChallenge, isDone, inputValue]);

  const handleSubmit = (valueToTest?: string) => {
    if (isDone) {
      onNextChallenge();
      return;
    }
    const raw = (valueToTest ?? inputValue).trim();
    if (!raw) return;
    const ok = onSubmitCountry(raw);
    if (ok) {
      setInputValue('');
      setSelectedSugIdx(0);
    } else {
      setShake(true);
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
      shakeTimerRef.current = window.setTimeout(() => {
        shakeTimerRef.current = null;
        setShake(false);
      }, 340);
      if (!isCoarsePointer()) {
        inputRef.current?.select();
      }
    }
  };

  const progressPct =
    subMode === 'neighbors' && neighborsExpectedIds.length > 0
      ? Math.min(100, (neighborsFoundIds.size / neighborsExpectedIds.length) * 100)
      : chainComplete
        ? 100
        : chainChallenge
          ? Math.min(92, ((chainPath.length - 1) / Math.max(1, chainChallenge.parHops)) * 85)
          : 0;

  const frontierId = chainPath[chainPath.length - 1] ?? chainChallenge?.start.id;
  const frontierName = frontierId ? COUNTRY_BY_ID[frontierId]?.name ?? '' : '';

  return (
    <>
      <div className="prompt-stack">
        <div className="prompt-card glass-panel hud-interactive">
          <div className="prompt-meta-row">
            <span className="prompt-kicker">
              {subMode === 'chain' ? (
                <>
                  <GitBranch size={13} /> Border Chain
                </>
              ) : (
                <>
                  <Network size={13} /> Find All Land Neighbors
                </>
              )}
            </span>

            <div className="stat-pills">
              <div className="segmented-control" role="group" aria-label="Borders sub-mode">
                <button
                  type="button"
                  className={`seg-btn ${subMode === 'chain' ? 'active' : ''}`}
                  onClick={() => onSubModeChange('chain')}
                >
                  Border Chain
                </button>
                <button
                  type="button"
                  className={`seg-btn ${subMode === 'neighbors' ? 'active' : ''}`}
                  onClick={() => onSubModeChange('neighbors')}
                >
                  Neighbors
                </button>
              </div>

              {subMode === 'chain' && chainChallenge && (
                <span className="stat-pill">
                  {Math.max(0, chainPath.length - 1)} hops · Par {chainChallenge.parHops}
                </span>
              )}
              {subMode === 'neighbors' && neighborsTarget && (
                <span className="stat-pill emerald">
                  {neighborsFoundIds.size}/{neighborsExpectedIds.length} found
                </span>
              )}
              {roundsSolved > 0 && <span className="stat-pill emerald">{roundsSolved} solved</span>}
            </div>
          </div>

          {/* Main Prompt Content */}
          {subMode === 'chain' ? (
            chainChallenge ? (
              <>
                <div className="prompt-main-row">
                  <div className="prompt-target-wrap">
                    <div className="borders-route-copy">
                      <h1 className="borders-route-headline">
                        <span className="borders-endpoint start">
                          <CountryFlag iso2={chainChallenge.start.iso2} size="sm" />
                          <strong>{chainChallenge.start.name}</strong>
                        </span>
                        <ArrowRight size={15} color="var(--accent-gold)" aria-hidden="true" />
                        <span className="borders-endpoint end">
                          <CountryFlag iso2={chainChallenge.end.iso2} size="sm" />
                          <strong>{chainChallenge.end.name}</strong>
                        </span>
                      </h1>
                      <div className="prompt-subtext" style={{ marginTop: 4 }}>
                        {chainComplete
                          ? `Connected in ${chainPath.length - 1} hops (optimal: ${chainChallenge.parHops})${chainMistakes > 0 ? ` · ${chainMistakes} detours` : ' · clean route!'}`
                          : chainRevealed
                            ? `Shortest route (${chainChallenge.parHops} hops): ${chainChallenge.optimalPath.map((id) => COUNTRY_BY_ID[id]?.name ?? id).join(' → ')}`
                            : 'Type adjacent bordering countries to travel from start to finish'}
                      </div>
                    </div>
                  </div>

                  <div className="prompt-actions">
                    <button
                      type="button"
                      className="btn"
                      onClick={onRecenter}
                      title="Re-center camera on current frontier (⌥C)"
                      aria-label="Re-center camera on current frontier"
                    >
                      <LocateFixed size={14} />
                    </button>
                    {!isDone ? (
                      <>
                        <button
                          type="button"
                          className="btn"
                          onClick={onChainUndo}
                          disabled={chainPath.length <= 1}
                          title="Step back (⌥Z)"
                          aria-label="Step back"
                        >
                          <Undo2 size={14} />
                        </button>
                        <button
                          type="button"
                          className="btn"
                          onClick={onChainHint}
                          title="Show next optimal bordering step (?)"
                        >
                          <Lightbulb size={14} />
                          <span>Hint</span>
                          <kbd className="kbd-hint">?</kbd>
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          onClick={onChainReveal}
                          title="Reveal shortest border route (Shift+Enter)"
                        >
                          <SkipForward size={14} />
                          <span>Reveal</span>
                          <kbd className="kbd-hint">⇧↵</kbd>
                        </button>
                      </>
                    ) : (
                      <button type="button" className="btn btn-primary" onClick={onNextChallenge}>
                        <span>Next Route</span>
                        <ArrowRight size={14} />
                        <kbd className="kbd-hint dark">↵</kbd>
                      </button>
                    )}
                  </div>
                </div>

                {/* Active trail chips */}
                <div className="hint-strip borders-trail-strip">
                  {chainPath.map((id, i) => {
                    const meta = COUNTRY_BY_ID[id];
                    if (!meta) return null;
                    const isFrontier = i === chainPath.length - 1;
                    if (!isDone && !isFrontier && onChainBacktrack) {
                      return (
                        <button
                          key={`${id}-${i}`}
                          type="button"
                          className="hint-pill clickable"
                          onClick={() => onChainBacktrack(i)}
                          title={`Step back to ${meta.name}`}
                        >
                          {meta.name}
                        </button>
                      );
                    }
                    return (
                      <span
                        key={`${id}-${i}`}
                        className={`hint-pill ${isFrontier ? 'active-frontier' : ''}`}
                      >
                        {meta.name}
                      </span>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="prompt-main-row">
                <div className="prompt-subtext">
                  Not enough connected land-border countries in this selection. Switch to World or a mainland continent!
                </div>
                <button type="button" className="btn" onClick={onNextChallenge}>
                  <RotateCcw size={14} /> Retry
                </button>
              </div>
            )
          ) : neighborsTarget ? (
            <>
              <div className="prompt-main-row">
                <div className="prompt-target-wrap">
                  <CountryFlag iso2={neighborsTarget.iso2} size="lg" />
                  <div>
                    <h1 className="prompt-target-text">{neighborsTarget.name}</h1>
                    <div className="prompt-subtext">
                      {neighborsComplete
                        ? `All ${neighborsExpectedIds.length} land neighbors found${neighborsMistakes > 0 ? ` · ${neighborsMistakes} wrong ${neighborsMistakes === 1 ? 'guess' : 'guesses'}` : ' · flawless!'}`
                        : neighborsRevealed
                          ? `Neighbors: ${neighborsExpectedIds.map((id) => COUNTRY_BY_ID[id]?.name ?? id).join(', ')}`
                          : `Type all ${neighborsExpectedIds.length} countries that share a land border with ${neighborsTarget.name}`}
                    </div>
                  </div>
                </div>

                <div className="prompt-actions">
                  <button
                    type="button"
                    className="btn"
                    onClick={onRecenter}
                    title="Re-center on country (⌥C)"
                    aria-label="Re-center camera on target country"
                  >
                    <LocateFixed size={14} />
                  </button>
                  {!isDone ? (
                    <>
                      <button
                        type="button"
                        className="btn"
                        onClick={onNeighborsHint}
                        title="Reveal one remaining neighbor (?)"
                      >
                        <Lightbulb size={14} />
                        <span>Hint</span>
                        <kbd className="kbd-hint">?</kbd>
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={onNeighborsReveal}
                        title="Reveal all neighbors (Shift+Enter)"
                      >
                        <SkipForward size={14} />
                        <span>Reveal</span>
                        <kbd className="kbd-hint">⇧↵</kbd>
                      </button>
                    </>
                  ) : (
                    <button type="button" className="btn btn-primary" onClick={onNextChallenge}>
                      <span>Next Country</span>
                      <ArrowRight size={14} />
                      <kbd className="kbd-hint dark">↵</kbd>
                    </button>
                  )}
                </div>
              </div>

              {neighborsFoundIds.size > 0 && (
                <div className="hint-strip borders-trail-strip">
                  {[...neighborsFoundIds].map((id) => {
                    const meta = COUNTRY_BY_ID[id];
                    return meta ? (
                      <span key={id} className="hint-pill">
                        {meta.name}
                      </span>
                    ) : null;
                  })}
                </div>
              )}
            </>
          ) : (
            <div className="prompt-main-row">
              <div className="prompt-subtext">
                No countries with land borders in this selection. Switch to World or a mainland continent!
              </div>
            </div>
          )}

          <div className="thin-progress-track">
            <div className="thin-progress-fill" style={{ width: `${progressPct}%` }} />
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

      {/* Floating Bottom Input Bar for Typing Bordering Countries */}
      {hasChallenge && (
        <div className="bottom-dock hud-interactive">
          {suggestions.length > 0 && (
            <div
              className="suggestions-list glass-panel"
              role="listbox"
              aria-label="Country suggestions"
            >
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
              readOnly={isDone}
              onChange={(e) => {
                if (isDone) return;
                setInputValue(e.target.value);
                setSelectedSugIdx(0);
              }}
              onKeyDown={(e) => {
                if (isDone) {
                  if (
                    !e.metaKey &&
                    !e.ctrlKey &&
                    !e.altKey &&
                    !e.shiftKey &&
                    (e.key === 'Enter' || e.key === ' ')
                  ) {
                    e.preventDefault();
                    e.stopPropagation();
                    onNextChallenge();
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
                subMode === 'chain'
                  ? `Type a country bordering ${frontierName}`
                  : `Type a country bordering ${neighborsTarget?.name ?? ''}`
              }
              placeholder={
                isDone
                  ? isRevealed
                    ? 'Revealed — press Enter for next…'
                    : 'Press Enter for next challenge…'
                  : subMode === 'chain'
                    ? `Type a country bordering ${frontierName}…`
                    : `Type a country bordering ${neighborsTarget?.name ?? ''}…`
              }
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              enterKeyHint={isDone ? 'next' : 'go'}
              spellCheck={false}
            />

            {inputValue.length > 0 && !isDone && (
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

            {isDone ? (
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

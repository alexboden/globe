import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Ban,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Crosshair,
  Eye,
  EyeOff,
  Flag,
  Landmark,
  Layers,
  Lightbulb,
  LocateFixed,
  MapPin,
  Play,
  Plus,
  RotateCcw,
  SkipForward,
  Sparkles,
  Undo2,
  X,
  XCircle,
} from 'lucide-react';
import { COUNTRIES, normalizeGeoText, type CountryMeta } from '../data/countries';
import { formatPopulation } from '../data/countryInfo';
import { COUNTRY_STATS_BY_ISO2 } from '../data/countryStats';
import {
  formatTimeUntilReview,
  getCardMasteryTier,
  getDeckQueueCounts,
  getNearbyCountries,
  getSrsPoolStats,
  isCardLeech,
  type CardDirection,
  type DeckQueueCounts,
  type DrillFilter,
  type FsrsRating,
  type FsrsRatingPreview,
  type LearnDailyNewLimit,
  type LearnRecallStyle,
  type LearnTrack,
  type MasteryTier,
  type SrsCard,
  type SrsStore,
  type StudyQueueItem,
  type StudyStreakSummary,
  type SubregionCluster,
} from '../game/srs';
import type { FeedbackMessage, PoolSelection } from '../game/types';
import type { WorldGeoDataset } from '../globe/geoData';
import { isCoarsePointer } from '../utils/browser';
import {
  hasBlockingOverlay,
  isInteractiveControlTarget,
  isTextInputTarget,
  rankSuggestionMatch,
} from '../utils/keyboard';
import { useTypeToFocus } from '../utils/useTypeToFocus';
import { CountryFlag } from './CountryFlag';
import { LearnHub } from './learn/LearnHub';
import { LearnWikiAside } from './learn/LearnWikiAside';

export type LearnPhase = 'hub' | 'preview' | 'study' | 'complete';
export type LearnSessionKind = 'anki' | 'cram' | 'trouble';

export interface LearnSessionSummaryItem {
  cardId: string;
  country: CountryMeta;
  direction: CardDirection;
  firstRating: FsrsRating;
  lastRating: FsrsRating;
  reviewCount: number;
  skippedAsKnown?: boolean;
}

interface LearnHudProps {
  phase: LearnPhase;
  pool: CountryMeta[];
  selection: PoolSelection;
  selectionLabel: string;
  srsStore: SrsStore;
  learnTrack: LearnTrack;
  onLearnTrackChange: (track: LearnTrack) => void;
  studyStreak: StudyStreakSummary;
  nowMs: number;
  dataset: WorldGeoDataset;
  recallStyle: LearnRecallStyle;
  onRecallStyleChange: (style: LearnRecallStyle) => void;
  dailyNewLimit: LearnDailyNewLimit;
  onDailyNewLimitChange: (limit: LearnDailyNewLimit) => void;
  burySiblings: boolean;
  onBurySiblingsChange: (enabled: boolean) => void;
  typingAutocomplete: boolean;
  onTypingAutocompleteChange: (enabled: boolean) => void;
  drillFilter: DrillFilter;
  onDrillFilterChange: (filter: DrillFilter) => void;
  // Session metadata
  sessionTitle: string;
  sessionKind: LearnSessionKind;
  liveQueueCounts: DeckQueueCounts;
  cramRemainingCount: number;
  cramTotalCount: number;
  canUndoLastRating: boolean;
  onUndoLastRating: () => void;
  // Geo Preview state (for brand-new countries before first recall)
  previewCountries: CountryMeta[];
  previewIndex: number;
  onPreviewPrev: () => void;
  onPreviewNext: () => void;
  onPreviewMarkKnown: (country: CountryMeta) => void;
  onPreviewFinish: () => void;
  // Active Study Card state
  activeItem: StudyQueueItem | null;
  attemptsUsed: number;
  maxAttempts: number;
  hintLevel: number;
  awaitingRating: boolean;
  wasCorrect: boolean | null;
  suggestedRating: FsrsRating;
  ratingPreviews: FsrsRatingPreview[];
  lastResponseMs: number | null;
  feedback: FeedbackMessage | null;
  onSubmitText: (value: string) => boolean;
  onRequestHint: () => void;
  onShowAnswer: () => void;
  onCommitRating: (rating: FsrsRating) => void;
  onCramContinue: (requeue: boolean) => void;
  onBuryCurrentCard: () => void;
  onSuspendCurrentCard: () => void;
  onRecenterTarget: () => void;
  // Summary state
  sessionSummary: LearnSessionSummaryItem[];
  // Hub & navigation actions
  onStartAnkiStudy: (cluster?: SubregionCluster) => void;
  onAddExtraNewToday: (count: number) => void;
  onStartCramKnown: (filter?: DrillFilter) => void;
  onStartTroubleSpots: () => void;
  onPreviewCluster: (cluster: SubregionCluster) => void;
  onUnsuspendAll: () => void;
  onExitSession: () => void;
  onFlyToCountry: (countryId: string) => void;
  onResetSrs: () => void;
}

const TIER_LABELS: Record<MasteryTier, string> = {
  new: 'New',
  learning: 'Learning',
  familiar: 'Young',
  mastered: 'Mature',
};

const RATING_CLASSES: Record<FsrsRating, string> = {
  1: 'rate-again',
  2: 'rate-hard',
  3: 'rate-good',
  4: 'rate-easy',
};

function directionShortLabel(track: LearnTrack, direction: CardDirection): string {
  if (track === 'capitals') return direction === 'pinpoint' ? 'Globe' : 'Capital';
  if (track === 'flags') return direction === 'pinpoint' ? 'Globe' : 'Name';
  return direction === 'pinpoint' ? 'Pinpoint' : 'Name';
}

export function LearnHud({
  phase,
  pool,
  selection,
  selectionLabel,
  srsStore,
  learnTrack,
  onLearnTrackChange,
  studyStreak,
  nowMs,
  dataset,
  recallStyle,
  onRecallStyleChange,
  dailyNewLimit,
  onDailyNewLimitChange,
  burySiblings,
  onBurySiblingsChange,
  typingAutocomplete,
  onTypingAutocompleteChange,
  drillFilter,
  onDrillFilterChange,
  sessionTitle,
  sessionKind,
  liveQueueCounts,
  cramRemainingCount,
  cramTotalCount,
  canUndoLastRating,
  onUndoLastRating,
  previewCountries,
  previewIndex,
  onPreviewPrev,
  onPreviewNext,
  onPreviewMarkKnown,
  onPreviewFinish,
  activeItem,
  attemptsUsed,
  maxAttempts,
  hintLevel,
  awaitingRating,
  wasCorrect,
  suggestedRating,
  ratingPreviews,
  lastResponseMs,
  feedback,
  onSubmitText,
  onRequestHint,
  onShowAnswer,
  onCommitRating,
  onCramContinue,
  onBuryCurrentCard,
  onSuspendCurrentCard,
  onRecenterTarget,
  sessionSummary,
  onStartAnkiStudy,
  onAddExtraNewToday,
  onStartCramKnown,
  onStartTroubleSpots,
  onPreviewCluster,
  onUnsuspendAll,
  onExitSession,
  onFlyToCountry,
  onResetSrs,
}: LearnHudProps) {
  const [inputValue, setInputValue] = useState('');
  const [shake, setShake] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSugIdx, setSelectedSugIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const blurTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
      }
    };
  }, []);

  const poolStats = useMemo(
    () => getSrsPoolStats(pool, srsStore, recallStyle, nowMs),
    [pool, srsStore, recallStyle, nowMs],
  );
  const deckCounts = useMemo(
    () => getDeckQueueCounts(pool, srsStore, recallStyle, dailyNewLimit, burySiblings, nowMs),
    [pool, srsStore, recallStyle, dailyNewLimit, burySiblings, nowMs],
  );

  const activeDirection = activeItem?.direction ?? 'pinpoint';
  const currentTarget = activeItem?.country ?? null;
  const isTypingMode = activeDirection === 'identify';
  const isCram = sessionKind !== 'anki';

  // Reset typing input & focus when study card changes (skip focus on touch devices)
  useEffect(() => {
    setInputValue('');
    setSelectedSugIdx(0);
    if (phase === 'study' && isTypingMode && !awaitingRating && !isCoarsePointer()) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 35);
      return () => window.clearTimeout(id);
    }
  }, [phase, isTypingMode, activeItem?.cardId, awaitingRating]);

  useTypeToFocus({
    enabled: phase === 'study' && isTypingMode && !awaitingRating,
    inputRef,
    ignoreKeys: ['?'],
    onChar: (ch) => {
      setInputValue((prev) => prev + ch);
      setSelectedSugIdx(0);
      if (typingAutocomplete) setShowSuggestions(true);
    },
    onBackspace: () => {
      setInputValue((prev) => prev.slice(0, -1));
      setSelectedSugIdx(0);
    },
  });

  // Keyboard shortcuts during Geo Preview of brand-new countries
  useEffect(() => {
    if (phase !== 'preview') return;
    const onKey = (e: KeyboardEvent) => {
      if (hasBlockingOverlay()) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (isTextInputTarget(e.target)) return;

      const activeCountry = previewCountries[previewIndex];
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (previewIndex >= previewCountries.length - 1) {
          onPreviewFinish();
        } else {
          onPreviewNext();
        }
      } else if ((e.key === 'Enter' || e.key === ' ') && !isInteractiveControlTarget(e.target)) {
        e.preventDefault();
        if (previewIndex >= previewCountries.length - 1) {
          onPreviewFinish();
        } else {
          onPreviewNext();
        }
      } else if (e.key === 'ArrowLeft' && previewIndex > 0) {
        e.preventDefault();
        onPreviewPrev();
      } else if (e.code === 'KeyK' && activeCountry) {
        e.preventDefault();
        onPreviewMarkKnown(activeCountry);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onExitSession();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    phase,
    previewCountries,
    previewIndex,
    onPreviewPrev,
    onPreviewNext,
    onPreviewMarkKnown,
    onPreviewFinish,
    onExitSession,
  ]);

  // Keyboard shortcuts during Anki Study & 1-4 Rating
  useEffect(() => {
    if (phase !== 'study') return;

    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing || hasBlockingOverlay()) return;
      const inInput = isTextInputTarget(e.target);
      const inInteractive = isInteractiveControlTarget(e.target);

      // Undo (Ctrl/Cmd+Z or bare Z when not typing in input)
      if ((e.metaKey || e.ctrlKey) && e.code === 'KeyZ' && canUndoLastRating) {
        e.preventDefault();
        onUndoLastRating();
        return;
      }

      if (awaitingRating) {
        if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
        if (isCram) {
          if (e.key === '1') {
            e.preventDefault();
            onCramContinue(true);
          } else if (e.key === '2' || e.key === '3') {
            e.preventDefault();
            onCramContinue(wasCorrect === false);
          } else if ((e.key === 'Enter' || e.key === ' ') && !inInteractive) {
            e.preventDefault();
            onCramContinue(wasCorrect === false);
          }
          return;
        }
        if (e.key === '1') {
          e.preventDefault();
          onCommitRating(1);
        } else if (e.key === '2') {
          e.preventDefault();
          onCommitRating(2);
        } else if (e.key === '3') {
          e.preventDefault();
          onCommitRating(3);
        } else if (e.key === '4') {
          e.preventDefault();
          onCommitRating(4);
        } else if ((e.key === 'Enter' || e.key === ' ') && !inInteractive) {
          e.preventDefault();
          onCommitRating(suggestedRating);
        } else if (e.code === 'KeyZ' && !inInput && canUndoLastRating) {
          e.preventDefault();
          onUndoLastRating();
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
          onShowAnswer();
          return;
        }
      }

      if (e.altKey && !e.metaKey && !e.ctrlKey) {
        if (e.code === 'KeyC' && isTypingMode) {
          e.preventDefault();
          onRecenterTarget();
        } else if (e.code === 'KeyB' && !isCram) {
          e.preventDefault();
          onBuryCurrentCard();
        }
        return;
      }

      if (!inInput && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) {
        if (e.key === ' ' && !inInteractive) {
          if (!isTypingMode) {
            e.preventDefault();
            onShowAnswer();
          }
        } else if (e.code === 'KeyB' && !isCram) {
          e.preventDefault();
          onBuryCurrentCard();
        } else if (e.code === 'KeyZ' && canUndoLastRating) {
          e.preventDefault();
          onUndoLastRating();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    phase,
    awaitingRating,
    isCram,
    wasCorrect,
    suggestedRating,
    hintLevel,
    isTypingMode,
    canUndoLastRating,
    onCommitRating,
    onCramContinue,
    onUndoLastRating,
    onRequestHint,
    onShowAnswer,
    onRecenterTarget,
    onBuryCurrentCard,
  ]);

  const suggestions = useMemo(() => {
    if (
      !typingAutocomplete ||
      phase !== 'study' ||
      !isTypingMode ||
      !showSuggestions ||
      awaitingRating
    ) {
      return [];
    }
    const norm = normalizeGeoText(inputValue);
    if (norm.length < 2) return [];
    const buckets: [{ label: string; sub: string }[], { label: string; sub: string }[], { label: string; sub: string }[]] = [
      [],
      [],
      [],
    ];
    const seen = new Set<string>();
    const searchPool = pool.length >= 10 ? pool : COUNTRIES;
    for (const c of searchPool) {
      const label = learnTrack === 'capitals' ? c.capital : c.name;
      const key = normalizeGeoText(label);
      if (seen.has(key)) continue;
      const rank = rankSuggestionMatch(norm, label, learnTrack !== 'capitals' ? c.aliases : undefined);
      if (rank !== null) {
        seen.add(key);
        buckets[rank].push({ label, sub: c.subregion });
      }
    }
    return [...buckets[0], ...buckets[1], ...buckets[2]].slice(0, 6);
  }, [
    typingAutocomplete,
    phase,
    isTypingMode,
    showSuggestions,
    awaitingRating,
    inputValue,
    pool,
    learnTrack,
  ]);

  const handleIdentifySubmit = (val?: string) => {
    if (awaitingRating) {
      if (isCram) onCramContinue(wasCorrect === false);
      else onCommitRating(suggestedRating);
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

  // ==================== PHASE 1: ANKI DECK HUB ====================
  if (phase === 'hub') {
    return (
      <LearnHub
        pool={pool}
        selection={selection}
        selectionLabel={selectionLabel}
        srsStore={srsStore}
        learnTrack={learnTrack}
        onLearnTrackChange={onLearnTrackChange}
        studyStreak={studyStreak}
        nowMs={nowMs}
        recallStyle={recallStyle}
        onRecallStyleChange={onRecallStyleChange}
        dailyNewLimit={dailyNewLimit}
        onDailyNewLimitChange={onDailyNewLimitChange}
        burySiblings={burySiblings}
        onBurySiblingsChange={onBurySiblingsChange}
        typingAutocomplete={typingAutocomplete}
        onTypingAutocompleteChange={onTypingAutocompleteChange}
        drillFilter={drillFilter}
        onDrillFilterChange={onDrillFilterChange}
        onStartAnkiStudy={onStartAnkiStudy}
        onAddExtraNewToday={onAddExtraNewToday}
        onStartCramKnown={onStartCramKnown}
        onStartTroubleSpots={onStartTroubleSpots}
        onPreviewCluster={onPreviewCluster}
        onUnsuspendAll={onUnsuspendAll}
        onResetSrs={onResetSrs}
      />
    );
  }

  // ==================== PHASE 2: NEW-COUNTRY GEO PREVIEW ====================
  if (phase === 'preview') {
    const country = previewCountries[previewIndex];
    if (!country) return null;
    const stats = COUNTRY_STATS_BY_ISO2[country.iso2.toUpperCase()];
    const nearby = getNearbyCountries(country, dataset, 3);
    const pct =
      previewCountries.length > 0 ? ((previewIndex + 1) / previewCountries.length) * 100 : 0;
    const isLast = previewIndex >= previewCountries.length - 1;

    return (
      <>
        <div className="prompt-stack">
          <div className="prompt-card glass-panel hud-interactive">
            <div className="prompt-meta-row">
              <span className="prompt-kicker">
                <BookOpen size={13} /> New Card Preview · {sessionTitle}
              </span>
              <div className="stat-pills">
                <span className="stat-pill tier-pill tier-new">New</span>
                <span className="stat-pill">
                  {previewIndex + 1}/{previewCountries.length}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ padding: 3 }}
                  onClick={onExitSession}
                  title="Back to Deck"
                  aria-label="Exit preview"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            <div className="prompt-main-row">
              <div className="prompt-target-wrap">
                <CountryFlag
                  iso2={country.iso2}
                  size={learnTrack === 'flags' ? 'hero' : 'lg'}
                />
                <div>
                  <h1 className="prompt-target-text">{country.name}</h1>
                  <div className="prompt-subtext">
                    Capital: <strong style={{ color: 'var(--text-gold-soft)' }}>{country.capital}</strong>
                    {stats?.population ? ` · Pop ${formatPopulation(stats.population)}` : ''}
                    {` · ${country.subregion}`}
                  </div>
                </div>
              </div>

              <div className="prompt-actions">
                {previewIndex > 0 && (
                  <button
                    type="button"
                    className="btn"
                    onClick={onPreviewPrev}
                    title="Previous country"
                    aria-label="Previous country"
                  >
                    <ArrowLeft size={14} />
                  </button>
                )}
                <button
                  type="button"
                  className="btn"
                  onClick={() => onPreviewMarkKnown(country)}
                  title="I already know this cold — graduate as Easy (K)"
                >
                  <Check size={14} />
                  <span>Know it</span>
                  <kbd className="kbd-hint">K</kbd>
                </button>
                {isLast ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onPreviewFinish}
                    title="Start Recall (Space / Enter)"
                  >
                    <span>Start Recall</span>
                    <ArrowRight size={14} />
                    <kbd className="kbd-hint dark">Space</kbd>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onPreviewNext}
                    title="Next new country (Space / ->)"
                  >
                    <span>Next</span>
                    <ArrowRight size={14} />
                    <kbd className="kbd-hint dark">Space</kbd>
                  </button>
                )}
              </div>
            </div>

            {nearby.length > 0 && (
              <div className="hint-strip">
                <span className="hint-pill">Near: {nearby.map((n) => n.name).join(', ')}</span>
                {stats?.landlocked !== undefined && (
                  <span className="hint-pill">{stats.landlocked ? 'Landlocked' : 'Coastal'}</span>
                )}
              </div>
            )}

            <div className="thin-progress-track">
              <div className="thin-progress-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
        <LearnWikiAside
          country={country}
          prefetchNextCountry={previewCountries[previewIndex + 1] ?? null}
        />
      </>
    );
  }

  // ==================== PHASE 3: ANKI ACTIVE RECALL + 1-4 RATING ====================
  if (phase === 'study' && activeItem && currentTarget) {
    const card: SrsCard = activeItem.card;
    const isLeech = isCardLeech(card);

    const hints: string[] = [];
    if (hintLevel >= 1) {
      if (learnTrack === 'capitals' && isTypingMode) {
        hints.push(
          `Starts with "${currentTarget.capital[0]}" (${currentTarget.capital.length} chars)`,
        );
      } else {
        hints.push(`Region: ${currentTarget.subregion} (${currentTarget.continent})`);
      }
    }
    if (hintLevel >= 2) {
      if (learnTrack === 'capitals' && isTypingMode) {
        const reveal = currentTarget.capital
          .split(' ')
          .map((w) =>
            w.length <= 2 ? w : `${w.slice(0, 2)}${'•'.repeat(Math.max(1, w.length - 2))}`,
          )
          .join(' ');
        hints.push(`Pattern: ${reveal}`);
      } else if (learnTrack === 'capitals' && !isTypingMode) {
        hints.push(`Country: ${currentTarget.name}`);
      } else {
        hints.push(`Capital: ${currentTarget.capital}`);
        if (isTypingMode) hints.push(`Starts with "${currentTarget.name[0]}"`);
      }
    }

    const showHeroFlag = learnTrack === 'flags';
    const showNormalFlag =
      !showHeroFlag &&
      (learnTrack === 'capitals'
        ? isTypingMode || awaitingRating
        : !isTypingMode || awaitingRating);

    const promptHeading =
      learnTrack === 'capitals'
        ? isTypingMode
          ? currentTarget.name
          : currentTarget.capital
        : learnTrack === 'flags'
          ? awaitingRating
            ? currentTarget.name
            : isTypingMode
              ? 'Name the country for this flag'
              : 'Find this flag on the globe'
          : !isTypingMode
            ? currentTarget.name
            : awaitingRating
              ? currentTarget.name
              : 'Name this highlighted country';

    const promptSub =
      learnTrack === 'capitals'
        ? isTypingMode
          ? awaitingRating
            ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
            : `Type the capital city of ${currentTarget.name}`
          : awaitingRating
            ? `Capital of ${currentTarget.name} · ${currentTarget.subregion}`
            : 'Click the country with this capital on the globe'
        : learnTrack === 'flags'
          ? awaitingRating
            ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
            : isTypingMode
              ? 'Type the country name below'
              : 'Click the country with this flag on the globe'
          : !isTypingMode
            ? awaitingRating
              ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
              : 'Click this country on the globe'
            : awaitingRating
              ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
              : 'Start typing anywhere to answer';

    const cramCleared = Math.max(0, cramTotalCount - cramRemainingCount);
    const cramPct = cramTotalCount > 0 ? Math.min(100, (cramCleared / cramTotalCount) * 100) : 100;

    return (
      <>
        <div className="prompt-stack">
          <div className="prompt-card glass-panel hud-interactive">
            <div className="prompt-meta-row">
              <span className="prompt-kicker">
                {isCram ? (
                  <Layers size={13} />
                ) : learnTrack === 'capitals' ? (
                  <Landmark size={13} />
                ) : learnTrack === 'flags' ? (
                  <Flag size={13} />
                ) : isTypingMode ? (
                  <Eye size={13} />
                ) : (
                  <Crosshair size={13} />
                )}
                <span>
                  {isCram
                    ? `${sessionKind === 'trouble' ? 'Trouble Study' : 'Cram'} · ${sessionTitle}`
                    : `${sessionTitle} · ${directionShortLabel(learnTrack, activeDirection)}`}
                </span>
                {isCram ? (
                  <span className="endless-reason-tag reason-reinforce">FSRS Unchanged</span>
                ) : (
                  <>
                    <span
                      className={`endless-reason-tag ${
                        activeItem.queueKind === 'new'
                          ? 'reason-new'
                          : activeItem.queueKind === 'learning'
                            ? 'reason-retry'
                            : 'reason-due'
                      }`}
                    >
                      {activeItem.isLearnAhead
                        ? 'Learn-Ahead'
                        : card.state === 'relearning'
                          ? 'Relearning'
                          : activeItem.queueKind === 'new'
                            ? 'New'
                            : activeItem.queueKind === 'learning'
                              ? 'Learning'
                              : 'Review'}
                    </span>
                    {isLeech && (
                      <span className="leech-tag" title={`${card.lapses} lapses — review facts to anchor memory`}>
                        <AlertTriangle size={10} /> Leech
                      </span>
                    )}
                  </>
                )}
              </span>

              <div className="stat-pills">
                {isCram ? (
                  <span className="stat-pill emerald">
                    {cramCleared}/{cramTotalCount}
                  </span>
                ) : (
                  <span
                    className="anki-inline-counters"
                    title="Remaining today: New · Learning · Review"
                  >
                    <span className={`aic new ${activeItem.queueKind === 'new' ? 'active' : ''}`}>
                      {liveQueueCounts.newCount}
                    </span>
                    <span className="aic-sep">+</span>
                    <span
                      className={`aic learning ${activeItem.queueKind === 'learning' ? 'active' : ''}`}
                    >
                      {liveQueueCounts.learningCount}
                    </span>
                    <span className="aic-sep">+</span>
                    <span
                      className={`aic review ${activeItem.queueKind === 'review' ? 'active' : ''}`}
                    >
                      {liveQueueCounts.reviewCount}
                    </span>
                  </span>
                )}

                {canUndoLastRating && !isCram && (
                  <button
                    type="button"
                    className="btn btn-ghost hud-mini-icon-btn"
                    onClick={onUndoLastRating}
                    title="Undo last rating (Z / Ctrl+Z)"
                    aria-label="Undo last rating"
                  >
                    <Undo2 size={13} />
                  </button>
                )}

                {!isCram && !awaitingRating && (
                  <>
                    <button
                      type="button"
                      className="btn btn-ghost hud-mini-icon-btn"
                      onClick={onBuryCurrentCard}
                      title="Bury card until tomorrow (B)"
                      aria-label="Bury card until tomorrow"
                    >
                      <EyeOff size={13} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost hud-mini-icon-btn"
                      onClick={onSuspendCurrentCard}
                      title="Suspend card (exclude from future reviews)"
                      aria-label="Suspend card"
                    >
                      <Ban size={13} />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  className="btn btn-ghost hud-mini-icon-btn"
                  onClick={onExitSession}
                  title="Finish & view session summary"
                  aria-label="Exit study session"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            <div className="prompt-main-row">
              <div className="prompt-target-wrap">
                {showHeroFlag && <CountryFlag iso2={currentTarget.iso2} size="hero" />}
                {showNormalFlag && <CountryFlag iso2={currentTarget.iso2} size="lg" />}
                <div>
                  <h1 className="prompt-target-text">{promptHeading}</h1>
                  <div className="prompt-subtext">
                    {promptSub}
                    {!isTypingMode && !awaitingRating && (
                      <>
                        {' · '}
                        <span
                          className="strike-dots"
                          title={`${maxAttempts - attemptsUsed} attempts left`}
                        >
                          {Array.from({ length: maxAttempts }).map((_, i) => (
                            <span
                              key={i}
                              className={`strike-dot ${i < attemptsUsed ? 'used' : ''}`}
                            />
                          ))}
                        </span>
                      </>
                    )}
                    {awaitingRating && lastResponseMs !== null && (
                      <span className="response-time-pill">
                        {(lastResponseMs / 1000).toFixed(1)}s
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="prompt-actions">
                {isTypingMode && learnTrack !== 'flags' && (
                  <button
                    type="button"
                    className="btn"
                    onClick={onRecenterTarget}
                    title="Re-center globe on highlighted country (Alt+C)"
                    aria-label="Re-center globe on highlighted country"
                  >
                    <LocateFixed size={14} />
                  </button>
                )}

                {!awaitingRating && (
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
                      className="btn"
                      onClick={onShowAnswer}
                      title={
                        isTypingMode ? 'Show Answer (Shift+Enter)' : 'Show Answer (Shift+Enter / Space)'
                      }
                    >
                      <SkipForward size={14} />
                      <span>Show Answer</span>
                      <kbd className="kbd-hint">⇧↵</kbd>
                    </button>
                  </>
                )}
              </div>
            </div>

            {hints.length > 0 && !awaitingRating && (
              <div className="hint-strip">
                {hints.map((h) => (
                  <span key={h} className="hint-pill">
                    {h}
                  </span>
                ))}
              </div>
            )}

            {/* Anki 1-4 Rating Bar (or Cram Continue Bar) */}
            {awaitingRating && !isCram && (
              <div className="anki-rating-section">
                <div className="anki-rating-header">
                  <span>Rate your recall</span>
                  <span className="anki-rating-hint">
                    Press <kbd className="kbd-hint">Space</kbd> for suggested ·{' '}
                    <kbd className="kbd-hint">1</kbd>–<kbd className="kbd-hint">4</kbd> to override
                  </span>
                </div>
                <div className="anki-rating-grid" role="group" aria-label="Anki recall rating">
                  {ratingPreviews.map((prev) => {
                    const isSuggested = prev.rating === suggestedRating;
                    return (
                      <button
                        key={prev.rating}
                        type="button"
                        className={`anki-rate-btn ${RATING_CLASSES[prev.rating]} ${isSuggested ? 'suggested' : ''}`}
                        onClick={() => onCommitRating(prev.rating)}
                      >
                        <span className="anki-rate-top">
                          <kbd className="anki-rate-key">{prev.rating}</kbd>
                          <span className="anki-rate-label">{prev.label}</span>
                        </span>
                        <span className="anki-rate-interval">{prev.intervalText}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {awaitingRating && isCram && (
              <div className="anki-cram-actions">
                <button
                  type="button"
                  className={`btn ${wasCorrect === false ? 'btn-danger-soft' : ''}`}
                  onClick={() => onCramContinue(true)}
                >
                  <span>Practice Again</span>
                  <kbd className="kbd-hint">1</kbd>
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onCramContinue(false)}
                >
                  <span>Got It · Next</span>
                  <ArrowRight size={14} />
                  <kbd className="kbd-hint dark">Space</kbd>
                </button>
              </div>
            )}

            {isCram && (
              <div className="thin-progress-track">
                <div className="thin-progress-fill" style={{ width: `${cramPct}%` }} />
              </div>
            )}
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

        {/* Side Wikipedia & Fun Fact Panel when missed OR when card is a Leech */}
        {awaitingRating && (wasCorrect === false || isLeech) && (
          <LearnWikiAside country={currentTarget} />
        )}

        {/* Bottom Typing Dock for Identify / Type Capital / Name Flag */}
        {isTypingMode && !awaitingRating && (
          <div className="bottom-dock">
            {suggestions.length > 0 && (
              <div
                className="suggestions-list glass-panel hud-interactive"
                role="listbox"
                aria-label="Answer suggestions"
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
                      handleIdentifySubmit(sug.label);
                    }}
                  >
                    <span>{sug.label}</span>
                    <span className="suggestion-sub">{sug.sub}</span>
                  </button>
                ))}
              </div>
            )}

            <form
              className={`input-dock-card glass-panel hud-interactive ${shake ? 'shake' : ''}`}
              onSubmit={(e) => {
                e.preventDefault();
                if (suggestions.length > 0 && suggestions[selectedSugIdx]) {
                  handleIdentifySubmit(suggestions[selectedSugIdx].label);
                } else {
                  handleIdentifySubmit();
                }
              }}
            >
              <input
                ref={inputRef}
                type="text"
                className="geo-input"
                value={inputValue}
                disabled={awaitingRating}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setSelectedSugIdx(0);
                }}
                onFocus={() => {
                  if (blurTimerRef.current !== null) {
                    window.clearTimeout(blurTimerRef.current);
                    blurTimerRef.current = null;
                  }
                  if (typingAutocomplete) setShowSuggestions(true);
                }}
                onBlur={() => {
                  if (blurTimerRef.current !== null) {
                    window.clearTimeout(blurTimerRef.current);
                  }
                  blurTimerRef.current = window.setTimeout(() => {
                    blurTimerRef.current = null;
                    setShowSuggestions(false);
                  }, 140);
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
                  learnTrack === 'capitals'
                    ? `Capital of ${currentTarget.name}`
                    : 'Country name'
                }
                placeholder={
                  learnTrack === 'capitals'
                    ? `Type the capital of ${currentTarget.name}…`
                    : learnTrack === 'flags'
                      ? 'Type the country for this flag…'
                      : 'Type the highlighted country…'
                }
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                enterKeyHint="go"
                spellCheck={false}
              />
              {inputValue.length > 0 && !awaitingRating && (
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
                type="submit"
                className="btn btn-primary"
                onPointerDown={(e) => e.preventDefault()}
              >
                Check
              </button>
            </form>
          </div>
        )}
      </>
    );
  }

  // ==================== PHASE 4: SESSION COMPLETE ====================
  const totalPracticed = sessionSummary.length;
  const retainedCount = sessionSummary.filter((s) => s.firstRating >= 2).length;
  const retentionPct =
    totalPracticed > 0 ? Math.round((retainedCount / totalPracticed) * 100) : 100;
  const ratingCounts = {
    1: sessionSummary.filter((s) => s.lastRating === 1).length,
    2: sessionSummary.filter((s) => s.lastRating === 2).length,
    3: sessionSummary.filter((s) => s.lastRating === 3).length,
    4: sessionSummary.filter((s) => s.lastRating === 4).length,
  };

  return (
    <aside className="summary-panel glass-panel hud-interactive" aria-label="Study session summary">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="brand-mark" style={{ width: 34, height: 34 }}>
          <Sparkles size={18} />
        </div>
        <div>
          <h2 className="summary-title">
            {isCram
              ? sessionKind === 'trouble'
                ? 'Trouble Drill Complete'
                : 'Cram Session Complete'
              : deckCounts.totalActionable === 0
                ? 'All Caught Up Today!'
                : 'Study Session Paused'}
          </h2>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
            {sessionTitle}
            {isCram ? ' · FSRS schedules unchanged' : ''}
          </div>
        </div>
      </div>

      <div className="summary-metrics">
        <div className="metric-box">
          <span className="metric-value" style={{ color: 'var(--accent-emerald)' }}>
            {retentionPct}%
          </span>
          <span className="metric-label">Retention</span>
        </div>
        <div className="metric-box">
          <span className="metric-value" style={{ color: 'var(--accent-familiar)' }}>
            {totalPracticed}
          </span>
          <span className="metric-label">Cards</span>
        </div>
        <div className="metric-box">
          <span className="metric-value" style={{ color: 'var(--accent-gold)' }}>
            {poolStats.masteredCount}/{poolStats.total}
          </span>
          <span className="metric-label">Mature</span>
        </div>
      </div>

      {!isCram && totalPracticed > 0 && (
        <div className="anki-summary-ratings">
          <span className="asr-pill again">Again {ratingCounts[1]}</span>
          <span className="asr-pill hard">Hard {ratingCounts[2]}</span>
          <span className="asr-pill good">Good {ratingCounts[3]}</span>
          <span className="asr-pill easy">Easy {ratingCounts[4]}</span>
        </div>
      )}

      {sessionSummary.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className="lists-section-label">
            <Clock size={12} /> {isCram ? 'Cards Practiced' : 'Updated FSRS-5 Schedule'}
          </div>
          <div className="summary-missed-list">
            {sessionSummary.map((item) => {
              const card = srsStore.cards[item.cardId];
              const tier = getCardMasteryTier(card);
              const nextDueLabel = card && card.state !== 'new'
                ? formatTimeUntilReview(card.dueAt, nowMs)
                : 'New';
              return (
                <button
                  key={item.cardId}
                  type="button"
                  className={`learn-summary-row tier-${tier}`}
                  onClick={() => onFlyToCountry(item.country.id)}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                    <CountryFlag iso2={item.country.iso2} size="xs" />
                    <strong
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.country.name}
                    </strong>
                    <span className="dir-chip">
                      {directionShortLabel(learnTrack, item.direction)}
                    </span>
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      flexShrink: 0,
                      fontSize: 11.5,
                    }}
                  >
                    <span className={`try-badge tier-badge-${tier}`}>{TIER_LABELS[tier]}</span>
                    <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                      {nextDueLabel}
                    </span>
                    <MapPin size={12} color="var(--text-muted)" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="summary-actions">
        {deckCounts.totalActionable > 0 && (
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: '1 1 100%' }}
            onClick={() => onStartAnkiStudy()}
          >
            <Play size={15} />
            <span>Continue Studying ({deckCounts.totalActionable} left)</span>
          </button>
        )}
        {deckCounts.totalActionable === 0 && deckCounts.newUnseenTotal > 0 && (
          <button
            type="button"
            className="btn btn-amber-soft"
            style={{ flex: '1 1 100%' }}
            onClick={() => {
              onAddExtraNewToday(5);
              onStartAnkiStudy();
            }}
          >
            <Plus size={15} />
            <span>Unlock &amp; Study +5 More New Cards</span>
          </button>
        )}
        <button type="button" className="btn" style={{ flex: '1 1 100%' }} onClick={onExitSession}>
          <RotateCcw size={14} />
          <span>Back to Deck</span>
        </button>
      </div>
    </aside>
  );
}

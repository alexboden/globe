import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Crosshair,
  Eye,
  Flag,
  Infinity as InfinityIcon,
  Landmark,
  Lightbulb,
  LocateFixed,
  MapPin,
  Play,
  RotateCcw,
  Shuffle,
  SkipForward,
  Sparkles,
  Target,
  X,
  XCircle,
} from 'lucide-react';
import { COUNTRIES, normalizeGeoText, type CountryMeta } from '../data/countries';
import { formatPopulation } from '../data/countryInfo';
import { COUNTRY_STATS_BY_ISO2 } from '../data/countryStats';
import {
  formatTimeUntilReview,
  getLearnedCountriesByFilter,
  getMasteryTier,
  getNearbyCountries,
  getSrsPoolStats,
  type DrillFilter,
  type EndlessPickReason,
  type LearnBatchSize,
  type LearnRecallStyle,
  type LearnTrack,
  type MasteryTier,
  type SrsStore,
  type StudyStreakSummary,
  type SubregionCluster,
} from '../game/srs';
import type { FeedbackMessage, PoolSelection } from '../game/types';
import type { WorldGeoDataset } from '../globe/geoData';
import { isCoarsePointer } from '../utils/browser';
import { useTypeToFocus } from '../utils/useTypeToFocus';
import { CountryFlag } from './CountryFlag';
import { LearnHub } from './learn/LearnHub';
import { LearnWikiAside } from './learn/LearnWikiAside';

export type LearnPhase = 'hub' | 'tour' | 'practice' | 'complete';

export interface LearnSessionSummaryItem {
  country: CountryMeta;
  firstPassClean: boolean;
  requeuedCount: number;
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
  batchSize: LearnBatchSize;
  onBatchSizeChange: (size: LearnBatchSize) => void;
  snowballMix: boolean;
  onSnowballMixChange: (enabled: boolean) => void;
  drillFilter: DrillFilter;
  onDrillFilterChange: (filter: DrillFilter) => void;
  // Session metadata
  sessionTitle: string;
  sessionKind: 'lesson' | 'snowball' | 'review' | 'drill' | 'endless';
  // Tour state
  tourCountries: CountryMeta[];
  tourIndex: number;
  snowballMixCount: number;
  onTourPrev: () => void;
  onTourNext: () => void;
  onTourMarkKnown: (country: CountryMeta) => void;
  onTourStartPractice: (includeKnownMix: boolean) => void;
  // Endless stream state
  endlessIntroCountry: CountryMeta | null;
  endlessReason: EndlessPickReason | null;
  endlessNewCount: number;
  onStartSmartEndless: () => void;
  onEndlessIntroContinue: () => void;
  onEndlessIntroMarkKnown: (country: CountryMeta) => void;
  onFinishEndless: () => void;
  // Practice state
  activeStepMode: 'pinpoint' | 'identify';
  currentTarget: CountryMeta | null;
  clearedCount: number;
  totalBatchCount: number;
  isRequeuedItem: boolean;
  attemptsUsed: number;
  maxAttempts: number;
  hintLevel: number;
  awaitingNext: boolean;
  wasCorrect: boolean | null;
  feedback: FeedbackMessage | null;
  onSubmitText: (value: string) => boolean;
  onRequestHint: () => void;
  onRevealOrSkip: () => void;
  onNextPracticeItem: () => void;
  onRecenterTarget: () => void;
  // Summary state
  sessionSummary: LearnSessionSummaryItem[];
  // Hub & navigation actions
  onStartNextLesson: (cluster?: SubregionCluster) => void;
  onStartDueReview: (cluster?: SubregionCluster) => void;
  onStartDrillKnown: (filter?: DrillFilter) => void;
  onStartTroubleSpots: (countries: CountryMeta[]) => void;
  onPreviewCluster: (cluster: SubregionCluster) => void;
  onExitSession: () => void;
  onFlyToCountry: (countryId: string) => void;
  onResetSrs: () => void;
}

const TIER_LABELS: Record<MasteryTier, string> = {
  new: 'New',
  learning: 'Learning',
  familiar: 'Familiar',
  mastered: 'Mastered',
};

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
  batchSize,
  onBatchSizeChange,
  snowballMix,
  onSnowballMixChange,
  drillFilter,
  onDrillFilterChange,
  sessionTitle,
  sessionKind,
  tourCountries,
  tourIndex,
  snowballMixCount,
  onTourPrev,
  onTourNext,
  onTourMarkKnown,
  onTourStartPractice,
  endlessIntroCountry,
  endlessReason,
  endlessNewCount,
  onStartSmartEndless,
  onEndlessIntroContinue,
  onEndlessIntroMarkKnown,
  onFinishEndless,
  activeStepMode,
  currentTarget,
  clearedCount,
  totalBatchCount,
  isRequeuedItem,
  attemptsUsed,
  maxAttempts,
  hintLevel,
  awaitingNext,
  wasCorrect,
  feedback,
  onSubmitText,
  onRequestHint,
  onRevealOrSkip,
  onNextPracticeItem,
  onRecenterTarget,
  sessionSummary,
  onStartNextLesson,
  onStartDueReview,
  onStartDrillKnown,
  onStartTroubleSpots,
  onPreviewCluster,
  onExitSession,
  onFlyToCountry,
  onResetSrs,
}: LearnHudProps) {
  const [inputValue, setInputValue] = useState('');
  const [shake, setShake] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSugIdx, setSelectedSugIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const poolStats = useMemo(() => getSrsPoolStats(pool, srsStore, nowMs), [pool, srsStore, nowMs]);
  const learnedTotalCount =
    poolStats.learningCount + poolStats.familiarCount + poolStats.masteredCount;

  const drillMatchesCount = useMemo(
    () => getLearnedCountriesByFilter(pool, srsStore, drillFilter, nowMs).length,
    [pool, srsStore, drillFilter, nowMs],
  );

  const effectiveNewBatchCount = useMemo(() => {
    if (poolStats.newCount === 0) {
      return batchSize === 'all' ? poolStats.total : Math.min(batchSize, poolStats.total);
    }
    if (batchSize === 'all') return Math.min(20, poolStats.newCount);
    return Math.min(batchSize, poolStats.newCount);
  }, [batchSize, poolStats.newCount, poolStats.total]);

  const effectiveDrillCount =
    batchSize === 'all' ? drillMatchesCount : Math.min(batchSize, drillMatchesCount);

  // Reset typing input & focus when practice target changes (skip focus on touch devices)
  useEffect(() => {
    setInputValue('');
    setSelectedSugIdx(0);
    if (
      phase === 'practice' &&
      !endlessIntroCountry &&
      activeStepMode === 'identify' &&
      !awaitingNext &&
      !isCoarsePointer()
    ) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 35);
      return () => window.clearTimeout(id);
    }
  }, [phase, endlessIntroCountry, activeStepMode, currentTarget?.id, awaitingNext, clearedCount]);

  useTypeToFocus({
    enabled:
      phase === 'practice' &&
      !endlessIntroCountry &&
      activeStepMode === 'identify' &&
      !awaitingNext,
    inputRef,
    onChar: (ch) => {
      setInputValue((prev) => prev + ch);
      setSelectedSugIdx(0);
      setShowSuggestions(true);
    },
    onBackspace: () => {
      setInputValue((prev) => prev.slice(0, -1));
      setSelectedSugIdx(0);
    },
  });

  // Keyboard shortcuts during Guided Tour & Endless New-Country Intro
  useEffect(() => {
    const isTour = phase === 'tour';
    const isEndlessIntro = phase === 'practice' && Boolean(endlessIntroCountry);
    if (!isTour && !isEndlessIntro) return;

    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('.modal-backdrop')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (isEndlessIntro && endlessIntroCountry) {
        if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onEndlessIntroContinue();
        } else if (e.code === 'KeyK') {
          e.preventDefault();
          onEndlessIntroMarkKnown(endlessIntroCountry);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          onFinishEndless();
        }
        return;
      }

      const activeTourCountry = tourCountries[tourIndex];
      if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (tourIndex >= tourCountries.length - 1) {
          onTourStartPractice(snowballMix && snowballMixCount > 0);
        } else {
          onTourNext();
        }
      } else if (e.key === 'ArrowLeft' && tourIndex > 0) {
        e.preventDefault();
        onTourPrev();
      } else if (e.code === 'KeyK' && activeTourCountry) {
        e.preventDefault();
        onTourMarkKnown(activeTourCountry);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onExitSession();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    phase,
    endlessIntroCountry,
    tourIndex,
    tourCountries,
    snowballMix,
    snowballMixCount,
    onTourNext,
    onTourPrev,
    onTourMarkKnown,
    onTourStartPractice,
    onEndlessIntroContinue,
    onEndlessIntroMarkKnown,
    onFinishEndless,
    onExitSession,
  ]);

  // Keyboard shortcuts during Active Recall / Review Practice
  useEffect(() => {
    if (phase !== 'practice' || endlessIntroCountry) return;

    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('.modal-backdrop')) return;
      const inInput =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement;

      if (awaitingNext) {
        if (e.key === 'Enter' || (e.key === ' ' && !inInput)) {
          e.preventDefault();
          onNextPracticeItem();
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
        } else if (e.code === 'KeyC' && activeStepMode === 'identify') {
          e.preventDefault();
          onRecenterTarget();
        }
        return;
      }

      if (activeStepMode === 'pinpoint' && !inInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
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
    phase,
    endlessIntroCountry,
    awaitingNext,
    activeStepMode,
    hintLevel,
    onNextPracticeItem,
    onRequestHint,
    onRevealOrSkip,
    onRecenterTarget,
  ]);

  const suggestions = useMemo(() => {
    if (phase !== 'practice' || activeStepMode !== 'identify' || !showSuggestions || awaitingNext) {
      return [];
    }
    const norm = normalizeGeoText(inputValue);
    if (norm.length < 1) return [];
    const list: { label: string; sub: string }[] = [];
    const seen = new Set<string>();
    const searchPool = pool.length >= 10 ? pool : COUNTRIES;
    for (const c of searchPool) {
      const label = learnTrack === 'capitals' ? c.capital : c.name;
      const key = normalizeGeoText(label);
      if (seen.has(key)) continue;
      if (
        key.includes(norm) ||
        (learnTrack !== 'capitals' &&
          (c.aliases ?? []).some((a) => normalizeGeoText(a).includes(norm)))
      ) {
        seen.add(key);
        list.push({ label, sub: c.subregion });
      }
      if (list.length >= 6) break;
    }
    return list;
  }, [phase, activeStepMode, showSuggestions, awaitingNext, inputValue, pool, learnTrack]);

  const handleIdentifySubmit = (val?: string) => {
    if (awaitingNext) {
      onNextPracticeItem();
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

  // ==================== PHASE 1: LEARN HUB ====================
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
        batchSize={batchSize}
        onBatchSizeChange={onBatchSizeChange}
        snowballMix={snowballMix}
        onSnowballMixChange={onSnowballMixChange}
        drillFilter={drillFilter}
        onDrillFilterChange={onDrillFilterChange}
        onStartSmartEndless={onStartSmartEndless}
        onStartNextLesson={onStartNextLesson}
        onStartDueReview={onStartDueReview}
        onStartDrillKnown={onStartDrillKnown}
        onStartTroubleSpots={onStartTroubleSpots}
        onPreviewCluster={onPreviewCluster}
        onResetSrs={onResetSrs}
      />
    );
  }

  // ==================== PHASE 2: GUIDED TOUR ====================
  if (phase === 'tour') {
    const country = tourCountries[tourIndex];
    if (!country) return null;
    const stats = COUNTRY_STATS_BY_ISO2[country.iso2.toUpperCase()];
    const nearby = getNearbyCountries(country, dataset, 3);
    const card = srsStore.cards[country.id];
    const tier = getMasteryTier(card);
    const pct = tourCountries.length > 0 ? ((tourIndex + 1) / tourCountries.length) * 100 : 0;
    const isLast = tourIndex >= tourCountries.length - 1;

    return (
      <>
        <div className="prompt-stack">
          <div className="prompt-card glass-panel hud-interactive">
            <div className="prompt-meta-row">
              <span className="prompt-kicker">
                <BookOpen size={13} /> Guided Tour · {sessionTitle}
              </span>
              <div className="stat-pills">
                <span className={`stat-pill tier-pill tier-${tier}`}>{TIER_LABELS[tier]}</span>
                <span className="stat-pill">
                  {tourIndex + 1}/{tourCountries.length}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ padding: 3 }}
                  onClick={onExitSession}
                  title="Back to Roadmap"
                  aria-label="Exit guided tour"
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
                {tourIndex > 0 && (
                  <button
                    type="button"
                    className="btn"
                    onClick={onTourPrev}
                    title="Previous country"
                    aria-label="Previous country"
                  >
                    <ArrowLeft size={14} />
                  </button>
                )}
                <button
                  type="button"
                  className="btn"
                  onClick={() => onTourMarkKnown(country)}
                  title="I already know this card — schedule it 3 days out (K)"
                >
                  <Check size={14} />
                  <span>Know it</span>
                  <kbd className="kbd-hint">K</kbd>
                </button>
                {isLast ? (
                  snowballMix && snowballMixCount > 0 ? (
                    <>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => onTourStartPractice(false)}
                        title="Quiz only the countries from this tour"
                      >
                        <span>Just {tourCountries.length}</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => onTourStartPractice(true)}
                        title={`Snowball recall: ${tourCountries.length} new + ${snowballMixCount} previously learned (Space)`}
                      >
                        <Shuffle size={13} />
                        <span>
                          Recall ({tourCountries.length}+{snowballMixCount})
                        </span>
                        <kbd className="kbd-hint dark">Space</kbd>
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => onTourStartPractice(false)}
                      title="Start Recall (Space / Enter)"
                    >
                      <span>Start Recall</span>
                      <kbd className="kbd-hint dark">Space</kbd>
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onTourNext}
                    title="Next country (Space / →)"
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
                <span className="hint-pill">
                  Near: {nearby.map((n) => n.name).join(', ')}
                </span>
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
          prefetchNextCountry={tourCountries[tourIndex + 1] ?? null}
        />
      </>
    );
  }

  // ==================== PHASE 2.5: SMART ENDLESS NEW-COUNTRY QUICK INTRO ====================
  if (phase === 'practice' && endlessIntroCountry) {
    const stats = COUNTRY_STATS_BY_ISO2[endlessIntroCountry.iso2.toUpperCase()];
    const nearby = getNearbyCountries(endlessIntroCountry, dataset, 3);
    return (
      <>
        <div className="prompt-stack">
          <div className="prompt-card glass-panel hud-interactive">
            <div className="prompt-meta-row">
              <span className="prompt-kicker">
                <Sparkles size={13} /> New Card Unlocked · {sessionTitle}
              </span>
              <div className="stat-pills">
                <span className="stat-pill emerald">
                  {clearedCount} done{endlessNewCount > 0 ? ` · +${endlessNewCount} new` : ''}
                </span>
                <button
                  type="button"
                  className="btn"
                  style={{ padding: '3px 8px', fontSize: 11.5 }}
                  onClick={onFinishEndless}
                  title="Stop endless stream and view summary (Esc)"
                >
                  <Flag size={12} />
                  <span>Finish</span>
                </button>
              </div>
            </div>

            <div className="prompt-main-row">
              <div className="prompt-target-wrap">
                <CountryFlag
                  iso2={endlessIntroCountry.iso2}
                  size={learnTrack === 'flags' ? 'hero' : 'lg'}
                />
                <div>
                  <h1 className="prompt-target-text">{endlessIntroCountry.name}</h1>
                  <div className="prompt-subtext">
                    Capital: <strong style={{ color: 'var(--text-gold-soft)' }}>{endlessIntroCountry.capital}</strong>
                    {stats?.population ? ` · Pop ${formatPopulation(stats.population)}` : ''}
                    {` · ${endlessIntroCountry.subregion}`}
                  </div>
                </div>
              </div>

              <div className="prompt-actions">
                <button
                  type="button"
                  className="btn"
                  onClick={() => onEndlessIntroMarkKnown(endlessIntroCountry)}
                  title="I already know this card — mark Familiar (K)"
                >
                  <Check size={14} />
                  <span>Know it</span>
                  <kbd className="kbd-hint">K</kbd>
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={onEndlessIntroContinue}
                  title="Got it — add to recall stream (Space / Enter)"
                >
                  <span>Got it</span>
                  <ArrowRight size={14} />
                  <kbd className="kbd-hint dark">Space</kbd>
                </button>
              </div>
            </div>

            {nearby.length > 0 && (
              <div className="hint-strip">
                <span className="hint-pill">
                  Near: {nearby.map((n) => n.name).join(', ')}
                </span>
                {stats?.landlocked !== undefined && (
                  <span className="hint-pill">{stats.landlocked ? 'Landlocked' : 'Coastal'}</span>
                )}
              </div>
            )}
          </div>
        </div>
        <LearnWikiAside country={endlessIntroCountry} />
      </>
    );
  }

  // ==================== PHASE 3: ACTIVE RECALL LOOP ====================
  if (phase === 'practice' && currentTarget) {
    const isTypingMode = activeStepMode === 'identify';
    const isEndless = sessionKind === 'endless';
    const pct =
      !isEndless && totalBatchCount > 0
        ? Math.min(100, (clearedCount / totalBatchCount) * 100)
        : 100;

    const hints: string[] = [];
    if (hintLevel >= 1) {
      if (learnTrack === 'capitals' && isTypingMode) {
        hints.push(`Starts with "${currentTarget.capital[0]}" (${currentTarget.capital.length} chars)`);
      } else {
        hints.push(`Region: ${currentTarget.subregion} (${currentTarget.continent})`);
      }
    }
    if (hintLevel >= 2) {
      if (learnTrack === 'capitals' && isTypingMode) {
        const reveal = currentTarget.capital
          .split(' ')
          .map((w) => (w.length <= 2 ? w : `${w.slice(0, 2)}${'•'.repeat(Math.max(1, w.length - 2))}`))
          .join(' ');
        hints.push(`Pattern: ${reveal}`);
      } else if (learnTrack === 'capitals' && !isTypingMode) {
        hints.push(`Country: ${currentTarget.name}`);
      } else {
        hints.push(`Capital: ${currentTarget.capital}`);
        if (isTypingMode) hints.push(`Starts with "${currentTarget.name[0]}"`);
      }
    }

    const reasonTag = isEndless
      ? endlessReason === 'due'
        ? 'Due'
        : endlessReason === 'new'
          ? 'New'
          : endlessReason === 'retry'
            ? 'Retry'
            : 'Reinforce'
      : null;

    const showHeroFlag = learnTrack === 'flags';
    const showNormalFlag =
      !showHeroFlag &&
      (learnTrack === 'capitals'
        ? isTypingMode || awaitingNext
        : !isTypingMode || awaitingNext);

    const promptHeading =
      learnTrack === 'capitals'
        ? isTypingMode
          ? currentTarget.name
          : currentTarget.capital
        : learnTrack === 'flags'
          ? awaitingNext
            ? currentTarget.name
            : isTypingMode
              ? 'Name the country for this flag'
              : 'Find this flag on the globe'
          : !isTypingMode
            ? currentTarget.name
            : awaitingNext
              ? currentTarget.name
              : 'Name this highlighted country';

    const promptSub =
      learnTrack === 'capitals'
        ? isTypingMode
          ? awaitingNext
            ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
            : `Type the capital city of ${currentTarget.name}`
          : awaitingNext
            ? `Capital of ${currentTarget.name} · ${currentTarget.subregion}`
            : 'Click the country with this capital on the globe'
        : learnTrack === 'flags'
          ? awaitingNext
            ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
            : isTypingMode
              ? 'Start typing the country name below'
              : 'Click the country with this flag on the globe'
          : !isTypingMode
            ? 'Click this country on the globe'
            : awaitingNext
              ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
              : 'Start typing anywhere to answer';

    return (
      <>
        <div className="prompt-stack">
          <div className="prompt-card glass-panel hud-interactive">
            <div className="prompt-meta-row">
              <span className="prompt-kicker">
                {isEndless ? (
                  <InfinityIcon size={13} />
                ) : learnTrack === 'capitals' ? (
                  <Landmark size={13} />
                ) : learnTrack === 'flags' ? (
                  <Flag size={13} />
                ) : isTypingMode ? (
                  <Eye size={13} />
                ) : (
                  <Crosshair size={13} />
                )}
                {isEndless
                  ? `Smart Endless · ${sessionTitle}`
                  : sessionKind === 'review'
                    ? 'SRS Review'
                    : sessionKind === 'drill'
                      ? `Drill · ${sessionTitle}`
                      : sessionKind === 'snowball'
                        ? `Snowball · ${sessionTitle}`
                        : `Practice · ${sessionTitle}`}
                {reasonTag ? (
                  <span className={`endless-reason-tag reason-${endlessReason ?? 'reinforce'}`}>
                    {reasonTag}
                  </span>
                ) : (
                  isRequeuedItem && <span className="requeue-tag">Retry</span>
                )}
              </span>

              <div className="stat-pills">
                {isEndless ? (
                  <>
                    <span className="stat-pill emerald">
                      {clearedCount} done{endlessNewCount > 0 ? ` · +${endlessNewCount} new` : ''}
                    </span>
                    <button
                      type="button"
                      className="btn"
                      style={{ padding: '3px 8px', fontSize: 11.5 }}
                      onClick={onFinishEndless}
                      title="Finish endless stream and view summary"
                    >
                      <Flag size={12} />
                      <span>Finish</span>
                    </button>
                  </>
                ) : (
                  <>
                    <span className="stat-pill emerald">
                      {clearedCount}/{totalBatchCount} locked in
                    </span>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{ padding: 3 }}
                      onClick={onExitSession}
                      title="Back to Roadmap"
                      aria-label="Exit practice session"
                    >
                      <X size={14} />
                    </button>
                  </>
                )}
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
                    {!isTypingMode && !awaitingNext && (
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

                {!awaitingNext ? (
                  <>
                    <button
                      type="button"
                      className="btn"
                      onClick={onRequestHint}
                      disabled={hintLevel >= 2}
                      title={isTypingMode ? 'Show a hint (Alt+H)' : 'Show a hint (H)'}
                    >
                      <Lightbulb size={14} />
                      <span>Hint</span>
                      <kbd className="kbd-hint">{isTypingMode ? '⌥H' : 'H'}</kbd>
                    </button>
                    <button
                      type="button"
                      className="btn"
                      onClick={onRevealOrSkip}
                      title={
                        isTypingMode
                          ? 'Reveal answer and re-queue (Alt+R)'
                          : 'Reveal answer and re-queue (R)'
                      }
                    >
                      <SkipForward size={14} />
                      <span>Reveal</span>
                      <kbd className="kbd-hint">{isTypingMode ? '⌥R' : 'R'}</kbd>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onNextPracticeItem}
                    title="Continue (Space / Enter)"
                  >
                    <span>{wasCorrect ? 'Continue' : 'Next'}</span>
                    <ArrowRight size={14} />
                    <kbd className="kbd-hint dark">{isTypingMode ? '↵' : 'Space'}</kbd>
                  </button>
                )}
              </div>
            </div>

            {hints.length > 0 && (
              <div className="hint-strip">
                {hints.map((h) => (
                  <span key={h} className="hint-pill">
                    {h}
                  </span>
                ))}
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

        {/* Desktop-only Side Wikipedia Panel after revealing/missing a country */}
        {awaitingNext && wasCorrect === false && <LearnWikiAside country={currentTarget} />}

        {/* Bottom Typing Dock when step is Identify / Type Capital / Name Flag */}
        {isTypingMode && (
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
                    onMouseDown={(e) => {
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
                disabled={awaitingNext}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setSelectedSugIdx(0);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 140)}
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
                  awaitingNext
                    ? 'Press Enter to continue…'
                    : learnTrack === 'capitals'
                      ? `Type the capital of ${currentTarget.name}…`
                      : learnTrack === 'flags'
                        ? 'Type the country for this flag…'
                        : 'Type the highlighted country…'
                }
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" className="btn btn-primary">
                {awaitingNext ? 'Next' : 'Check'}
              </button>
            </form>
          </div>
        )}
      </>
    );
  }

  // ==================== PHASE 4: SESSION COMPLETE ====================
  const cleanCount = sessionSummary.filter((s) => s.firstPassClean).length;
  const totalPracticed = sessionSummary.length;

  return (
    <aside className="summary-panel glass-panel hud-interactive" aria-label="Learn session summary">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="brand-mark" style={{ width: 34, height: 34 }}>
          <Sparkles size={18} />
        </div>
        <div>
          <h2 className="summary-title">
            {sessionKind === 'endless'
              ? 'Endless Session Complete'
              : sessionKind === 'review'
                ? 'Review Complete'
                : sessionKind === 'drill'
                  ? 'Drill Complete'
                  : sessionKind === 'snowball'
                    ? 'Snowball Complete'
                    : 'Lesson Complete'}
          </h2>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
            {sessionTitle}
          </div>
        </div>
      </div>

      <div className="summary-metrics">
        <div className="metric-box">
          <span className="metric-value" style={{ color: 'var(--accent-emerald)' }}>
            {cleanCount}/{totalPracticed}
          </span>
          <span className="metric-label">1st-Try</span>
        </div>
        <div className="metric-box">
          <span className="metric-value" style={{ color: 'var(--accent-familiar)' }}>
            {poolStats.masteredCount + poolStats.familiarCount}/{poolStats.total}
          </span>
          <span className="metric-label">Solid</span>
        </div>
        <div className="metric-box">
          <span className="metric-value" style={{ color: 'var(--accent-gold)' }}>
            {poolStats.dueCount}
          </span>
          <span className="metric-label">Due Left</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div className="lists-section-label">
          <Clock size={12} /> Updated Spaced Repetition Schedule
        </div>
        <div className="summary-missed-list">
          {sessionSummary.map((item) => {
            const card = srsStore.cards[item.country.id];
            const tier = getMasteryTier(card);
            const nextDueLabel = card ? formatTimeUntilReview(card.nextReviewAt, nowMs) : 'New';
            return (
              <button
                key={item.country.id}
                type="button"
                className={`learn-summary-row tier-${tier}`}
                onClick={() => onFlyToCountry(item.country.id)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                  <CountryFlag iso2={item.country.iso2} size="xs" />
                  <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.country.name}
                  </strong>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0, fontSize: 11.5 }}>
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

      <div className="summary-actions">
        <button
          type="button"
          className="btn btn-primary"
          style={{ flex: '1 1 100%' }}
          onClick={onStartSmartEndless}
        >
          <InfinityIcon size={15} />
          <span>Continue Smart Endless</span>
        </button>
        {poolStats.dueCount > 0 && (
          <button
            type="button"
            className="btn btn-amber-soft"
            style={{ flex: 1 }}
            onClick={() => onStartDueReview()}
          >
            <Clock size={15} />
            <span>Review Due ({poolStats.dueCount})</span>
          </button>
        )}
        {poolStats.newCount > 0 && (
          <button
            type="button"
            className="btn"
            style={{ flex: 1 }}
            onClick={() => onStartNextLesson()}
          >
            <Play size={15} />
            <span>
              {snowballMix && learnedTotalCount > 0
                ? `Learn +${effectiveNewBatchCount} (Mix)`
                : `Learn Next ${effectiveNewBatchCount}`}
            </span>
          </button>
        )}
        {learnedTotalCount > 0 && effectiveDrillCount > 0 && (
          <button
            type="button"
            className="btn btn-teal-soft"
            style={{ flex: 1 }}
            onClick={() => onStartDrillKnown()}
          >
            <Target size={15} />
            <span>Drill Known ({effectiveDrillCount})</span>
          </button>
        )}
        <button type="button" className="btn" style={{ flex: '1 1 100%' }} onClick={onExitSession}>
          <RotateCcw size={14} />
          <span>Back to Roadmap</span>
        </button>
      </div>
    </aside>
  );
}

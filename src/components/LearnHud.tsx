import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Crosshair,
  ExternalLink,
  Eye,
  Flag,
  GraduationCap,
  Infinity as InfinityIcon,
  Lightbulb,
  LocateFixed,
  MapPin,
  Play,
  RotateCcw,
  Shuffle,
  SkipForward,
  Sparkles,
  Target,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import {
  COUNTRIES,
  iso2ToFlag,
  normalizeGeoText,
  type CountryMeta,
} from '../data/countries';
import {
  countryToExploreEntity,
  fetchEnrichedCountryInfo,
  formatPopulation,
  getWikipediaUrl,
  type EnrichedCountryInfo,
} from '../data/countryInfo';
import type { CountryFact } from '../data/countryFacts';
import { COUNTRY_STATS_BY_ISO2 } from '../data/countryStats';
import { FACT_CATEGORY_LABELS, pickRandomCountryFact } from './FactCard';
import {
  LEARNING_CONTINENT_ORDER,
  SUBREGION_CLUSTERS,
  formatTimeUntilReview,
  getLearnedCountriesByFilter,
  getMasteryTier,
  getNearbyCountries,
  getSrsPoolStats,
  type DrillFilter,
  type EndlessPickReason,
  type LearnBatchSize,
  type LearnRecallStyle,
  type MasteryTier,
  type SrsStore,
  type SubregionCluster,
} from '../game/srs';
import type { FeedbackMessage, PoolSelection } from '../game/types';
import { isCustomListSelection } from '../game/types';
import type { WorldGeoDataset } from '../globe/geoData';
import { useTypeToFocus } from '../utils/useTypeToFocus';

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
  onPreviewCluster,
  onExitSession,
  onFlyToCountry,
  onResetSrs,
}: LearnHudProps) {
  const [inputValue, setInputValue] = useState('');
  const [shake, setShake] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSugIdx, setSelectedSugIdx] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);
  const [hubCollapsedMobile, setHubCollapsedMobile] = useState(false);
  const [wikiExpanded, setWikiExpanded] = useState(false);
  const [wikiState, setWikiState] = useState<{
    countryId: string;
    info: EnrichedCountryInfo;
  } | null>(null);
  const [wikiLoading, setWikiLoading] = useState(false);
  const [asideFactState, setAsideFactState] = useState<{
    countryId: string;
    fact: CountryFact;
  } | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Country whose Wikipedia summary should be shown to aid memory:
  // Guided Tour, Smart Endless New-Country Intro, or Practice after revealing/missing a country
  const activeWikiCountry: CountryMeta | null = useMemo(() => {
    if (phase === 'tour') return tourCountries[tourIndex] ?? null;
    if (phase === 'practice' && endlessIntroCountry) return endlessIntroCountry;
    if (phase === 'practice' && awaitingNext && wasCorrect === false && currentTarget) {
      return currentTarget;
    }
    return null;
  }, [phase, tourCountries, tourIndex, endlessIntroCountry, awaitingNext, wasCorrect, currentTarget]);

  useEffect(() => {
    setWikiExpanded(false);
    if (!activeWikiCountry) {
      setWikiLoading(false);
      return;
    }

    const pickedFact = pickRandomCountryFact(activeWikiCountry.iso2);
    if (pickedFact) {
      setAsideFactState({ countryId: activeWikiCountry.id, fact: pickedFact });
    } else {
      setAsideFactState(null);
    }

    const controller = new AbortController();
    const entity = countryToExploreEntity(activeWikiCountry);
    setWikiLoading(true);

    fetchEnrichedCountryInfo(entity, controller.signal)
      .then((info) => {
        if (!controller.signal.aborted) {
          setWikiState({ countryId: activeWikiCountry.id, info });
          setWikiLoading(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setWikiLoading(false);
      });

    // Background prefetch next card in Guided Tour for instant transitions
    if (phase === 'tour' && tourCountries[tourIndex + 1]) {
      fetchEnrichedCountryInfo(countryToExploreEntity(tourCountries[tourIndex + 1])).catch(
        () => {},
      );
    }

    return () => controller.abort();
  }, [activeWikiCountry, phase, tourCountries, tourIndex]);

  const activeWikiInfo =
    activeWikiCountry && wikiState?.countryId === activeWikiCountry.id ? wikiState.info : null;

  const activeAsideFact =
    activeWikiCountry && asideFactState?.countryId === activeWikiCountry.id
      ? asideFactState.fact
      : null;

  const renderWikiAside = (country: CountryMeta) => {
    const wikiUrl =
      activeWikiInfo?.wikiUrl ?? getWikipediaUrl(countryToExploreEntity(country).wikiTitle);
    const extract = activeWikiInfo?.wikiExtract;
    const stats = COUNTRY_STATS_BY_ISO2[country.iso2.toUpperCase()];
    return (
      <aside className="learn-wiki-aside glass-panel hud-interactive" aria-label="Country overview">
        <div className="learn-wiki-aside-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
            <span style={{ fontSize: 24, lineHeight: 1, flexShrink: 0 }}>
              {iso2ToFlag(country.iso2)}
            </span>
            <div style={{ minWidth: 0 }}>
              <div className="learn-wiki-aside-title">{country.name}</div>
              <div className="learn-wiki-aside-sub">
                {country.capital} · {country.subregion}
              </div>
            </div>
          </div>
        </div>

        {(stats?.population || stats?.languages) && (
          <div className="learn-wiki-meta-row">
            {stats?.population && (
              <span className="hint-pill">Pop {formatPopulation(stats.population)}</span>
            )}
            {stats?.languages && stats.languages.length > 0 && (
              <span className="hint-pill">{stats.languages.slice(0, 2).join(', ')}</span>
            )}
          </div>
        )}

        {activeAsideFact && (
          <div className="inline-fact-block">
            <div className="inline-fact-top">
              <span className={`fact-cat-pill cat-${activeAsideFact.category}`}>
                {FACT_CATEGORY_LABELS[activeAsideFact.category]}
              </span>
              <button
                type="button"
                className="btn btn-ghost fact-icon-btn"
                onClick={() => {
                  const next = pickRandomCountryFact(country.iso2, activeAsideFact.text);
                  if (next) setAsideFactState({ countryId: country.id, fact: next });
                }}
                title="Another fun fact"
                aria-label="Another fun fact"
              >
                <Shuffle size={12} />
              </button>
            </div>
            <p className="inline-fact-text">
              <Sparkles size={11} className="fact-sparkle-icon" />
              {activeAsideFact.text}
            </p>
          </div>
        )}

        <div className="learn-wiki-box">
          {wikiLoading && !extract ? (
            <div className="skeleton-paragraph" style={{ padding: '2px 0' }}>
              <span className="skeleton-line" style={{ width: '96%' }} />
              <span className="skeleton-line" style={{ width: '90%' }} />
              <span className="skeleton-line" style={{ width: '78%' }} />
            </div>
          ) : extract ? (
            <>
              <p className={`learn-wiki-text ${wikiExpanded ? 'expanded' : ''}`}>{extract}</p>
              <div className="learn-wiki-footer">
                {extract.length > 260 ? (
                  <button
                    type="button"
                    className="extract-toggle-btn"
                    onClick={() => setWikiExpanded((v) => !v)}
                  >
                    {wikiExpanded ? 'Show less' : 'Read more'}
                  </button>
                ) : (
                  <span />
                )}
                <a
                  href={wikiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="learn-wiki-link"
                >
                  <span>Wikipedia</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            </>
          ) : null}
        </div>
      </aside>
    );
  };

  const now = Date.now();
  const poolStats = useMemo(() => getSrsPoolStats(pool, srsStore, now), [pool, srsStore, now]);
  const learnedTotalCount =
    poolStats.learningCount + poolStats.familiarCount + poolStats.masteredCount;

  const drillMatchesCount = useMemo(
    () => getLearnedCountriesByFilter(pool, srsStore, drillFilter, now).length,
    [pool, srsStore, drillFilter, now],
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

  const visibleClusters = useMemo(() => {
    if (isCustomListSelection(selection)) return [];
    if (selection === 'World') return SUBREGION_CLUSTERS;
    return SUBREGION_CLUSTERS.filter((c) => c.continent === selection);
  }, [selection]);

  // Reset typing input & focus when practice target changes
  useEffect(() => {
    setInputValue('');
    setSelectedSugIdx(0);
    if (
      phase === 'practice' &&
      !endlessIntroCountry &&
      activeStepMode === 'identify' &&
      !awaitingNext
    ) {
      setTimeout(() => inputRef.current?.focus(), 35);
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

      // Post-answer: Enter or Space advances immediately
      if (awaitingNext) {
        if (e.key === 'Enter' || (e.key === ' ' && !inInput)) {
          e.preventDefault();
          onNextPracticeItem();
        }
        return;
      }

      // Alt/Option + H / R / C work everywhere (including while typing in Name It mode; uses e.code for macOS Option)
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

      // Single-key shortcuts when in Pinpoint mode (no typing input active)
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
      const key = normalizeGeoText(c.name);
      if (seen.has(key)) continue;
      if (key.includes(norm) || (c.aliases ?? []).some((a) => normalizeGeoText(a).includes(norm))) {
        seen.add(key);
        list.push({ label: c.name, sub: c.subregion });
      }
      if (list.length >= 6) break;
    }
    return list;
  }, [phase, activeStepMode, showSuggestions, awaitingNext, inputValue, pool]);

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

  // ==================== PHASE 1: LEARN HUB (ROADMAP + HEATMAP) ====================
  if (phase === 'hub') {
    const masteredPct = poolStats.total > 0 ? (poolStats.masteredCount / poolStats.total) * 100 : 0;
    const familiarPct = poolStats.total > 0 ? (poolStats.familiarCount / poolStats.total) * 100 : 0;
    const learningPct = poolStats.total > 0 ? (poolStats.learningCount / poolStats.total) * 100 : 0;
    const useSnowballLabel = snowballMix && learnedTotalCount > 0 && poolStats.newCount > 0;
    const nextBatchLabel =
      poolStats.newCount > 0
        ? useSnowballLabel
          ? `Learn +${effectiveNewBatchCount} (Mix)`
          : `Learn Next ${effectiveNewBatchCount}`
        : `Practice ${effectiveNewBatchCount}`;

    return (
      <aside
        className={`learn-hub-panel glass-panel hud-interactive ${hubCollapsedMobile ? 'collapsed-mobile' : ''}`}
        aria-label="Learn Mode Roadmap"
      >
        <div className="learn-hub-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <div className="brand-mark" style={{ width: 32, height: 32 }}>
              <GraduationCap size={17} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h2 className="learn-hub-title">{selectionLabel} Mastery</h2>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                Spaced repetition · saved locally
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-ghost learn-mobile-toggle"
            style={{ padding: '4px 8px', fontSize: 11.5 }}
            onClick={() => setHubCollapsedMobile((v) => !v)}
          >
            {hubCollapsedMobile ? 'Expand' : 'Map'}
          </button>
        </div>

        {/* Segmented Mastery Bar */}
        <div className="learn-mastery-block">
          <div className="learn-mastery-bar" aria-label="Mastery breakdown">
            <span className="mbar-seg mastered" style={{ width: `${masteredPct}%` }} />
            <span className="mbar-seg familiar" style={{ width: `${familiarPct}%` }} />
            <span className="mbar-seg learning" style={{ width: `${learningPct}%` }} />
          </div>
          <div className="learn-mastery-legend">
            <span className="mleg-item">
              <span className="legend-dot" style={{ background: 'var(--accent-emerald)' }} />
              <strong>{poolStats.masteredCount}</strong> Mastered
            </span>
            <span className="mleg-item">
              <span className="legend-dot" style={{ background: '#14b8a6' }} />
              <strong>{poolStats.familiarCount}</strong> Familiar
            </span>
            <span className="mleg-item">
              <span className="legend-dot" style={{ background: '#eab308' }} />
              <strong>{poolStats.learningCount}</strong> Learning
            </span>
            <span className="mleg-item">
              <span className="legend-dot" style={{ background: 'rgba(186, 214, 242, 0.35)' }} />
              <strong>{poolStats.newCount}</strong> New
            </span>
          </div>
        </div>

        {/* Primary Smart Actions */}
        <div className="learn-hub-actions">
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: '1 1 100%' }}
            onClick={onStartSmartEndless}
            disabled={pool.length === 0}
            title="Intelligent endless stream: reviews known/due countries and unlocks new neighbors as you master old ones"
          >
            <InfinityIcon size={15} />
            <span>Smart Endless Review</span>
          </button>

          {poolStats.dueCount > 0 && (
            <button
              type="button"
              className="btn btn-amber-soft"
              style={{ flex: 1 }}
              onClick={() => onStartDueReview()}
            >
              <Clock size={14} />
              <span>Due ({poolStats.dueCount})</span>
            </button>
          )}
          <button
            type="button"
            className="btn"
            style={{ flex: 1 }}
            onClick={() => onStartNextLesson()}
            disabled={pool.length === 0}
            title={
              useSnowballLabel
                ? 'Tour new countries, then recall them mixed with ones you already know'
                : 'Guided tour + recall of new countries'
            }
          >
            <Play size={14} />
            <span>{nextBatchLabel}</span>
          </button>
          {learnedTotalCount > 0 && (
            <button
              type="button"
              className="btn btn-teal-soft"
              style={{ flex: '1 1 100%' }}
              onClick={() => onStartDrillKnown()}
              disabled={effectiveDrillCount === 0}
              title="Drill already-learned countries right now (ignores SRS timers)"
            >
              <Target size={14} />
              <span>
                Drill{' '}
                {drillFilter === 'all-learned'
                  ? 'Learned'
                  : drillFilter.charAt(0).toUpperCase() + drillFilter.slice(1)}{' '}
                ({effectiveDrillCount})
              </span>
            </button>
          )}
        </div>

        {/* Recall Style, Batch Size & Snowball / Drill Filters */}
        <div className="learn-controls-stack">
          <div className="learn-style-row">
            <span className="learn-control-label">Recall</span>
            <div className="segmented-control" role="group" aria-label="Recall quiz style">
              {(
                [
                  ['mixed', 'Mix (Both)'],
                  ['pinpoint', 'Pinpoint'],
                  ['identify', 'Name It'],
                ] as [LearnRecallStyle, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`seg-btn ${recallStyle === id ? 'active' : ''}`}
                  onClick={() => onRecallStyleChange(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="learn-style-row">
            <span className="learn-control-label">Batch</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div className="segmented-control" role="group" aria-label="Session batch size">
                {([5, 10, 'all'] as LearnBatchSize[]).map((sz) => (
                  <button
                    key={String(sz)}
                    type="button"
                    className={`seg-btn ${batchSize === sz ? 'active' : ''}`}
                    onClick={() => onBatchSizeChange(sz)}
                  >
                    {sz === 'all' ? 'All' : sz}
                  </button>
                ))}
              </div>

              {learnedTotalCount > 0 && poolStats.newCount > 0 && (
                <button
                  type="button"
                  className={`snowball-toggle-btn ${snowballMix ? 'active' : ''}`}
                  onClick={() => onSnowballMixChange(!snowballMix)}
                  title="Snowball mode: mix previously learned countries into recall after each tour"
                >
                  <Shuffle size={11} />
                  <span>Mix</span>
                </button>
              )}
            </div>
          </div>

          {learnedTotalCount > 0 && (
            <div className="learn-style-row">
              <span className="learn-control-label">Drill</span>
              <div className="segmented-control" role="group" aria-label="Drill mastery tier filter">
                {(
                  [
                    ['all-learned', 'All'],
                    ['learning', 'Learning'],
                    ['familiar', 'Familiar'],
                    ['mastered', 'Mastered'],
                  ] as [DrillFilter, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`seg-btn ${drillFilter === id ? 'active' : ''}`}
                    onClick={() => onDrillFilterChange(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sequential Subregion Roadmap */}
        {!hubCollapsedMobile && visibleClusters.length > 0 && (
          <div className="learn-cluster-list">
            <div className="lists-section-label">
              <BookOpen size={12} />{' '}
              {selection === 'World'
                ? 'Learning Path · North America → Oceania'
                : `Subregion Roadmap (${visibleClusters.length})`}
            </div>
            <div className="learn-cluster-scroll">
              {visibleClusters.map((cluster, idx) => {
                const prevCluster = idx > 0 ? visibleClusters[idx - 1] : null;
                const showContinentHeader =
                  selection === 'World' &&
                  (!prevCluster || prevCluster.continent !== cluster.continent);
                const contIndex = LEARNING_CONTINENT_ORDER.indexOf(cluster.continent) + 1;
                const contCountries = showContinentHeader
                  ? COUNTRIES.filter((c) => c.continent === cluster.continent)
                  : [];
                const contStats = showContinentHeader
                  ? getSrsPoolStats(contCountries, srsStore, now)
                  : null;

                const st = getSrsPoolStats(cluster.countries, srsStore, now);
                const mPct = st.total > 0 ? (st.masteredCount / st.total) * 100 : 0;
                const fPct = st.total > 0 ? (st.familiarCount / st.total) * 100 : 0;
                const lPct = st.total > 0 ? (st.learningCount / st.total) * 100 : 0;
                const solid = st.masteredCount + st.familiarCount;
                return (
                  <div key={cluster.id} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {showContinentHeader && contStats && (
                      <div className="learn-continent-header">
                        <span>
                          {contIndex}. {cluster.continent}
                        </span>
                        <span className="continent-count">
                          {contStats.masteredCount + contStats.familiarCount}/{contStats.total}
                        </span>
                      </div>
                    )}
                    <div
                      className="learn-cluster-row"
                      onClick={() => onPreviewCluster(cluster)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onPreviewCluster(cluster);
                        }
                      }}
                    >
                      <div className="learn-cluster-info">
                        <div className="learn-cluster-name-row">
                          <strong>{cluster.name}</strong>
                          {st.dueCount > 0 && (
                            <span className="cluster-due-pill">{st.dueCount} due</span>
                          )}
                        </div>
                        <div className="learn-cluster-bar-row">
                          <div className="learn-mastery-bar mini">
                            <span className="mbar-seg mastered" style={{ width: `${mPct}%` }} />
                            <span className="mbar-seg familiar" style={{ width: `${fPct}%` }} />
                            <span className="mbar-seg learning" style={{ width: `${lPct}%` }} />
                          </div>
                          <span className="continent-count">
                            {solid}/{st.total}
                          </span>
                        </div>
                      </div>

                      <div
                        className="learn-cluster-cta"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {st.dueCount > 0 ? (
                          <button
                            type="button"
                            className="btn btn-amber-soft"
                            style={{ padding: '5px 9px', fontSize: 11.5 }}
                            onClick={() => onStartDueReview(cluster)}
                          >
                            Review
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn"
                            style={{ padding: '5px 9px', fontSize: 11.5 }}
                            onClick={() => onStartNextLesson(cluster)}
                          >
                            {st.newCount > 0 ? 'Learn' : 'Drill'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {!hubCollapsedMobile && srsStore.totalReviews > 0 && (
          <div className="learn-hub-footer">
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
              {srsStore.totalReviews.toLocaleString()} total reviews
            </span>
            {!confirmReset ? (
              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '4px 8px', fontSize: 11.5, color: 'var(--text-muted)' }}
                onClick={() => setConfirmReset(true)}
              >
                <Trash2 size={12} />
                <span>Reset</span>
              </button>
            ) : (
              <div style={{ display: 'flex', gap: 5 }}>
                <button
                  type="button"
                  className="btn"
                  style={{ padding: '4px 8px', fontSize: 11.5 }}
                  onClick={() => setConfirmReset(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger-soft"
                  style={{ padding: '4px 8px', fontSize: 11.5 }}
                  onClick={() => {
                    onResetSrs();
                    setConfirmReset(false);
                  }}
                >
                  Confirm Reset
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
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
              <span className="flag-badge" aria-hidden="true">
                {iso2ToFlag(country.iso2)}
              </span>
              <div>
                <h1 className="prompt-target-text">{country.name}</h1>
                <div className="prompt-subtext">
                  Capital: <strong style={{ color: '#fde3b4' }}>{country.capital}</strong>
                  {stats?.population ? ` · Pop ${formatPopulation(stats.population)}` : ''}
                  {` · ${country.subregion}`}
                </div>
              </div>
            </div>

            <div className="prompt-actions">
              {tourIndex > 0 && (
                <button type="button" className="btn" onClick={onTourPrev} title="Previous country">
                  <ArrowLeft size={14} />
                </button>
              )}
              <button
                type="button"
                className="btn"
                onClick={() => onTourMarkKnown(country)}
                title="I already know this country — schedule it 3 days out (K)"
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
        {renderWikiAside(country)}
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
                <Sparkles size={13} /> New Country Unlocked · {sessionTitle}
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
              <span className="flag-badge" aria-hidden="true">
                {iso2ToFlag(endlessIntroCountry.iso2)}
              </span>
              <div>
                <h1 className="prompt-target-text">{endlessIntroCountry.name}</h1>
                <div className="prompt-subtext">
                  Capital: <strong style={{ color: '#fde3b4' }}>{endlessIntroCountry.capital}</strong>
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
                title="I already know this country — mark Familiar (K)"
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
        {renderWikiAside(endlessIntroCountry)}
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
      hints.push(`Region: ${currentTarget.subregion} (${currentTarget.continent})`);
    }
    if (hintLevel >= 2) {
      hints.push(`Capital: ${currentTarget.capital}`);
      if (isTypingMode) hints.push(`Starts with "${currentTarget.name[0]}"`);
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

    return (
      <>
        <div className="prompt-stack">
          <div className="prompt-card glass-panel hud-interactive">
            <div className="prompt-meta-row">
              <span className="prompt-kicker">
                {isEndless ? (
                  <InfinityIcon size={13} />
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
                {(!isTypingMode || awaitingNext) && (
                  <span className="flag-badge" aria-hidden="true">
                    {iso2ToFlag(currentTarget.iso2)}
                  </span>
                )}
                <div>
                  {!isTypingMode ? (
                    <>
                      <h1 className="prompt-target-text">{currentTarget.name}</h1>
                      <div className="prompt-subtext">
                        Click this country on the globe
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
                  ) : (
                    <>
                      <h1 className="prompt-target-text">
                        {awaitingNext ? currentTarget.name : 'Name this highlighted country'}
                      </h1>
                      <div className="prompt-subtext">
                        {awaitingNext
                          ? `Capital: ${currentTarget.capital} · ${currentTarget.subregion}`
                          : 'Start typing anywhere to answer'}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="prompt-actions">
                {isTypingMode && (
                  <button
                    type="button"
                    className="btn"
                    onClick={onRecenterTarget}
                    title="Re-center globe on highlighted country (Alt+C)"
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
            <div key={feedback.id} className={`feedback-toast glass-panel ${feedback.tone}`}>
              {feedback.tone === 'correct' && <CheckCircle2 size={16} />}
              {feedback.tone === 'wrong' && <XCircle size={16} />}
              <span>{feedback.title}</span>
              {feedback.subtitle && <span className="feedback-sub">— {feedback.subtitle}</span>}
            </div>
          )}
        </div>

        {/* Desktop-only Side Wikipedia Panel after revealing/missing a country */}
        {awaitingNext && wasCorrect === false && renderWikiAside(currentTarget)}

        {/* Bottom Typing Dock when step is Identify */}
        {isTypingMode && (
          <div className="bottom-dock">
            {suggestions.length > 0 && (
              <div className="suggestions-list glass-panel hud-interactive">
                {suggestions.map((sug, idx) => (
                  <button
                    key={sug.label}
                    type="button"
                    className={`suggestion-item ${idx === selectedSugIdx ? 'selected' : ''}`}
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
                placeholder={awaitingNext ? 'Press Enter to continue...' : 'Type the highlighted country...'}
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
          <span className="metric-value" style={{ color: '#14b8a6' }}>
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
            const nextDueLabel = card ? formatTimeUntilReview(card.nextReviewAt, now) : 'New';
            return (
              <button
                key={item.country.id}
                type="button"
                className={`learn-summary-row tier-${tier}`}
                onClick={() => onFlyToCountry(item.country.id)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                  <span>{iso2ToFlag(item.country.iso2)}</span>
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

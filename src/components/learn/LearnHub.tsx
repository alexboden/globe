import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  Flame,
  Globe2,
  GraduationCap,
  Landmark,
  Layers,
  Play,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Target,
  Trash2,
} from 'lucide-react';
import { type Continent, type CountryMeta } from '../../data/countries';
import {
  LEARNING_CONTINENT_ORDER,
  SUBREGION_CLUSTERS,
  getDeckQueueCounts,
  getLearnedCardsByFilter,
  getSrsPoolStats,
  getSrsReviewForecast,
  getTroubleSpotCards,
  type DrillFilter,
  type LearnDailyNewLimit,
  type LearnRecallStyle,
  type LearnTrack,
  type SrsPoolStats,
  type SrsStore,
  type StudyStreakSummary,
  type SubregionCluster,
} from '../../game/srs';
import { isCustomListSelection, type PoolSelection } from '../../game/types';
import { COUNTRIES_BY_CONTINENT } from '../../utils/countryGroups';

interface LearnHubProps {
  pool: CountryMeta[];
  selection: PoolSelection;
  selectionLabel: string;
  srsStore: SrsStore;
  learnTrack: LearnTrack;
  onLearnTrackChange: (track: LearnTrack) => void;
  studyStreak: StudyStreakSummary;
  nowMs: number;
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
  onStartAnkiStudy: (cluster?: SubregionCluster) => void;
  onAddExtraNewToday: (count: number) => void;
  onStartCramKnown: (filter?: DrillFilter) => void;
  onStartTroubleSpots: () => void;
  onPreviewCluster: (cluster: SubregionCluster) => void;
  onUnsuspendAll: () => void;
  onResetSrs: () => void;
}

const TRACK_META: Record<
  LearnTrack,
  { label: string; icon: typeof Globe2; pinpointLabel: string; typeLabel: string }
> = {
  countries: {
    label: 'Countries',
    icon: Globe2,
    pinpointLabel: 'Pinpoint',
    typeLabel: 'Name It',
  },
  capitals: {
    label: 'Capitals',
    icon: Landmark,
    pinpointLabel: 'Find Globe',
    typeLabel: 'Type Capital',
  },
  flags: {
    label: 'Flags',
    icon: Flag,
    pinpointLabel: 'Find Globe',
    typeLabel: 'Name Flag',
  },
};

export function LearnHub({
  pool,
  selection,
  selectionLabel,
  srsStore,
  learnTrack,
  onLearnTrackChange,
  studyStreak,
  nowMs,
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
  onStartAnkiStudy,
  onAddExtraNewToday,
  onStartCramKnown,
  onStartTroubleSpots,
  onPreviewCluster,
  onUnsuspendAll,
  onResetSrs,
}: LearnHubProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [hubCollapsedMobile, setHubCollapsedMobile] = useState(false);
  const [showCustomStudy, setShowCustomStudy] = useState(false);
  const [showDeckOptions, setShowDeckOptions] = useState(false);

  const poolStats = useMemo(
    () => getSrsPoolStats(pool, srsStore, recallStyle, nowMs),
    [pool, srsStore, recallStyle, nowMs],
  );
  const queueCounts = useMemo(
    () => getDeckQueueCounts(pool, srsStore, recallStyle, dailyNewLimit, burySiblings, nowMs),
    [pool, srsStore, recallStyle, dailyNewLimit, burySiblings, nowMs],
  );
  const forecast = useMemo(
    () => getSrsReviewForecast(pool, srsStore, recallStyle, nowMs),
    [pool, srsStore, recallStyle, nowMs],
  );
  const troubleCards = useMemo(
    () => getTroubleSpotCards(pool, srsStore, recallStyle, 20),
    [pool, srsStore, recallStyle],
  );
  const cramMatchesCount = useMemo(
    () => getLearnedCardsByFilter(pool, srsStore, recallStyle, drillFilter, nowMs).length,
    [pool, srsStore, recallStyle, drillFilter, nowMs],
  );

  const learnedTotalCount =
    poolStats.learningCount + poolStats.familiarCount + poolStats.masteredCount;

  const visibleClusters = useMemo(() => {
    if (isCustomListSelection(selection)) return [];
    if (selection === 'World') return SUBREGION_CLUSTERS;
    return SUBREGION_CLUSTERS.filter((c) => c.continent === selection);
  }, [selection]);

  // Memoize continent & cluster SRS stats so rendering the roadmap doesn't rescan COUNTRIES every frame
  const continentStatsMap = useMemo(() => {
    const map = {} as Record<Continent, SrsPoolStats>;
    if (selection !== 'World') return map;
    for (const cont of LEARNING_CONTINENT_ORDER) {
      map[cont] = getSrsPoolStats(COUNTRIES_BY_CONTINENT[cont], srsStore, recallStyle, nowMs);
    }
    return map;
  }, [selection, srsStore, recallStyle, nowMs]);

  const clusterStatsMap = useMemo(() => {
    const map = new Map<string, SrsPoolStats>();
    for (const cluster of visibleClusters) {
      map.set(cluster.id, getSrsPoolStats(cluster.countries, srsStore, recallStyle, nowMs));
    }
    return map;
  }, [visibleClusters, srsStore, recallStyle, nowMs]);

  const clusterQueueMap = useMemo(() => {
    const map = new Map<string, ReturnType<typeof getDeckQueueCounts>>();
    for (const cluster of visibleClusters) {
      map.set(
        cluster.id,
        getDeckQueueCounts(
          cluster.countries,
          srsStore,
          recallStyle,
          dailyNewLimit,
          burySiblings,
          nowMs,
        ),
      );
    }
    return map;
  }, [visibleClusters, srsStore, recallStyle, dailyNewLimit, burySiblings, nowMs]);

  const masteredPct = poolStats.total > 0 ? (poolStats.masteredCount / poolStats.total) * 100 : 0;
  const familiarPct = poolStats.total > 0 ? (poolStats.familiarCount / poolStats.total) * 100 : 0;
  const learningPct = poolStats.total > 0 ? (poolStats.learningCount / poolStats.total) * 100 : 0;

  const trackMeta = TRACK_META[learnTrack];
  const isAllCaughtUp = queueCounts.totalActionable === 0;

  return (
    <>
      {!hubCollapsedMobile && (
        <div className="learn-hub-mobile-backdrop" aria-hidden="true" />
      )}
      <aside
        className={`learn-hub-panel glass-panel hud-interactive ${hubCollapsedMobile ? 'collapsed-mobile' : ''}`}
        aria-label="Anki FSRS Learn Deck"
      >
      <div className="learn-hub-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <div className="brand-mark" style={{ width: 32, height: 32, flexShrink: 0 }}>
            <GraduationCap size={17} />
          </div>
          <div style={{ minWidth: 0 }}>
            <h2 className="learn-hub-title">
              {selectionLabel} · {trackMeta.label}
            </h2>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              FSRS-5 spaced repetition · 90% retention
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn learn-mobile-toggle"
          style={{ padding: '5px 10px', fontSize: 12, flexShrink: 0 }}
          aria-expanded={!hubCollapsedMobile}
          onClick={() => setHubCollapsedMobile((v) => !v)}
        >
          {hubCollapsedMobile ? (
            <>
              <ChevronUp size={13} />
              <span>Deck</span>
            </>
          ) : (
            <>
              <Globe2 size={13} />
              <span>Map</span>
            </>
          )}
        </button>
      </div>

      {/* Multi-Track SRS Switcher: Countries | Capitals | Flags */}
      <div className="learn-track-tabs" role="tablist" aria-label="Spaced repetition deck">
        {(['countries', 'capitals', 'flags'] as LearnTrack[]).map((tid) => {
          const meta = TRACK_META[tid];
          const Icon = meta.icon;
          const active = learnTrack === tid;
          return (
            <button
              key={tid}
              type="button"
              role="tab"
              aria-selected={active}
              className={`learn-track-tab ${active ? 'active' : ''}`}
              onClick={() => onLearnTrackChange(tid)}
            >
              <Icon size={13} />
              <span>{meta.label}</span>
            </button>
          );
        })}
      </div>

      {/* Canonical Anki 3-Counter Queue Banner: New · Learning · Review */}
      <div className="anki-deck-card">
        <div className="anki-counters-row" aria-label="Today's study queue">
          <div
            className="anki-counter-col"
            title={`New cards left in today's budget (${queueCounts.newIntroducedToday}/${queueCounts.effectiveNewLimit >= 9999 ? '∞' : queueCounts.effectiveNewLimit} introduced today · ${queueCounts.newUnseenTotal} unseen total)`}
          >
            <span className="anki-counter-num new">{queueCounts.newCount}</span>
            <span className="anki-counter-label">New</span>
          </div>
          <div
            className="anki-counter-col"
            title="Cards in intra-day learning or relearning steps (1m -> 10m)"
          >
            <span className="anki-counter-num learning">{queueCounts.learningCount}</span>
            <span className="anki-counter-label">Learning</span>
          </div>
          <div
            className="anki-counter-col"
            title="Graduated review cards due today (resets 4:00 AM)"
          >
            <span className="anki-counter-num review">{queueCounts.reviewCount}</span>
            <span className="anki-counter-label">To Review</span>
          </div>
        </div>

        {/* Unified Primary CTA */}
        {!isAllCaughtUp ? (
          <button
            type="button"
            className="btn btn-primary anki-study-cta"
            onClick={() => onStartAnkiStudy()}
            disabled={pool.length === 0}
          >
            <Play size={15} />
            <span>Study Now ({queueCounts.totalActionable})</span>
          </button>
        ) : (
          <div className="anki-caught-up-box">
            <div className="anki-caught-up-headline">
              <CheckCircle2 size={15} color="var(--accent-emerald)" />
              <span>All caught up for today!</span>
            </div>
            <div className="anki-caught-up-sub">
              {forecast.dueNext24h > 0
                ? `${forecast.dueNext24h} review${forecast.dueNext24h === 1 ? '' : 's'} due tomorrow`
                : queueCounts.buriedCount > 0
                  ? `${queueCounts.buriedCount} sibling card${queueCounts.buriedCount === 1 ? '' : 's'} buried until tomorrow`
                  : 'Come back tomorrow to strengthen long-term recall.'}
            </div>
            {queueCounts.newUnseenTotal > 0 && (
              <button
                type="button"
                className="btn btn-amber-soft"
                style={{ width: '100%', marginTop: 4 }}
                onClick={() => onAddExtraNewToday(5)}
              >
                <Plus size={14} />
                <span>
                  Unlock +5 New Cards Today ({Math.min(5, queueCounts.newUnseenTotal)} avail)
                </span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Daily Streak & Review Forecast Strip */}
      <div className="learn-streak-forecast">
        <span className="streak-chip" title={`Best study streak: ${studyStreak.bestStreak} days`}>
          <Flame size={12} color="var(--accent-gold)" />
          <strong>{studyStreak.currentStreak}d</strong> streak
        </span>
        <span className="forecast-chip">
          <strong>{studyStreak.todayCount}</strong> today
        </span>
        <span className="forecast-chip" title="Upcoming cards scheduled for review in this deck">
          <CalendarClock size={12} />
          24h: <strong>{forecast.dueNext24h}</strong> · 7d: <strong>{forecast.dueNext7d}</strong>
        </span>
      </div>

      {/* Segmented Card Maturity Bar (Mature >= 21d / Young < 21d / Learning / New) */}
      <div className="learn-mastery-block">
        <div className="learn-mastery-bar" aria-label="Card maturity breakdown">
          <span className="mbar-seg mastered" style={{ width: `${masteredPct}%` }} />
          <span className="mbar-seg familiar" style={{ width: `${familiarPct}%` }} />
          <span className="mbar-seg learning" style={{ width: `${learningPct}%` }} />
        </div>
        <div className="learn-mastery-legend">
          <span className="mleg-item" title="Mature cards (stability >= 21 days)">
            <span className="legend-dot" style={{ background: 'var(--accent-emerald)' }} />
            <strong>{poolStats.masteredCount}</strong> Mature
          </span>
          <span className="mleg-item" title="Young graduated review cards (< 21 days)">
            <span className="legend-dot" style={{ background: 'var(--accent-familiar)' }} />
            <strong>{poolStats.familiarCount}</strong> Young
          </span>
          <span className="mleg-item" title="Cards in active learning / relearning steps">
            <span className="legend-dot" style={{ background: 'var(--accent-try2)' }} />
            <strong>{poolStats.learningCount}</strong> Learning
          </span>
          <span className="mleg-item">
            <span className="legend-dot" style={{ background: 'var(--dot-inactive)' }} />
            <strong>{poolStats.newCount}</strong> New
          </span>
        </div>
      </div>

      {/* Compact Collapsible Triggers: Deck Options & Custom Study (Cram) */}
      {!hubCollapsedMobile && (
        <div className="anki-drawer-toggles">
          <button
            type="button"
            className={`anki-drawer-pill ${showDeckOptions ? 'active' : ''}`}
            onClick={() => {
              setShowDeckOptions((v) => !v);
              setShowCustomStudy(false);
            }}
          >
            <SlidersHorizontal size={12} />
            <span>Deck Options</span>
            {showDeckOptions ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>

          <button
            type="button"
            className={`anki-drawer-pill ${showCustomStudy ? 'active' : ''}`}
            onClick={() => {
              setShowCustomStudy((v) => !v);
              setShowDeckOptions(false);
            }}
          >
            <Layers size={12} />
            <span>Custom Study</span>
            {troubleCards.length > 0 && (
              <span className="anki-mini-dot" title={`${troubleCards.length} trouble spots`} />
            )}
            {showCustomStudy ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        </div>
      )}

      {/* Deck Options Drawer */}
      {!hubCollapsedMobile && showDeckOptions && (
        <div className="learn-controls-stack">
          <div className="learn-style-row">
            <span className="learn-control-label">Cards</span>
            <div className="segmented-control" role="group" aria-label="Enabled card directions">
              {(
                [
                  ['mixed', 'Both'],
                  ['pinpoint', trackMeta.pinpointLabel],
                  ['identify', trackMeta.typeLabel],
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
            <span className="learn-control-label">New/day</span>
            <div className="segmented-control" role="group" aria-label="Daily new card budget">
              {([5, 10, 20, 999] as LearnDailyNewLimit[]).map((lim) => (
                <button
                  key={lim}
                  type="button"
                  className={`seg-btn ${dailyNewLimit === lim ? 'active' : ''}`}
                  onClick={() => onDailyNewLimitChange(lim)}
                >
                  {lim >= 999 ? '∞' : lim}
                </button>
              ))}
            </div>
          </div>

          <div className="learn-style-row">
            <span className="learn-control-label">Rules</span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className={`snowball-toggle-btn ${burySiblings ? 'active' : ''}`}
                onClick={() => onBurySiblingsChange(!burySiblings)}
                title="Bury the opposite direction card (Pinpoint <-> Name) until tomorrow so they don't spoil each other"
              >
                <span>Bury Siblings</span>
              </button>
              <button
                type="button"
                className={`snowball-toggle-btn ${typingAutocomplete ? 'active' : ''}`}
                onClick={() => onTypingAutocompleteChange(!typingAutocomplete)}
                title="Show autocomplete suggestions while typing (off by default for stronger active recall)"
              >
                <span>Autocomplete</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Study / Cram Drawer (Non-destructive by default) */}
      {!hubCollapsedMobile && showCustomStudy && (
        <div className="learn-controls-stack">
          <div className="anki-cram-note">
            Custom study drills do <strong>not</strong> alter FSRS intervals.
          </div>

          <div className="learn-hub-actions">
            {troubleCards.length > 0 && (
              <button
                type="button"
                className="btn btn-danger-soft"
                style={{ flex: 1 }}
                onClick={onStartTroubleSpots}
                title="Practice your highest-lapse and highest-difficulty cards without altering schedules"
              >
                <AlertTriangle size={13} />
                <span>
                  Trouble{poolStats.leechCount > 0 ? ` (${poolStats.leechCount} leech)` : ''} ·{' '}
                  {troubleCards.length}
                </span>
              </button>
            )}
            {learnedTotalCount > 0 && (
              <button
                type="button"
                className="btn btn-teal-soft"
                style={{ flex: 1 }}
                disabled={cramMatchesCount === 0}
                onClick={() => onStartCramKnown()}
              >
                <Target size={13} />
                <span>Cram ({cramMatchesCount})</span>
              </button>
            )}
          </div>

          {learnedTotalCount > 0 && (
            <div className="learn-style-row">
              <span className="learn-control-label">Filter</span>
              <div className="segmented-control" role="group" aria-label="Cram card filter">
                {(
                  [
                    ['all-learned', 'All'],
                    ['learning', 'Learning'],
                    ['familiar', 'Young'],
                    ['mastered', 'Mature'],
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

          {queueCounts.newUnseenTotal > queueCounts.newCount && (
            <button
              type="button"
              className="btn"
              style={{ width: '100%', fontSize: 12, padding: '6px 10px' }}
              onClick={() => onAddExtraNewToday(5)}
            >
              <Plus size={13} />
              <span>Increase Today&apos;s New Limit by +5</span>
            </button>
          )}
        </div>
      )}

      {/* Sequential Subregion Decks */}
      {!hubCollapsedMobile && visibleClusters.length > 0 && (
        <div className="learn-cluster-list">
          <div className="lists-section-label">
            <BookOpen size={12} />{' '}
            {selection === 'World'
              ? 'Subregion Decks · North America → Oceania'
              : `Subregion Decks (${visibleClusters.length})`}
          </div>
          <div className="learn-cluster-scroll">
            {visibleClusters.map((cluster, idx) => {
              const prevCluster = idx > 0 ? visibleClusters[idx - 1] : null;
              const showContinentHeader =
                selection === 'World' &&
                (!prevCluster || prevCluster.continent !== cluster.continent);
              const contIndex = LEARNING_CONTINENT_ORDER.indexOf(cluster.continent) + 1;
              const contStats = showContinentHeader ? continentStatsMap[cluster.continent] : null;
              const st = clusterStatsMap.get(cluster.id);
              const q = clusterQueueMap.get(cluster.id);
              if (!st || !q) return null;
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
                  <div className="learn-cluster-row">
                    <button
                      type="button"
                      className="learn-cluster-info learn-cluster-info-btn"
                      onClick={() => {
                        onPreviewCluster(cluster);
                        if (
                          typeof window !== 'undefined' &&
                          window.matchMedia?.('(max-width: 640px)').matches
                        ) {
                          setHubCollapsedMobile(true);
                        }
                      }}
                      aria-label={`Preview ${cluster.name} on globe (${solid} of ${st.total} solid)`}
                    >
                      <div className="learn-cluster-name-row">
                        <strong>{cluster.name}</strong>
                        <span className="cluster-anki-counts" title="New / Learning / Review">
                          {q.newCount > 0 && <span className="cac new">{q.newCount}</span>}
                          {q.learningCount > 0 && (
                            <span className="cac learning">{q.learningCount}</span>
                          )}
                          {q.reviewCount > 0 && <span className="cac review">{q.reviewCount}</span>}
                        </span>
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
                    </button>

                    <div className="learn-cluster-cta">
                      <button
                        type="button"
                        className={`btn ${q.reviewCount + q.learningCount > 0 ? 'btn-amber-soft' : ''}`}
                        style={{ padding: '5px 9px', fontSize: 11.5 }}
                        disabled={q.totalActionable === 0}
                        onClick={() => onStartAnkiStudy(cluster)}
                      >
                        {q.totalActionable > 0 ? 'Study' : 'Done'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!hubCollapsedMobile && (srsStore.totalReviews > 0 || poolStats.suspendedCount > 0) && (
        <div className="learn-hub-footer">
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
            {srsStore.totalReviews.toLocaleString()} reviews
            {poolStats.suspendedCount > 0 ? ` · ${poolStats.suspendedCount} suspended` : ''}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            {poolStats.suspendedCount > 0 && !confirmReset && (
              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '4px 7px', fontSize: 11, color: 'var(--text-secondary)' }}
                onClick={onUnsuspendAll}
                title="Unsuspend all cards in this deck"
              >
                <RotateCcw size={11} />
                <span>Unsuspend</span>
              </button>
            )}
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
                  Confirm
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      </aside>
    </>
  );
}

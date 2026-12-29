import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarClock,
  Clock,
  Flag,
  Flame,
  Globe2,
  GraduationCap,
  Infinity as InfinityIcon,
  Landmark,
  Play,
  Shuffle,
  Target,
  Trash2,
} from 'lucide-react';
import { type Continent, type CountryMeta } from '../../data/countries';
import {
  LEARNING_CONTINENT_ORDER,
  SUBREGION_CLUSTERS,
  getLearnedCountriesByFilter,
  getSrsPoolStats,
  getSrsReviewForecast,
  getTroubleSpotCountries,
  type DrillFilter,
  type LearnBatchSize,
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
  batchSize: LearnBatchSize;
  onBatchSizeChange: (size: LearnBatchSize) => void;
  snowballMix: boolean;
  onSnowballMixChange: (enabled: boolean) => void;
  drillFilter: DrillFilter;
  onDrillFilterChange: (filter: DrillFilter) => void;
  onStartSmartEndless: () => void;
  onStartNextLesson: (cluster?: SubregionCluster) => void;
  onStartDueReview: (cluster?: SubregionCluster) => void;
  onStartDrillKnown: (filter?: DrillFilter) => void;
  onStartTroubleSpots: (countries: CountryMeta[]) => void;
  onPreviewCluster: (cluster: SubregionCluster) => void;
  onResetSrs: () => void;
}

const TRACK_META: Record<LearnTrack, { label: string; icon: typeof Globe2; pinpointLabel: string; typeLabel: string }> = {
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
  batchSize,
  onBatchSizeChange,
  snowballMix,
  onSnowballMixChange,
  drillFilter,
  onDrillFilterChange,
  onStartSmartEndless,
  onStartNextLesson,
  onStartDueReview,
  onStartDrillKnown,
  onStartTroubleSpots,
  onPreviewCluster,
  onResetSrs,
}: LearnHubProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [hubCollapsedMobile, setHubCollapsedMobile] = useState(false);

  const poolStats = useMemo(() => getSrsPoolStats(pool, srsStore, nowMs), [pool, srsStore, nowMs]);
  const forecast = useMemo(() => getSrsReviewForecast(pool, srsStore, nowMs), [pool, srsStore, nowMs]);
  const troubleSpots = useMemo(() => getTroubleSpotCountries(pool, srsStore, 15), [pool, srsStore]);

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
      map[cont] = getSrsPoolStats(COUNTRIES_BY_CONTINENT[cont], srsStore, nowMs);
    }
    return map;
  }, [selection, srsStore, nowMs]);

  const clusterStatsMap = useMemo(() => {
    const map = new Map<string, SrsPoolStats>();
    for (const cluster of visibleClusters) {
      map.set(cluster.id, getSrsPoolStats(cluster.countries, srsStore, nowMs));
    }
    return map;
  }, [visibleClusters, srsStore, nowMs]);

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

  const trackMeta = TRACK_META[learnTrack];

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
            <h2 className="learn-hub-title">
              {selectionLabel} · {trackMeta.label}
            </h2>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              Spaced repetition · saved locally
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-ghost learn-mobile-toggle"
          style={{ padding: '4px 8px', fontSize: 11.5 }}
          aria-expanded={!hubCollapsedMobile}
          onClick={() => setHubCollapsedMobile((v) => !v)}
        >
          {hubCollapsedMobile ? 'Expand' : 'Map'}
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

      {/* Daily Streak & Review Forecast Strip */}
      <div className="learn-streak-forecast">
        <span className="streak-chip" title={`Best study streak: ${studyStreak.bestStreak} days`}>
          <Flame size={12} color="var(--accent-gold)" />
          <strong>{studyStreak.currentStreak}d</strong> streak
        </span>
        <span className="forecast-chip">
          <strong>{studyStreak.todayCount}</strong> today
        </span>
        <span
          className="forecast-chip"
          title="Upcoming cards scheduled for review in this deck"
        >
          <CalendarClock size={12} />
          24h: <strong>{forecast.dueNext24h}</strong> · 7d: <strong>{forecast.dueNext7d}</strong>
        </span>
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
            <span className="legend-dot" style={{ background: 'var(--accent-familiar)' }} />
            <strong>{poolStats.familiarCount}</strong> Familiar
          </span>
          <span className="mleg-item">
            <span className="legend-dot" style={{ background: 'var(--accent-try2)' }} />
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
          title="Intelligent endless stream: reviews known/due cards and unlocks new neighbors as you master old ones"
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

        {troubleSpots.length > 0 && (
          <button
            type="button"
            className="btn btn-danger-soft"
            style={{ flex: 1 }}
            onClick={() => onStartTroubleSpots(troubleSpots)}
            title="Focused drill on your highest-lapse and lowest-ease trouble spots"
          >
            <AlertTriangle size={13} />
            <span>Trouble ({troubleSpots.length})</span>
          </button>
        )}

        {learnedTotalCount > 0 && (
          <button
            type="button"
            className="btn btn-teal-soft"
            style={{ flex: 1 }}
            onClick={() => onStartDrillKnown()}
            disabled={effectiveDrillCount === 0}
            title="Drill already-learned countries right now (ignores SRS timers)"
          >
            <Target size={14} />
            <span>
              Drill{' '}
              {drillFilter === 'all-learned'
                ? 'Known'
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
                aria-pressed={snowballMix}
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
              const contStats = showContinentHeader ? continentStatsMap[cluster.continent] : null;

              const st = clusterStatsMap.get(cluster.id);
              if (!st) return null;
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
                      onClick={() => onPreviewCluster(cluster)}
                      aria-label={`Preview ${cluster.name} on globe (${solid} of ${st.total} solid)`}
                    >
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
                    </button>

                    <div className="learn-cluster-cta">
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
            {srsStore.totalReviews.toLocaleString()} {trackMeta.label.toLowerCase()} reviews
          </span>
          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: '4px 8px', fontSize: 11.5, color: 'var(--text-muted)' }}
              onClick={() => setConfirmReset(true)}
            >
              <Trash2 size={12} />
              <span>Reset Deck</span>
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

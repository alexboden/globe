import { useMemo, useRef, useState } from 'react';
import { BookmarkPlus, Flame, MapPin, RotateCcw, Sparkles, Target, Trophy } from 'lucide-react';
import { type CountryMeta } from '../data/countries';
import type { QuizRecord } from '../game/records';
import { formatTime, type QuizQuestionResult } from '../game/types';
import { useDialogFocusTrap } from '../utils/useDialogFocusTrap';
import { CountryFlag } from './CountryFlag';

type ReviewFilter = 'not-first' | 'missed' | 'missed-or-third' | 'multi-try';

interface SummaryModalProps {
  title: string;
  subtitle: string;
  score: number;
  correctCount: number;
  firstTryCount: number;
  totalCount: number;
  bestStreak: number;
  elapsedSeconds: number;
  personalBest?: QuizRecord | null;
  recordBadges?: string[];
  allRoundCountries: CountryMeta[];
  results: QuizQuestionResult[];
  onFlyToCountry: (countryId: string) => void;
  onPlayAgain: () => void;
  onPracticeCountries: (countries: CountryMeta[]) => void;
  onSaveAsList: (suggestedName: string, countryIds: string[]) => void;
}

function getTrySeverity(r: QuizQuestionResult): 'missed' | 'third' | 'second' {
  if (!r.correct) return 'missed';
  return r.attempts >= 3 ? 'third' : 'second';
}

function getTryLabel(r: QuizQuestionResult): string {
  if (!r.correct) return 'Missed';
  if (r.attempts === 2) return '2nd try';
  if (r.attempts === 3) return '3rd try';
  return `${r.attempts}th try`;
}

export function SummaryModal({
  title,
  subtitle,
  score,
  correctCount,
  firstTryCount,
  totalCount,
  bestStreak,
  elapsedSeconds,
  personalBest,
  recordBadges,
  allRoundCountries,
  results,
  onFlyToCountry,
  onPlayAgain,
  onPracticeCountries,
  onSaveAsList,
}: SummaryModalProps) {
  const panelRef = useRef<HTMLElement | null>(null);
  useDialogFocusTrap(panelRef);

  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const { missed, notFirstTry, missedOrThird, multiTry } = useMemo(() => {
    const m = results.filter((r) => !r.correct);
    const t3 = results.filter((r) => r.correct && r.attempts >= 3);
    const t2 = results.filter((r) => r.correct && r.attempts === 2);
    return {
      missed: m,
      notFirstTry: [...m, ...t3, ...t2],
      missedOrThird: [...m, ...t3],
      multiTry: [...t3, ...t2],
    };
  }, [results]);

  const filterOptions = useMemo(() => {
    const opts: { id: ReviewFilter; label: string; items: QuizQuestionResult[]; listPrefix: string }[] = [];
    if (notFirstTry.length === 0) return opts;

    if (missed.length === notFirstTry.length) {
      opts.push({ id: 'missed', label: `Missed (${missed.length})`, items: missed, listPrefix: 'Missed' });
      return opts;
    }

    opts.push({
      id: 'not-first',
      label: `Missed 1st Try (${notFirstTry.length})`,
      items: notFirstTry,
      listPrefix: 'Missed 1st Try',
    });

    if (missed.length > 0) {
      opts.push({
        id: 'missed',
        label: `Missed (${missed.length})`,
        items: missed,
        listPrefix: 'Missed',
      });
    }

    if (missedOrThird.length > missed.length && missedOrThird.length < notFirstTry.length) {
      opts.push({
        id: 'missed-or-third',
        label: `3rd+ & Missed (${missedOrThird.length})`,
        items: missedOrThird,
        listPrefix: '3rd+ & Missed',
      });
    }

    if (missed.length > 0 && multiTry.length > 0) {
      opts.push({
        id: 'multi-try',
        label: `2nd–3rd Try (${multiTry.length})`,
        items: multiTry,
        listPrefix: 'Multi-Try',
      });
    }

    return opts;
  }, [notFirstTry, missed, missedOrThird, multiTry]);

  const [selectedFilter, setSelectedFilter] = useState<ReviewFilter>('not-first');
  const activeOption =
    filterOptions.find((o) => o.id === selectedFilter) ?? filterOptions[0] ?? null;
  const visibleItems = activeOption ? activeOption.items : [];

  const isCustomSubsetSelected =
    activeOption !== null &&
    activeOption.id !== 'not-first' &&
    activeOption.id !== 'missed';

  return (
    <aside
      ref={panelRef}
      tabIndex={-1}
      className="summary-panel glass-panel hud-interactive"
      role="dialog"
      aria-label="Round summary"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="brand-mark" style={{ width: 34, height: 34 }}>
          <Trophy size={18} />
        </div>
        <div>
          <h2 className="summary-title">{title}</h2>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{subtitle}</div>
        </div>
      </div>

      {recordBadges && recordBadges.length > 0 && (
        <div className="record-banner">
          <Sparkles size={14} />
          <span>{recordBadges.join(' · ')}</span>
        </div>
      )}

      <div className="summary-metrics">
        <div className="metric-box">
          <span className="metric-value" style={{ color: 'var(--accent-emerald)' }}>
            {accuracy}%
          </span>
          <span className="metric-label">Accuracy</span>
        </div>
        <div className="metric-box">
          <span className="metric-value">
            {correctCount}/{totalCount}
          </span>
          <span className="metric-label">
            {firstTryCount < correctCount ? `${firstTryCount} 1st-try` : 'Solved'}
          </span>
        </div>
        <div className="metric-box">
          <span className="metric-value" style={{ color: 'var(--accent-gold)' }}>
            {score}
          </span>
          <span className="metric-label">Score</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--text-secondary)', flexWrap: 'wrap', gap: 6 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Flame size={14} color="var(--accent-gold)" /> {formatTime(elapsedSeconds)}
          {bestStreak > 0 && ` · Streak ${bestStreak}`}
        </span>
        {personalBest ? (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--text-gold-soft)' }}>
            <Trophy size={12} /> Best: {personalBest.bestAccuracy}% · {personalBest.bestScore} pts
          </span>
        ) : (
          <span>Click items below to inspect</span>
        )}
      </div>

      {notFirstTry.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filterOptions.length > 1 ? (
            <div className="summary-filter-pills" role="tablist" aria-label="Filter review countries">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={activeOption?.id === opt.id}
                  className={`summary-filter-pill ${activeOption?.id === opt.id ? 'active' : ''}`}
                  onClick={() => setSelectedFilter(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          ) : (
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: missed.length > 0 ? 'var(--text-danger)' : 'var(--text-warning)',
              }}
            >
              {activeOption?.label}
            </div>
          )}

          <div className="summary-missed-list">
            {visibleItems.map((r) => {
              const severity = getTrySeverity(r);
              return (
                <button
                  key={r.country.id}
                  type="button"
                  className={`missed-row severity-${severity}`}
                  onClick={() => onFlyToCountry(r.country.id)}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                    <CountryFlag iso2={r.country.iso2} size="xs" />
                    <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {r.country.name}
                    </strong>
                  </span>
                  <span className="missed-row-cap" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                    {notFirstTry.length > missed.length && (
                      <span className={`try-badge severity-${severity}`}>
                        {getTryLabel(r)}
                      </span>
                    )}
                    <span>{r.country.capital}</span>
                    <MapPin size={13} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--accent-emerald-soft)',
            border: '1px solid rgba(25, 184, 121, 0.35)',
            color: 'var(--text-success)',
            fontSize: 13.5,
            fontWeight: 500,
          }}
        >
          Flawless expedition — every single country nailed on the 1st try!
        </div>
      )}

      <div className="summary-actions">
        <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={onPlayAgain}>
          <RotateCcw size={15} />
          Play Again
        </button>

        {missed.length > 0 && (
          <button
            type="button"
            className="btn btn-danger-soft"
            style={{ flex: 1 }}
            onClick={() => onPracticeCountries(missed.map((r) => r.country))}
          >
            <Target size={15} />
            Drill Missed ({missed.length})
          </button>
        )}

        {notFirstTry.length > missed.length && (
          <button
            type="button"
            className="btn btn-amber-soft"
            style={{ flex: '1 1 100%' }}
            onClick={() => onPracticeCountries(notFirstTry.map((r) => r.country))}
          >
            <Target size={15} />
            Drill Missed 1st Try ({notFirstTry.length})
          </button>
        )}

        {isCustomSubsetSelected && activeOption && (
          <button
            type="button"
            className="btn"
            style={{ flex: '1 1 100%', fontSize: 12.5 }}
            onClick={() => onPracticeCountries(activeOption.items.map((r) => r.country))}
          >
            <Target size={14} />
            Drill {activeOption.label}
          </button>
        )}
      </div>

      {/* Save review subset or full round as a reusable Practice List for any mode */}
      <div className="summary-list-actions">
        {activeOption && activeOption.items.length > 0 && (
          <button
            type="button"
            className="btn"
            style={{ flex: 1, fontSize: 12, padding: '6px 10px' }}
            onClick={() =>
              onSaveAsList(
                `${activeOption.listPrefix} (${subtitle})`,
                activeOption.items.map((r) => r.country.id),
              )
            }
          >
            <BookmarkPlus size={13} />
            Save {activeOption.listPrefix} ({activeOption.items.length})
          </button>
        )}
        {allRoundCountries.length > 0 && (
          <button
            type="button"
            className="btn"
            style={{ flex: 1, fontSize: 12, padding: '6px 10px' }}
            onClick={() =>
              onSaveAsList(
                `Round Set (${allRoundCountries.length})`,
                allRoundCountries.map((c) => c.id),
              )
            }
          >
            <BookmarkPlus size={13} />
            Save Round ({allRoundCountries.length})
          </button>
        )}
      </div>
    </aside>
  );
}

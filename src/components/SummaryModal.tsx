import { BookmarkPlus, Flame, MapPin, RotateCcw, Sparkles, Target, Trophy } from 'lucide-react';
import { iso2ToFlag, type CountryMeta } from '../data/countries';
import type { QuizRecord } from '../game/records';
import { formatTime } from '../game/types';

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
  missedCountries: CountryMeta[];
  onFlyToCountry: (countryId: string) => void;
  onPlayAgain: () => void;
  onPracticeMissed?: () => void;
  onSaveAsList: (suggestedName: string, countryIds: string[]) => void;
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
  missedCountries,
  onFlyToCountry,
  onPlayAgain,
  onPracticeMissed,
  onSaveAsList,
}: SummaryModalProps) {
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return (
    <aside className="summary-panel glass-panel hud-interactive" aria-label="Round summary">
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
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#fde3b4' }}>
            <Trophy size={12} /> Best: {personalBest.bestAccuracy}% · {personalBest.bestScore} pts
          </span>
        ) : (
          <span>Click missed items to inspect</span>
        )}
      </div>

      {missedCountries.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#fca5a5' }}>
            Missed ({missedCountries.length})
          </div>
          <div className="summary-missed-list">
            {missedCountries.map((c) => (
              <button
                key={c.id}
                type="button"
                className="missed-row"
                onClick={() => onFlyToCountry(c.id)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span>{iso2ToFlag(c.iso2)}</span>
                  <strong>{c.name}</strong>
                </span>
                <span className="missed-row-cap" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span>{c.capital}</span>
                  <MapPin size={13} />
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--accent-emerald-soft)',
            border: '1px solid rgba(25, 184, 121, 0.35)',
            color: '#a7f3d0',
            fontSize: 13.5,
            fontWeight: 500,
          }}
        >
          Flawless expedition — every single country mastered!
        </div>
      )}

      <div className="summary-actions">
        <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={onPlayAgain}>
          <RotateCcw size={15} />
          Play Again
        </button>
        {onPracticeMissed && missedCountries.length > 0 && (
          <button
            type="button"
            className="btn btn-danger-soft"
            style={{ flex: 1 }}
            onClick={onPracticeMissed}
          >
            <Target size={15} />
            Drill Missed ({missedCountries.length})
          </button>
        )}
      </div>

      {/* Save round or missed countries as a reusable Practice List for any mode */}
      <div className="summary-list-actions">
        {missedCountries.length > 0 && (
          <button
            type="button"
            className="btn"
            style={{ flex: 1, fontSize: 12, padding: '6px 10px' }}
            onClick={() =>
              onSaveAsList(
                `Missed (${subtitle})`,
                missedCountries.map((c) => c.id),
              )
            }
          >
            <BookmarkPlus size={13} />
            Save Missed as List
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

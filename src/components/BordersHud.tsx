import { useEffect } from 'react';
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
  XCircle,
} from 'lucide-react';
import { COUNTRY_BY_ID, type CountryMeta } from '../data/countries';
import type { BorderChainChallenge } from '../game/borders';
import type { BordersSubMode, FeedbackMessage } from '../game/types';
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
  onRecenter: () => void;
  onNextChallenge: () => void;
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
  onRecenter,
  onNextChallenge,
}: BordersHudProps) {
  const isDone = subMode === 'chain' ? chainComplete || chainRevealed : neighborsComplete || neighborsRevealed;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing || document.querySelector('.modal-backdrop')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (isDone && !e.shiftKey && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onNextChallenge();
        return;
      }

      if (!isDone) {
        if (e.key === '?') {
          e.preventDefault();
          if (subMode === 'chain') onChainHint();
          else onNeighborsHint();
        } else if (e.key === 'Enter' && e.shiftKey) {
          e.preventDefault();
          if (subMode === 'chain') onChainReveal();
          else onNeighborsReveal();
        } else if (!e.shiftKey && e.code === 'KeyZ' && subMode === 'chain' && chainPath.length > 1) {
          e.preventDefault();
          onChainUndo();
        } else if (!e.shiftKey && e.code === 'KeyC') {
          e.preventDefault();
          onRecenter();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    isDone,
    subMode,
    chainPath.length,
    onNextChallenge,
    onChainHint,
    onNeighborsHint,
    onChainReveal,
    onNeighborsReveal,
    onChainUndo,
    onRecenter,
  ]);

  const progressPct =
    subMode === 'neighbors' && neighborsExpectedIds.length > 0
      ? Math.min(100, (neighborsFoundIds.size / neighborsExpectedIds.length) * 100)
      : chainComplete
        ? 100
        : chainChallenge
          ? Math.min(92, ((chainPath.length - 1) / Math.max(1, chainChallenge.parHops)) * 85)
          : 0;

  return (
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
                        : 'Click adjacent bordering countries on the globe to travel from start to finish'}
                  </div>
                </div>

                <div className="prompt-actions">
                  <button
                    type="button"
                    className="btn"
                    onClick={onRecenter}
                    title="Re-center camera on current frontier (C)"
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
                        title="Step back (Z)"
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
                      <kbd className="kbd-hint dark">Space</kbd>
                    </button>
                  )}
                </div>
              </div>

              {/* Active trail chips */}
              <div className="hint-strip">
                {chainPath.map((id, i) => {
                  const meta = COUNTRY_BY_ID[id];
                  if (!meta) return null;
                  return (
                    <span
                      key={`${id}-${i}`}
                      className={`hint-pill ${i === chainPath.length - 1 ? 'active-frontier' : ''}`}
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
                      ? `All ${neighborsExpectedIds.length} land neighbors found${neighborsMistakes > 0 ? ` · ${neighborsMistakes} wrong clicks` : ' · flawless!'}`
                      : neighborsRevealed
                        ? `Neighbors: ${neighborsExpectedIds.map((id) => COUNTRY_BY_ID[id]?.name ?? id).join(', ')}`
                        : `Click all ${neighborsExpectedIds.length} countries that share a land border with ${neighborsTarget.name}`}
                  </div>
                </div>
              </div>

              <div className="prompt-actions">
                <button
                  type="button"
                  className="btn"
                  onClick={onRecenter}
                  title="Re-center on country (C)"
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
                    <kbd className="kbd-hint dark">Space</kbd>
                  </button>
                )}
              </div>
            </div>

            {neighborsFoundIds.size > 0 && (
              <div className="hint-strip">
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
  );
}

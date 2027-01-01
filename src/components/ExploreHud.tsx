import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  BookOpen,
  Check,
  Compass,
  ExternalLink,
  MapPin,
  Plus,
  Search,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  normalizeGeoText,
} from '../data/countries';
import type { CustomList } from '../game/customLists';
import {
  countryToExploreEntity,
  fetchEnrichedCountryInfo,
  formatAreaKm2,
  formatPopulation,
  getAllSearchableTerritories,
  getBaseEnrichedCountryInfo,
  getWikipediaUrl,
  territoryToExploreEntity,
  type EnrichedCountryInfo,
  type ExploreEntity,
} from '../data/countryInfo';
import type { CountryFact } from '../data/countryFacts';
import { pickRandomCountryFactAsync } from '../data/factsLoader';
import { rankSuggestionMatch } from '../utils/keyboard';
import { useTypeToFocus } from '../utils/useTypeToFocus';
import { CountryFlag } from './CountryFlag';
import { FACT_CATEGORY_LABELS } from './FactCard';

interface ExploreHudProps {
  selectedEntity: ExploreEntity | null;
  customLists: CustomList[];
  onToggleCountryInList: (listId: string, countryId: string) => void;
  onCreateListWithCountry: (countryName: string, countryId: string) => void;
  onSelectEntity: (entity: ExploreEntity | null) => void;
  onSelectCountryById: (countryId: string) => void;
  onFlyRandom: () => void;
  getAreaKm2ForKey: (featureKey: string) => number | undefined;
}

export function ExploreHud({
  selectedEntity,
  customLists,
  onToggleCountryInList,
  onCreateListWithCountry,
  onSelectEntity,
  onSelectCountryById,
  onFlyRandom,
  getAreaKm2ForKey,
}: ExploreHudProps) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [enrichedState, setEnrichedState] = useState<{
    key: string;
    data: EnrichedCountryInfo;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [expandedExtract, setExpandedExtract] = useState(false);
  const [listMenuOpen, setListMenuOpen] = useState(false);
  const [exploreFactState, setExploreFactState] = useState<{
    key: string;
    fact: CountryFact;
  } | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const blurTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
      }
    };
  }, []);

  useTypeToFocus({
    enabled: true,
    inputRef: searchInputRef,
    onChar: (ch) => {
      setQuery((prev) => prev + ch);
      setSelectedIdx(0);
      setFocused(true);
    },
    onBackspace: () => {
      setQuery((prev) => prev.slice(0, -1));
      setSelectedIdx(0);
      setFocused(true);
    },
  });

  const territories = useMemo(() => getAllSearchableTerritories(), []);

  const results = useMemo<ExploreEntity[]>(() => {
    const norm = normalizeGeoText(query);
    if (!norm) return [];

    const buckets: [ExploreEntity[], ExploreEntity[], ExploreEntity[], ExploreEntity[]] = [
      [],
      [],
      [],
      [],
    ];

    for (const c of COUNTRIES) {
      const nameRank = rankSuggestionMatch(norm, c.name, c.aliases);
      if (nameRank !== null) {
        buckets[nameRank].push(countryToExploreEntity(c, getAreaKm2ForKey(c.id)));
      } else if (normalizeGeoText(c.capital).includes(norm)) {
        const capRank = normalizeGeoText(c.capital).startsWith(norm) ? 2 : 3;
        buckets[capRank].push(countryToExploreEntity(c, getAreaKm2ForKey(c.id)));
      }
    }

    for (const t of territories) {
      const key = `terr_${t.id}`;
      const nameRank = rankSuggestionMatch(norm, t.name);
      if (nameRank !== null) {
        buckets[nameRank].push(territoryToExploreEntity(t, key, getAreaKm2ForKey(key)));
      } else if (
        (t.capital && normalizeGeoText(t.capital).includes(norm)) ||
        (t.parentLabel && normalizeGeoText(t.parentLabel).includes(norm))
      ) {
        buckets[3].push(territoryToExploreEntity(t, key, getAreaKm2ForKey(key)));
      }
    }

    return [...buckets[0], ...buckets[1], ...buckets[2], ...buckets[3]].slice(0, 7);
  }, [query, territories, getAreaKm2ForKey]);

  const baseInfo = useMemo(
    () => (selectedEntity ? getBaseEnrichedCountryInfo(selectedEntity) : null),
    [selectedEntity],
  );

  // Fetch Wikipedia summary when selection changes (bundled stats are already available synchronously)
  useEffect(() => {
    if (!selectedEntity) {
      setEnrichedState(null);
      setLoading(false);
      setExpandedExtract(false);
      return;
    }

    const controller = new AbortController();
    const key = selectedEntity.featureKey;
    setLoading(true);
    setEnrichedState({ key, data: getBaseEnrichedCountryInfo(selectedEntity) });
    setExpandedExtract(false);
    setListMenuOpen(false);
    setExploreFactState(null);
    pickRandomCountryFactAsync(selectedEntity.iso2)
      .then((picked) => {
        if (!controller.signal.aborted && picked) {
          setExploreFactState({ key, fact: picked });
        }
      })
      .catch(() => {});

    fetchEnrichedCountryInfo(selectedEntity, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setEnrichedState({ key, data });
          setLoading(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [selectedEntity]);

  const activeEnriched =
    selectedEntity && enrichedState?.key === selectedEntity.featureKey ? enrichedState.data : null;
  const activeExploreFact =
    selectedEntity && exploreFactState?.key === selectedEntity.featureKey
      ? exploreFactState.fact
      : null;
  const info = activeEnriched ?? baseInfo;
  const parentCountry = selectedEntity?.parentCountryId
    ? COUNTRY_BY_ID[selectedEntity.parentCountryId]
    : undefined;

  const displayArea = info?.areaKm2 ?? selectedEntity?.localAreaKm2;
  const density =
    info?.population && displayArea && displayArea > 0
      ? Math.round(info.population / displayArea)
      : undefined;
  const wikiUrl = info?.wikiUrl ?? (selectedEntity ? getWikipediaUrl(selectedEntity.wikiTitle) : '#');

  return (
    <>
      {/* Top-center Search Bar for Explore Atlas */}
      <div className="prompt-stack explore-search-stack">
        <div
          className="input-dock-card glass-panel hud-interactive"
          style={{ width: '100%', padding: '7px 10px 7px 14px' }}
        >
          <Search size={16} color="var(--text-muted)" />
          <input
            ref={searchInputRef}
            type="text"
            className="geo-input explore-search-input"
            value={query}
            onFocus={() => {
              if (blurTimerRef.current !== null) {
                window.clearTimeout(blurTimerRef.current);
                blurTimerRef.current = null;
              }
              setFocused(true);
            }}
            onBlur={() => {
              if (blurTimerRef.current !== null) {
                window.clearTimeout(blurTimerRef.current);
              }
              blurTimerRef.current = window.setTimeout(() => {
                blurTimerRef.current = null;
                setFocused(false);
              }, 160);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                setFocused(false);
                searchInputRef.current?.blur();
                return;
              }
              if (!focused || results.length === 0) return;
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIdx((i) => (i + 1) % results.length);
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIdx((i) => (i - 1 + results.length) % results.length);
              } else if (e.key === 'Enter') {
                e.preventDefault();
                const picked = results[selectedIdx] ?? results[0];
                if (picked) {
                  onSelectEntity(picked);
                  setQuery('');
                  setFocused(false);
                  searchInputRef.current?.blur();
                }
              }
            }}
            aria-label="Search countries, territories, or capitals"
            placeholder="Search any country, territory, or capital…"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            enterKeyHint="search"
            spellCheck={false}
          />
          {query && (
            <button
              type="button"
              className="btn btn-ghost input-clear-btn"
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => {
                setQuery('');
                setSelectedIdx(0);
              }}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
          <button
            type="button"
            className="btn explore-random-btn"
            onClick={onFlyRandom}
            title="Fly to a random country"
            aria-label="Fly to a random country"
          >
            <Shuffle size={14} />
            <span className="explore-random-label">Random</span>
          </button>
        </div>

        {focused && results.length > 0 && (
          <div
            className="suggestions-list glass-panel hud-interactive"
            style={{ width: '100%' }}
            role="listbox"
            aria-label="Search results"
          >
            {results.map((item, idx) => (
              <button
                key={item.featureKey}
                type="button"
                role="option"
                aria-selected={idx === selectedIdx}
                className={`suggestion-item ${idx === selectedIdx ? 'highlighted' : ''}`}
                onMouseEnter={() => setSelectedIdx(idx)}
                onPointerDown={(e) => {
                  e.preventDefault();
                  onSelectEntity(item);
                  setQuery('');
                  setFocused(false);
                  searchInputRef.current?.blur();
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <CountryFlag iso2={item.iso2} size="xs" />
                  <strong>{item.name}</strong>
                </span>
                <span className="suggestion-sub">
                  {item.territoryLabel ?? item.capital ?? item.continent}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Left-Bottom Rich Country & Territory Dossier Card */}
      {selectedEntity ? (
        <aside className="explore-card glass-panel hud-interactive" aria-label="Location dossier">
          <div className="explore-header">
            <div className="explore-title-wrap">
              <CountryFlag iso2={selectedEntity.iso2} size="lg" />
              <div>
                <h2 className="explore-title">{selectedEntity.name}</h2>
                <div className="explore-subtitle-row">
                  {selectedEntity.territoryLabel && (
                    <span className="territory-pill">{selectedEntity.territoryLabel}</span>
                  )}
                  <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    {selectedEntity.subregion}
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: 5 }}
              onClick={() => onSelectEntity(null)}
              aria-label="Close country card"
            >
              <X size={16} />
            </button>
          </div>

          {/* Key Stats Grid */}
          <div className="explore-stats-grid">
            <div className="explore-stat-cell">
              <div className="explore-stat-label">Capital</div>
              <div className="explore-stat-value" style={{ color: 'var(--accent-gold)' }}>
                {selectedEntity.capital ?? 'None'}
              </div>
            </div>

            <div className="explore-stat-cell">
              <div className="explore-stat-label">Population</div>
              <div className="explore-stat-value mono">
                {info?.population ? formatPopulation(info.population) : '—'}
              </div>
            </div>

            <div className="explore-stat-cell">
              <div className="explore-stat-label">Area</div>
              <div className="explore-stat-value mono">
                {displayArea ? formatAreaKm2(displayArea) : '—'}
              </div>
            </div>

            <div className="explore-stat-cell">
              <div className="explore-stat-label">
                {density !== undefined ? 'Density' : 'Continent'}
              </div>
              <div className="explore-stat-value mono">
                {density !== undefined ? `${density.toLocaleString()} / km²` : selectedEntity.continent}
              </div>
            </div>

            {info?.languages && (
              <div className="explore-stat-cell">
                <div className="explore-stat-label">Languages</div>
                <div className="explore-stat-value">{info.languages.join(', ')}</div>
              </div>
            )}

            {(info?.currencies || info?.demonym) && (
              <div className="explore-stat-cell">
                <div className="explore-stat-label">
                  {info?.currencies ? 'Currency' : 'Demonym'}
                </div>
                <div className="explore-stat-value">
                  {info?.currencies ? info.currencies[0] : info?.demonym}
                </div>
              </div>
            )}
          </div>

          {/* Curated Country Fact */}
          {activeExploreFact && (
            <div className="inline-fact-block">
              <div className="inline-fact-top">
                <span className={`fact-cat-pill cat-${activeExploreFact.category}`}>
                  {FACT_CATEGORY_LABELS[activeExploreFact.category]}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost fact-icon-btn"
                  onClick={() => {
                    void pickRandomCountryFactAsync(selectedEntity.iso2, activeExploreFact.text).then(
                      (next) => {
                        if (next) {
                          setExploreFactState({ key: selectedEntity.featureKey, fact: next });
                        }
                      },
                    );
                  }}
                  title="Another fun fact"
                  aria-label="Another fun fact"
                >
                  <Shuffle size={12} />
                </button>
              </div>
              <p className="inline-fact-text">
                <Sparkles size={11} className="fact-sparkle-icon" />
                {activeExploreFact.text}
              </p>
            </div>
          )}

          {/* Wikipedia First Paragraph Overview */}
          <div className="explore-overview">
            <div className="explore-overview-header">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <BookOpen size={12} /> Overview
              </span>
              {info?.landlocked !== undefined && (
                <span className="explore-geo-tag">
                  {info.landlocked ? 'Landlocked' : 'Coastal'}
                </span>
              )}
            </div>

            {loading && !info?.wikiExtract ? (
              <div className="skeleton-paragraph">
                <span className="skeleton-line" style={{ width: '96%' }} />
                <span className="skeleton-line" style={{ width: '91%' }} />
                <span className="skeleton-line" style={{ width: '74%' }} />
              </div>
            ) : info?.wikiExtract ? (
              <>
                <p className={`explore-extract ${expandedExtract ? 'expanded' : ''}`}>
                  {info.wikiExtract}
                </p>
                {info.wikiExtract.length > 260 && (
                  <button
                    type="button"
                    className="extract-toggle-btn"
                    onClick={() => setExpandedExtract((v) => !v)}
                  >
                    {expandedExtract ? 'Show less' : 'Read more'}
                  </button>
                )}
              </>
            ) : (
              <p className="explore-extract">
                {selectedEntity.isTerritory && selectedEntity.territoryLabel
                  ? `${selectedEntity.name} is a ${selectedEntity.territoryLabel.toLowerCase()} located in ${selectedEntity.subregion}.`
                  : `${selectedEntity.name} is located in ${selectedEntity.subregion}, ${selectedEntity.continent}${selectedEntity.capital ? `, with its capital at ${selectedEntity.capital}` : ''}.`}
              </p>
            )}
          </div>

          {/* Action Footer: Wikipedia Link + Add to List + Parent Country Jump */}
          <div className="explore-actions">
            <a
              href={wikiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ flex: 1, textDecoration: 'none' }}
            >
              <span>Read on Wikipedia</span>
              <ExternalLink size={14} />
            </a>

            {!selectedEntity.isTerritory && (
              <button
                type="button"
                className="btn"
                aria-expanded={listMenuOpen}
                onClick={() => setListMenuOpen((v) => !v)}
                title="Add or remove this country from a Practice List"
              >
                <BookmarkPlus size={14} />
                <span>List</span>
              </button>
            )}

            {parentCountry && (
              <button
                type="button"
                className="btn"
                onClick={() => onSelectCountryById(parentCountry.id)}
                title={`Fly to ${parentCountry.name}`}
              >
                <CountryFlag iso2={parentCountry.iso2} size="xs" />
                <span>{parentCountry.name}</span>
              </button>
            )}
          </div>

          {!selectedEntity.isTerritory && listMenuOpen && (
            <div className="explore-list-popover">
              {customLists.map((list) => {
                const inList = list.countryIds.includes(selectedEntity.featureKey);
                return (
                  <button
                    key={list.id}
                    type="button"
                    className={`explore-list-row ${inList ? 'checked' : ''}`}
                    onClick={() => onToggleCountryInList(list.id, selectedEntity.featureKey)}
                  >
                    <span className="picker-check">
                      {inList && <Check size={11} strokeWidth={3} />}
                    </span>
                    <span style={{ flex: 1, textAlign: 'left' }}>{list.name}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      {list.countryIds.length}
                    </span>
                  </button>
                );
              })}
              <button
                type="button"
                className="explore-list-row create"
                onClick={() => {
                  setListMenuOpen(false);
                  onCreateListWithCountry(selectedEntity.name, selectedEntity.featureKey);
                }}
              >
                <Plus size={13} />
                <span>New list starting with {selectedEntity.name}</span>
              </button>
            </div>
          )}

          <div className="explore-footer-hint">
            <MapPin size={12} /> Click any country or territory on the globe to inspect
          </div>
        </aside>
      ) : (
        <div className="bottom-left-badge glass-panel">
          <Compass size={14} color="var(--accent-sky)" />
          <span>Click any country or territory on the 3D globe to view stats &amp; Wikipedia info</span>
        </div>
      )}
    </>
  );
}

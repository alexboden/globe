import { useEffect, useMemo, useState } from 'react';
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
  X,
} from 'lucide-react';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  iso2ToFlag,
  normalizeGeoText,
} from '../data/countries';
import type { CustomList } from '../game/customLists';
import {
  countryToExploreEntity,
  fetchEnrichedCountryInfo,
  formatAreaKm2,
  formatPopulation,
  getAllSearchableTerritories,
  getWikipediaUrl,
  territoryToExploreEntity,
  type EnrichedCountryInfo,
  type ExploreEntity,
} from '../data/countryInfo';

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
  const [enriched, setEnriched] = useState<EnrichedCountryInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [expandedExtract, setExpandedExtract] = useState(false);
  const [listMenuOpen, setListMenuOpen] = useState(false);

  const territories = useMemo(() => getAllSearchableTerritories(), []);

  const results = useMemo<ExploreEntity[]>(() => {
    const norm = normalizeGeoText(query);
    if (!norm) return [];

    const matches: ExploreEntity[] = [];

    for (const c of COUNTRIES) {
      if (
        normalizeGeoText(c.name).includes(norm) ||
        normalizeGeoText(c.capital).includes(norm) ||
        (c.aliases ?? []).some((a) => normalizeGeoText(a).includes(norm))
      ) {
        matches.push(countryToExploreEntity(c, getAreaKm2ForKey(c.id)));
      }
      if (matches.length >= 7) break;
    }

    if (matches.length < 7) {
      for (const t of territories) {
        if (
          normalizeGeoText(t.name).includes(norm) ||
          (t.capital && normalizeGeoText(t.capital).includes(norm)) ||
          (t.parentLabel && normalizeGeoText(t.parentLabel).includes(norm))
        ) {
          const key = `terr_${t.id}`;
          matches.push(territoryToExploreEntity(t, key, getAreaKm2ForKey(key)));
        }
        if (matches.length >= 7) break;
      }
    }

    return matches;
  }, [query, territories, getAreaKm2ForKey]);

  // Fetch Wikipedia summary + REST Countries stats when selection changes
  useEffect(() => {
    if (!selectedEntity) {
      setEnriched(null);
      setLoading(false);
      setExpandedExtract(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setEnriched(null);
    setExpandedExtract(false);
    setListMenuOpen(false);

    fetchEnrichedCountryInfo(selectedEntity, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setEnriched(data);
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

  const parentCountry = selectedEntity?.parentCountryId
    ? COUNTRY_BY_ID[selectedEntity.parentCountryId]
    : undefined;

  const displayArea = enriched?.areaKm2 ?? selectedEntity?.localAreaKm2;
  const density =
    enriched?.population && displayArea && displayArea > 0
      ? Math.round(enriched.population / displayArea)
      : undefined;
  const wikiUrl = enriched?.wikiUrl ?? (selectedEntity ? getWikipediaUrl(selectedEntity.wikiTitle) : '#');

  return (
    <>
      {/* Top-center Search Bar for Explore Atlas */}
      <div className="prompt-stack" style={{ width: 'min(480px, calc(100vw - 32px))' }}>
        <div
          className="input-dock-card glass-panel hud-interactive"
          style={{ width: '100%', padding: '7px 10px 7px 14px' }}
        >
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            className="geo-input"
            style={{ fontSize: 14.5 }}
            value={query}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 160)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any country, territory, or capital..."
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: 5 }}
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
          <button
            type="button"
            className="btn"
            onClick={onFlyRandom}
            title="Fly to a random country"
          >
            <Shuffle size={14} />
            <span>Random</span>
          </button>
        </div>

        {focused && results.length > 0 && (
          <div className="suggestions-list glass-panel hud-interactive" style={{ width: '100%' }}>
            {results.map((item) => (
              <button
                key={item.featureKey}
                type="button"
                className="suggestion-item"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onSelectEntity(item);
                  setQuery('');
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span>{item.iso2 ? iso2ToFlag(item.iso2) : '🗺️'}</span>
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
              <span className="flag-badge">
                {selectedEntity.iso2 ? iso2ToFlag(selectedEntity.iso2) : '🗺️'}
              </span>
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
                {enriched?.population ? (
                  formatPopulation(enriched.population)
                ) : loading ? (
                  <span className="skeleton-inline" />
                ) : (
                  '—'
                )}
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

            {(enriched?.languages || loading) && (
              <div className="explore-stat-cell">
                <div className="explore-stat-label">Languages</div>
                <div className="explore-stat-value">
                  {enriched?.languages ? (
                    enriched.languages.join(', ')
                  ) : (
                    <span className="skeleton-inline" />
                  )}
                </div>
              </div>
            )}

            {(enriched?.currencies || enriched?.demonym || loading) && (
              <div className="explore-stat-cell">
                <div className="explore-stat-label">
                  {enriched?.currencies ? 'Currency' : 'Demonym'}
                </div>
                <div className="explore-stat-value">
                  {enriched?.currencies ? (
                    enriched.currencies[0]
                  ) : enriched?.demonym ? (
                    enriched.demonym
                  ) : (
                    <span className="skeleton-inline" />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Wikipedia First Paragraph Overview */}
          <div className="explore-overview">
            <div className="explore-overview-header">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <BookOpen size={12} /> Overview
              </span>
              {enriched?.landlocked !== undefined && (
                <span className="explore-geo-tag">
                  {enriched.landlocked ? 'Landlocked' : 'Coastal'}
                </span>
              )}
            </div>

            {loading && !enriched?.wikiExtract ? (
              <div className="skeleton-paragraph">
                <span className="skeleton-line" style={{ width: '96%' }} />
                <span className="skeleton-line" style={{ width: '91%' }} />
                <span className="skeleton-line" style={{ width: '74%' }} />
              </div>
            ) : enriched?.wikiExtract ? (
              <>
                <p className={`explore-extract ${expandedExtract ? 'expanded' : ''}`}>
                  {enriched.wikiExtract}
                </p>
                {enriched.wikiExtract.length > 260 && (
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
                <span>{iso2ToFlag(parentCountry.iso2)}</span>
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

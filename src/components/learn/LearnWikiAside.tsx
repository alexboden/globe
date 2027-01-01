import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Shuffle, Sparkles } from 'lucide-react';
import type { CountryMeta } from '../../data/countries';
import type { CountryFact } from '../../data/countryFacts';
import {
  countryToExploreEntity,
  fetchEnrichedCountryInfo,
  formatPopulation,
  getWikipediaUrl,
  type EnrichedCountryInfo,
} from '../../data/countryInfo';
import { COUNTRY_STATS_BY_ISO2 } from '../../data/countryStats';
import { pickRandomCountryFactAsync } from '../../data/factsLoader';
import { CountryFlag } from '../CountryFlag';
import { FACT_CATEGORY_LABELS } from '../FactCard';

interface LearnWikiAsideProps {
  country: CountryMeta;
  prefetchNextCountry?: CountryMeta | null;
}

export function LearnWikiAside({ country, prefetchNextCountry }: LearnWikiAsideProps) {
  const [wikiExpanded, setWikiExpanded] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [wikiState, setWikiState] = useState<{
    countryId: string;
    info: EnrichedCountryInfo;
  } | null>(null);
  const [wikiLoading, setWikiLoading] = useState(false);
  const [factState, setFactState] = useState<{
    countryId: string;
    fact: CountryFact;
  } | null>(null);

  useEffect(() => {
    setWikiExpanded(false);
    setMobileExpanded(false);
    const controller = new AbortController();
    const entity = countryToExploreEntity(country);
    setWikiLoading(true);

    pickRandomCountryFactAsync(country.iso2)
      .then((picked) => {
        if (!controller.signal.aborted && picked) {
          setFactState({ countryId: country.id, fact: picked });
        }
      })
      .catch(() => {});

    fetchEnrichedCountryInfo(entity, controller.signal)
      .then((info) => {
        if (!controller.signal.aborted) {
          setWikiState({ countryId: country.id, info });
          setWikiLoading(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setWikiLoading(false);
      });

    if (prefetchNextCountry) {
      fetchEnrichedCountryInfo(countryToExploreEntity(prefetchNextCountry)).catch(() => {});
    }

    return () => controller.abort();
  }, [country, prefetchNextCountry]);

  const activeInfo = wikiState?.countryId === country.id ? wikiState.info : null;
  const activeFact = factState?.countryId === country.id ? factState.fact : null;
  const wikiUrl = activeInfo?.wikiUrl ?? getWikipediaUrl(countryToExploreEntity(country).wikiTitle);
  const extract = activeInfo?.wikiExtract;
  const stats = COUNTRY_STATS_BY_ISO2[country.iso2.toUpperCase()];

  return (
    <aside
      className={`learn-wiki-aside glass-panel hud-interactive ${mobileExpanded ? 'mobile-expanded' : 'mobile-collapsed'}`}
      aria-label="Country overview"
    >
      <div className="learn-wiki-aside-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0, flex: 1 }}>
          <CountryFlag iso2={country.iso2} size="md" />
          <div style={{ minWidth: 0 }}>
            <div className="learn-wiki-aside-title">{country.name}</div>
            <div className="learn-wiki-aside-sub">
              {country.capital} · {country.subregion}
            </div>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-ghost learn-wiki-mobile-toggle"
          aria-expanded={mobileExpanded}
          onClick={() => setMobileExpanded((v) => !v)}
        >
          <span>{mobileExpanded ? 'Hide' : 'Facts'}</span>
          {mobileExpanded ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
        </button>
      </div>

      <div className="learn-wiki-body">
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

        {activeFact && (
          <div className="inline-fact-block">
            <div className="inline-fact-top">
              <span className={`fact-cat-pill cat-${activeFact.category}`}>
                {FACT_CATEGORY_LABELS[activeFact.category]}
              </span>
              <button
                type="button"
                className="btn btn-ghost fact-icon-btn"
                onClick={() => {
                  void pickRandomCountryFactAsync(country.iso2, activeFact.text).then((next) => {
                    if (next) setFactState({ countryId: country.id, fact: next });
                  });
                }}
                title="Another fun fact"
                aria-label="Another fun fact"
              >
                <Shuffle size={12} />
              </button>
            </div>
            <p className="inline-fact-text">
              <Sparkles size={11} className="fact-sparkle-icon" />
              {activeFact.text}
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
      </div>
    </aside>
  );
}

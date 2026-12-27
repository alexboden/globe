import { Shuffle, Sparkles, X } from 'lucide-react';
import { iso2ToFlag, type CountryMeta } from '../data/countries';
import {
  getCountryFacts,
  type CountryFact,
  type FactCategory,
} from '../data/countryFacts';

export const FACT_CATEGORY_LABELS: Record<FactCategory, string> = {
  geography: 'Geography',
  history: 'History',
  culture: 'Culture',
  nature: 'Nature',
  science: 'Science',
  records: 'Record',
  quirky: 'Quirky',
};

/** Track last shown fact index per country so consecutive views always feel fresh */
const lastFactIndexByIso2 = new Map<string, number>();

export function pickRandomCountryFact(
  iso2: string | undefined,
  avoidText?: string,
): CountryFact | null {
  const facts = getCountryFacts(iso2);
  if (facts.length === 0) return null;
  if (facts.length === 1) return facts[0];

  const key = (iso2 ?? '').toUpperCase();
  const prevIdx = lastFactIndexByIso2.get(key);

  const candidates: number[] = [];
  for (let i = 0; i < facts.length; i++) {
    if (i === prevIdx) continue;
    if (avoidText && facts[i].text === avoidText) continue;
    candidates.push(i);
  }

  const pool = candidates.length > 0 ? candidates : facts.map((_, i) => i);
  const chosenIdx = pool[Math.floor(Math.random() * pool.length)];
  lastFactIndexByIso2.set(key, chosenIdx);
  return facts[chosenIdx];
}

export interface ActiveCountryFact {
  id: number;
  country: CountryMeta;
  fact: CountryFact;
}

interface FactCardProps {
  activeFact: ActiveCountryFact;
  onAnotherFact: () => void;
  onDismiss: () => void;
}

export function FactCard({ activeFact, onAnotherFact, onDismiss }: FactCardProps) {
  const { country, fact } = activeFact;
  const totalForCountry = getCountryFacts(country.iso2).length;

  return (
    <aside
      key={activeFact.id}
      className="fact-toast-card glass-panel hud-interactive"
      aria-label={`Fact about ${country.name}`}
    >
      <div className="fact-card-header">
        <div className="fact-card-title-wrap">
          <span className="fact-card-flag" aria-hidden="true">
            {iso2ToFlag(country.iso2)}
          </span>
          <strong className="fact-card-country">{country.name}</strong>
          <span className={`fact-cat-pill cat-${fact.category}`}>
            {FACT_CATEGORY_LABELS[fact.category]}
          </span>
        </div>

        <div className="fact-card-controls">
          {totalForCountry > 1 && (
            <button
              type="button"
              className="btn btn-ghost fact-icon-btn"
              onClick={onAnotherFact}
              title="Show another fact about this country"
              aria-label="Show another fact"
            >
              <Shuffle size={13} />
            </button>
          )}
          <button
            type="button"
            className="btn btn-ghost fact-icon-btn"
            onClick={onDismiss}
            title="Dismiss fact"
            aria-label="Dismiss fact"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      <p className="fact-card-text">
        <Sparkles size={12} className="fact-sparkle-icon" />
        {fact.text}
      </p>
    </aside>
  );
}

import { Shuffle, Sparkles, X } from 'lucide-react';
import type { CountryMeta } from '../data/countries';
import type { CountryFact, FactCategory } from '../data/countryFacts';
import {
  getCountryFactCountSync,
  pickRandomCountryFactAsync,
  pickRandomCountryFactSync,
} from '../data/factsLoader';
import { CountryFlag } from './CountryFlag';

export const FACT_CATEGORY_LABELS: Record<FactCategory, string> = {
  geography: 'Geography',
  history: 'History',
  culture: 'Culture',
  nature: 'Nature',
  science: 'Science',
  records: 'Record',
  quirky: 'Quirky',
};

export { pickRandomCountryFactAsync, pickRandomCountryFactSync as pickRandomCountryFact };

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
  const totalForCountry = getCountryFactCountSync(country.iso2);

  return (
    <aside
      key={activeFact.id}
      className="fact-toast-card glass-panel hud-interactive"
      aria-label={`Fact about ${country.name}`}
    >
      <div className="fact-card-header">
        <div className="fact-card-title-wrap">
          <CountryFlag iso2={country.iso2} size="xs" />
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

import { useEffect, useState } from 'react';
import { iso2ToFlag } from '../data/countries';

export type FlagSize = 'xs' | 'sm' | 'md' | 'lg' | 'hero';

interface CountryFlagProps {
  iso2?: string;
  label?: string;
  size?: FlagSize;
  className?: string;
}

const SIZE_DIMENSIONS: Record<FlagSize, { width: number; height: number; fontSize: number }> = {
  xs: { width: 18, height: 13, fontSize: 13 },
  sm: { width: 22, height: 16, fontSize: 15 },
  md: { width: 30, height: 21, fontSize: 22 },
  lg: { width: 42, height: 30, fontSize: 28 },
  hero: { width: 84, height: 58, fontSize: 44 },
};

/**
 * Crisp cross-platform SVG flag renderer (solves Windows Chrome/Edge rendering Unicode
 * regional indicator emojis as plain two-letter codes like "US" or "FR") with automatic
 * offline fallback to Unicode emoji.
 */
export function CountryFlag({ iso2, label, size = 'sm', className = '' }: CountryFlagProps) {
  const code = iso2?.trim().toLowerCase() ?? '';
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [code]);

  const dims = SIZE_DIMENSIONS[size];

  if (!code || code.length !== 2) {
    return (
      <span
        className={`country-flag-emoji size-${size} ${className}`}
        style={{ fontSize: dims.fontSize }}
        aria-hidden={!label}
      >
        🗺️
      </span>
    );
  }

  if (imgFailed) {
    return (
      <span
        className={`country-flag-emoji size-${size} ${className}`}
        style={{ fontSize: dims.fontSize }}
        aria-label={label}
        aria-hidden={!label}
      >
        {iso2ToFlag(code)}
      </span>
    );
  }

  const isHighPriority = size === 'hero';
  const loadingMode = size === 'hero' || size === 'lg' ? 'eager' : 'lazy';

  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={label ? `Flag of ${label}` : ''}
      width={dims.width}
      height={dims.height}
      loading={loadingMode}
      fetchPriority={isHighPriority ? 'high' : undefined}
      decoding="async"
      draggable={false}
      onError={() => setImgFailed(true)}
      className={`country-flag-img size-${size} ${className}`}
    />
  );
}

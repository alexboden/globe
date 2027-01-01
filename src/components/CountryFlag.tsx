import { useEffect, useState } from 'react';
import { iso2ToFlag } from '../data/countries';

export type FlagSize = 'xs' | 'sm' | 'md' | 'lg' | 'hero';

interface CountryFlagProps {
  iso2?: string;
  label?: string;
  size?: FlagSize;
  className?: string;
}

const SIZE_DIMENSIONS: Record<FlagSize, { height: number; ultraWideHeight: number; fontSize: number }> = {
  xs: { height: 13, ultraWideHeight: 11, fontSize: 13 },
  sm: { height: 16, ultraWideHeight: 13, fontSize: 15 },
  md: { height: 20, ultraWideHeight: 17, fontSize: 22 },
  lg: { height: 28, ultraWideHeight: 23, fontSize: 28 },
  hero: { height: 54, ultraWideHeight: 44, fontSize: 44 },
};

const NON_RECTANGULAR_FLAGS = new Set(['np']);
const ULTRA_WIDE_FLAGS = new Set(['qa']);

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
  const isNonRectangular = NON_RECTANGULAR_FLAGS.has(code);
  const isUltraWide = ULTRA_WIDE_FLAGS.has(code);
  const height = isUltraWide ? dims.ultraWideHeight : dims.height;

  const classes = [
    'country-flag-img',
    `size-${size}`,
    isNonRectangular ? 'non-rectangular' : '',
    isUltraWide ? 'ultra-wide' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <img
      src={`https://flagcdn.com/${code}.svg`}
      alt={label ? `Flag of ${label}` : ''}
      height={height}
      loading={loadingMode}
      fetchPriority={isHighPriority ? 'high' : undefined}
      decoding="async"
      draggable={false}
      onError={() => setImgFailed(true)}
      className={classes}
    />
  );
}

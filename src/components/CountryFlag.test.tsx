import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { CountryFlag } from './CountryFlag';

afterEach(() => {
  cleanup();
});

describe('CountryFlag', () => {
  it('renders uncropped SVG flags without a fixed width attribute so natural aspect ratios are preserved', () => {
    const { container } = render(<CountryFlag iso2="BY" label="Belarus" size="hero" />);
    const img = container.querySelector('img') as HTMLImageElement;

    expect(img).toBeTruthy();
    expect(img.getAttribute('src')).toBe('https://flagcdn.com/by.svg');
    expect(img.getAttribute('alt')).toBe('Flag of Belarus');
    expect(img.getAttribute('height')).toBe('54');
    expect(img.hasAttribute('width')).toBe(false);
    expect(img.classList.contains('country-flag-img')).toBe(true);
    expect(img.classList.contains('size-hero')).toBe(true);
    expect(img.classList.contains('ultra-wide')).toBe(false);
    expect(img.classList.contains('non-rectangular')).toBe(false);
  });

  it('marks Qatar as ultra-wide with a balanced height and Nepal as non-rectangular', () => {
    const { container: qaContainer } = render(<CountryFlag iso2="QA" size="hero" />);
    const qaImg = qaContainer.querySelector('img') as HTMLImageElement;
    expect(qaImg.classList.contains('ultra-wide')).toBe(true);
    expect(qaImg.getAttribute('height')).toBe('44');
    expect(qaImg.hasAttribute('width')).toBe(false);

    const { container: npContainer } = render(<CountryFlag iso2="NP" size="hero" />);
    const npImg = npContainer.querySelector('img') as HTMLImageElement;
    expect(npImg.classList.contains('non-rectangular')).toBe(true);
    expect(npImg.getAttribute('height')).toBe('54');
    expect(npImg.hasAttribute('width')).toBe(false);
  });

  it('falls back to Unicode emoji when the SVG image fails to load', () => {
    const { container } = render(<CountryFlag iso2="BY" label="Belarus" size="md" />);
    const img = container.querySelector('img') as HTMLImageElement;

    fireEvent.error(img);

    expect(container.querySelector('img')).toBeNull();
    const fallback = container.querySelector('.country-flag-emoji');
    expect(fallback?.textContent).toBe('🇧🇾');
  });

  it('keeps CSS flag rules uncropped (width: auto and no object-fit: cover)', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/styles/app.css'), 'utf8');
    const flagBlocks = css.match(/\.country-flag-img[^{]*\{[^}]*\}/g) ?? [];

    expect(flagBlocks.length).toBeGreaterThan(0);
    for (const block of flagBlocks) {
      expect(block).not.toMatch(/object-fit\s*:\s*cover/);
      expect(block).not.toMatch(/\bwidth\s*:\s*\d+px/);
    }
    expect(flagBlocks[0]).toMatch(/width\s*:\s*auto/);
    expect(flagBlocks[0]).toMatch(/object-fit\s*:\s*contain/);
  });
});

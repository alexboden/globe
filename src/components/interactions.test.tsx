import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { COUNTRIES } from '../data/countries';
import { ExploreHud } from './ExploreHud';
import { QuizHud } from './QuizHud';
import { RecordsModal } from './RecordsModal';
import { SummaryModal } from './SummaryModal';
import { TopBar } from './TopBar';

afterEach(() => {
  cleanup();
});

const oman = COUNTRIES.find((c) => c.name === 'Oman')!;
const romania = COUNTRIES.find((c) => c.name === 'Romania')!;
const guinea = COUNTRIES.find((c) => c.name === 'Guinea')!;
const eqGuinea = COUNTRIES.find((c) => c.name === 'Equatorial Guinea')!;
const sudan = COUNTRIES.find((c) => c.name === 'Sudan')!;
const southSudan = COUNTRIES.find((c) => c.name === 'South Sudan')!;

function extractRuleZIndex(css: string, selector: string): number {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = css.match(new RegExp(`${escaped}\\s*\\{[^}]*?z-index:\\s*(\\d+);`, 's'));
  if (!match) {
    throw new Error(`Could not find z-index for selector "${selector}"`);
  }
  return Number(match[1]);
}

describe('HUD layering and stacking context order', () => {
  it('keeps TopBar above SummaryModal, Explore search above Explore card, and BottomDock above FactCard', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/styles/app.css'), 'utf8');

    const promptStack = extractRuleZIndex(css, '.prompt-stack');
    const factCard = extractRuleZIndex(css, '.fact-toast-card');
    const exploreCard = extractRuleZIndex(css, '.explore-card');
    const bottomDock = extractRuleZIndex(css, '.bottom-dock');
    const summaryPanel = extractRuleZIndex(css, '.summary-panel');
    const exploreSearch = extractRuleZIndex(css, '.prompt-stack.explore-search-stack');
    const globeTooltip = extractRuleZIndex(css, '.globe-tooltip');
    const topBar = extractRuleZIndex(css, '.top-bar');
    const modalBackdrop = extractRuleZIndex(css, '.modal-backdrop');
    const settingToast = extractRuleZIndex(css, '.setting-toast');

    expect(topBar).toBeGreaterThan(summaryPanel);
    expect(topBar).toBeGreaterThan(exploreSearch);
    expect(topBar).toBeGreaterThan(globeTooltip);
    expect(exploreSearch).toBeGreaterThan(exploreCard);
    expect(bottomDock).toBeGreaterThan(factCard);
    expect(bottomDock).toBeGreaterThan(promptStack);
    expect(modalBackdrop).toBeGreaterThan(topBar);
    expect(settingToast).toBeGreaterThan(modalBackdrop);
  });
});

describe('TopBar menu and overlay interactions', () => {
  it('dismisses an open menu when tapping the globe without passing the pointerdown to the canvas', () => {
    const onCanvasPointerDown = vi.fn();
    const { container, getByRole, queryByRole } = render(
      <div>
        <div className="globe-viewport">
          <canvas onPointerDown={onCanvasPointerDown} />
        </div>
        <TopBar
          mode="daily"
          onModeChange={vi.fn()}
          selection="World"
          onSelectionChange={vi.fn()}
          customLists={[]}
          onOpenListsModal={vi.fn()}
          onOpenSettingsModal={vi.fn()}
        />
      </div>,
    );

    const modeTrigger = getByRole('button', { name: /daily/i });
    fireEvent.click(modeTrigger);
    expect(getByRole('menu', { name: 'Game Modes' })).toBeTruthy();

    // Clicking on the globe canvas closes the menu and stops propagation so it cannot trigger a guess
    const canvas = container.querySelector('canvas')!;
    fireEvent.pointerDown(canvas);
    expect(queryByRole('menu', { name: 'Game Modes' })).toBeNull();
    expect(onCanvasPointerDown).not.toHaveBeenCalled();

    // Once menu is closed, globe pointerdown passes through normally
    fireEvent.pointerDown(canvas);
    expect(onCanvasPointerDown).toHaveBeenCalledTimes(1);
  });

  it('closes an open menu on Escape without leaking Escape to background window listeners', () => {
    const backgroundEscape = vi.fn();
    window.addEventListener('keydown', backgroundEscape);

    try {
      const { getByRole, queryByRole } = render(
        <TopBar
          mode="daily"
          onModeChange={vi.fn()}
          selection="World"
          onSelectionChange={vi.fn()}
          customLists={[]}
          onOpenListsModal={vi.fn()}
          onOpenSettingsModal={vi.fn()}
        />,
      );

      const modeTrigger = getByRole('button', { name: /daily/i });
      fireEvent.click(modeTrigger);
      expect(getByRole('menu', { name: 'Game Modes' })).toBeTruthy();

      fireEvent.keyDown(window, { key: 'Escape' });
      expect(queryByRole('menu', { name: 'Game Modes' })).toBeNull();
      expect(backgroundEscape).not.toHaveBeenCalled();
      expect(document.activeElement).toBe(modeTrigger);
    } finally {
      window.removeEventListener('keydown', backgroundEscape);
    }
  });

  it('suppresses QuizHud shortcuts and type-to-focus while a TopBar menu is open or a button is focused', () => {
    const onNextQuestion = vi.fn();
    const onRequestHint = vi.fn();
    const { getByRole } = render(
      <>
        <TopBar
          mode="identify"
          onModeChange={vi.fn()}
          selection="World"
          onSelectionChange={vi.fn()}
          customLists={[]}
          onOpenListsModal={vi.fn()}
          onOpenSettingsModal={vi.fn()}
        />
        <QuizHud
          mode="identify"
          capitalsSubMode="name-capital"
          flagsSubMode="name-country"
          onCapitalsSubModeChange={vi.fn()}
          onFlagsSubModeChange={vi.fn()}
          roundLength={10}
          onRoundLengthChange={vi.fn()}
          pool={[romania, oman]}
          currentTarget={oman}
          questionIndex={0}
          totalQuestions={2}
          score={0}
          streak={0}
          attemptsUsed={0}
          maxAttempts={3}
          hintLevel={0}
          awaitingNext={true}
          wasCorrect={true}
          feedback={null}
          onSubmitText={vi.fn(() => true)}
          onRequestHint={onRequestHint}
          onRevealOrSkip={vi.fn()}
          onNextQuestion={onNextQuestion}
          onRecenter={vi.fn()}
          onRestart={vi.fn()}
        />
      </>,
    );

    // Pressing Enter/Space while focused on Settings button must not advance the quiz
    const settingsBtn = getByRole('button', { name: 'Open settings' });
    settingsBtn.focus();
    fireEvent.keyDown(settingsBtn, { key: 'Enter' });
    fireEvent.keyDown(settingsBtn, { key: ' ' });
    expect(onNextQuestion).not.toHaveBeenCalled();

    // Opening Mode menu suppresses background quiz shortcuts completely
    const modeTrigger = getByRole('button', { name: /identify/i });
    fireEvent.click(modeTrigger);
    expect(getByRole('menu', { name: 'Game Modes' })).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Enter' });
    fireEvent.keyDown(window, { key: '?' });
    expect(onNextQuestion).not.toHaveBeenCalled();
    expect(onRequestHint).not.toHaveBeenCalled();
  });
});

describe('SummaryModal and modal dialog interactions', () => {
  it('does not trap Tab inside non-modal SummaryModal so TopBar and modals remain reachable', () => {
    const onCloseRecords = vi.fn();
    const { getByRole } = render(
      <>
        <SummaryModal
          title="Expedition Complete"
          subtitle="Identify · World"
          score={500}
          correctCount={1}
          firstTryCount={1}
          totalCount={2}
          bestStreak={1}
          elapsedSeconds={30}
          allRoundCountries={[oman, romania]}
          results={[
            { country: oman, correct: true, attempts: 1, usedHint: false },
            { country: romania, correct: false, attempts: 3, usedHint: false },
          ]}
          onFlyToCountry={vi.fn()}
          onPlayAgain={vi.fn()}
          onPracticeCountries={vi.fn()}
          onSaveAsList={vi.fn()}
        />
        <RecordsModal
          records={{
            version: 1,
            quiz: {},
            blitz: {},
            lifetime: {
              totalRoundsCompleted: 0,
              totalCountriesSolved: 0,
              bestAllTimeStreak: 0,
              perfectRounds: 0,
            },
          }}
          onClose={onCloseRecords}
          onClearRecords={vi.fn()}
        />
      </>,
    );

    const closeBtn = getByRole('button', { name: 'Close personal records' });
    closeBtn.focus();
    fireEvent.keyDown(window, { key: 'Tab' });
    // Focus must stay inside RecordsModal rather than being stolen by SummaryModal
    expect(document.activeElement?.closest('.records-modal')).toBeTruthy();

    // Right-click on backdrop does not close; primary pointerDown closes
    const backdrop = getByRole('dialog', { name: 'Personal Records' });
    fireEvent.pointerDown(backdrop, { pointerType: 'mouse', button: 2 });
    expect(onCloseRecords).not.toHaveBeenCalled();

    fireEvent.pointerDown(backdrop, { pointerType: 'mouse', button: 0 });
    expect(onCloseRecords).toHaveBeenCalledTimes(1);
  });
});

describe('Autocomplete ranking and Escape handling', () => {
  it('ranks exact matches above earlier substring matches (Oman over Romania, Guinea over Equatorial Guinea, Sudan over South Sudan)', () => {
    const onSubmitText = vi.fn(() => true);
    const { getByRole, getAllByRole } = render(
      <QuizHud
        mode="identify"
        capitalsSubMode="name-capital"
        flagsSubMode="name-country"
        onCapitalsSubModeChange={vi.fn()}
        onFlagsSubModeChange={vi.fn()}
        roundLength={10}
        onRoundLengthChange={vi.fn()}
        pool={[romania, eqGuinea, southSudan, oman, guinea, sudan]}
        currentTarget={oman}
        questionIndex={0}
        totalQuestions={6}
        score={0}
        streak={0}
        attemptsUsed={0}
        maxAttempts={3}
        hintLevel={0}
        awaitingNext={false}
        wasCorrect={null}
        feedback={null}
        onSubmitText={onSubmitText}
        onRequestHint={vi.fn()}
        onRevealOrSkip={vi.fn()}
        onNextQuestion={vi.fn()}
        onRecenter={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    fireEvent.click(getByRole('button', { name: /auto off/i }));
    const input = getByRole('textbox', { name: 'Country name' });

    fireEvent.change(input, { target: { value: 'Oman' } });
    expect(getAllByRole('option')[0].textContent).toContain('Oman');

    fireEvent.change(input, { target: { value: 'Guinea' } });
    expect(getAllByRole('option')[0].textContent).toContain('Guinea');
    expect(getAllByRole('option')[0].textContent).not.toContain('Equatorial');

    fireEvent.change(input, { target: { value: 'Sudan' } });
    expect(getAllByRole('option')[0].textContent).toContain('Sudan');
    expect(getAllByRole('option')[0].textContent).not.toContain('South');

    // Pressing Enter submits the exact match "Sudan", not "South Sudan"
    fireEvent.submit(input.closest('form')!);
    expect(onSubmitText).toHaveBeenCalledWith('Sudan');
  });

  it('blurs Explore search on Escape even when there are zero results and ranks Oman above Romania', () => {
    const { getByRole, getAllByRole } = render(
      <ExploreHud
        selectedEntity={null}
        customLists={[]}
        onToggleCountryInList={vi.fn()}
        onCreateListWithCountry={vi.fn()}
        onSelectEntity={vi.fn()}
        onSelectCountryById={vi.fn()}
        onFlyRandom={vi.fn()}
        getAreaKm2ForKey={() => undefined}
      />,
    );

    const input = getByRole('textbox', { name: /search countries/i });
    input.focus();
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'Oman' } });
    expect(getAllByRole('option')[0].textContent).toContain('Oman');

    fireEvent.change(input, { target: { value: 'zzzzzz' } });
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(document.activeElement).not.toBe(input);
  });
});

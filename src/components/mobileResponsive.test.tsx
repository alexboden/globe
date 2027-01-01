import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { COUNTRIES } from '../data/countries';
import { sanitizePreferences } from '../game/preferences';
import { createEmptySrsStore } from '../game/srs';
import { BlitzHud } from './BlitzHud';
import { BordersHud } from './BordersHud';
import { ExploreHud } from './ExploreHud';
import { LearnHub } from './learn/LearnHub';
import { LearnWikiAside } from './learn/LearnWikiAside';
import { QuizHud } from './QuizHud';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const france = COUNTRIES.find((c) => c.name === 'France')!;
const germany = COUNTRIES.find((c) => c.name === 'Germany')!;

describe('Mobile-friendly view behaviors', () => {
  it('LearnWikiAside toggles mobile collapsed/expanded state and resets when country changes', () => {
    const { container, getByRole, rerender } = render(<LearnWikiAside country={france} />);

    const aside = container.querySelector('.learn-wiki-aside');
    expect(aside?.classList.contains('mobile-collapsed')).toBe(true);

    const toggle = getByRole('button', { name: /facts/i });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(toggle);
    expect(aside?.classList.contains('mobile-expanded')).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    // Switching country collapses the mobile panel again so the globe stays unobstructed
    rerender(<LearnWikiAside country={germany} />);
    expect(aside?.classList.contains('mobile-collapsed')).toBe(true);
  });

  it('BordersHud stacks route headline and subtext in borders-route-copy and renders typing dock', () => {
    const onSubmitCountry = vi.fn(() => true);
    const { container, getByRole } = render(
      <BordersHud
        subMode="chain"
        onSubModeChange={vi.fn()}
        chainChallenge={{
          start: france,
          end: germany,
          optimalPath: [france.id, germany.id],
          parHops: 1,
        }}
        chainPath={[france.id]}
        chainComplete={false}
        chainRevealed={false}
        chainMistakes={0}
        onChainUndo={vi.fn()}
        onChainHint={vi.fn()}
        onChainReveal={vi.fn()}
        neighborsTarget={null}
        neighborsExpectedIds={[]}
        neighborsFoundIds={new Set()}
        neighborsComplete={false}
        neighborsRevealed={false}
        neighborsMistakes={0}
        onNeighborsHint={vi.fn()}
        onNeighborsReveal={vi.fn()}
        roundsSolved={0}
        feedback={null}
        onSubmitCountry={onSubmitCountry}
        onRecenter={vi.fn()}
        onNextChallenge={vi.fn()}
      />,
    );

    const routeCopy = container.querySelector('.prompt-target-wrap > .borders-route-copy');
    expect(routeCopy).toBeTruthy();
    expect(routeCopy?.querySelector('.borders-route-headline')).toBeTruthy();
    expect(routeCopy?.querySelector('.prompt-subtext')).toBeTruthy();
    expect(container.querySelector('.hint-strip.borders-trail-strip')).toBeTruthy();
    expect(container.querySelector('.bottom-dock input.geo-input')).toBeTruthy();

    // Autocomplete option submits on pointerDown when Auto is toggled ON
    fireEvent.click(getByRole('button', { name: /auto off/i }));
    const input = getByRole('textbox', { name: /type a country bordering france/i });
    fireEvent.change(input, { target: { value: 'Germ' } });

    const option = getByRole('option', { name: /germany/i });
    fireEvent.pointerDown(option);
    expect(onSubmitCountry).toHaveBeenCalledWith('Germany');
  });

  it('ExploreHud uses responsive class instead of inline width and selects suggestion on pointerDown', () => {
    const onSelectEntity = vi.fn();
    const { container, getByRole } = render(
      <ExploreHud
        selectedEntity={null}
        customLists={[]}
        onToggleCountryInList={vi.fn()}
        onCreateListWithCountry={vi.fn()}
        onSelectEntity={onSelectEntity}
        onSelectCountryById={vi.fn()}
        onFlyRandom={vi.fn()}
        getAreaKm2ForKey={() => undefined}
      />,
    );

    const searchStack = container.querySelector('.prompt-stack.explore-search-stack') as HTMLElement;
    expect(searchStack).toBeTruthy();
    expect(searchStack.style.width).toBe('');

    const input = getByRole('textbox', { name: /search countries/i });
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'France' } });

    const option = getByRole('option', { name: /france/i });
    fireEvent.pointerDown(option);
    expect(onSelectEntity).toHaveBeenCalledTimes(1);
    expect(onSelectEntity.mock.calls[0][0].name).toBe('France');
  });

  it('BlitzHud applies is-finished class on progress drawer when session finishes', () => {
    const { container } = render(
      <BlitzHud
        pool={[france, germany]}
        foundIds={new Set([france.id])}
        duration={0}
        onDurationChange={vi.fn()}
        elapsedSeconds={12}
        finished={true}
        autoPan={false}
        onToggleAutoPan={vi.fn()}
        feedback={null}
        onInputChange={() => 'none'}
        onSubmitInput={() => false}
        onGiveUp={vi.fn()}
        onReset={vi.fn()}
        onFlyToCountry={vi.fn()}
        onSaveAsList={vi.fn()}
      />,
    );

    expect(container.querySelector('.blitz-drawer.is-finished')).toBeTruthy();
    expect(container.querySelector('.bottom-dock')).toBeNull();
  });

  it('QuizHud submits autocomplete suggestion on pointerDown for touch reliability', () => {
    const onSubmitText = vi.fn(() => true);
    const { getByRole } = render(
      <QuizHud
        mode="identify"
        capitalsSubMode="name-capital"
        flagsSubMode="name-country"
        onCapitalsSubModeChange={vi.fn()}
        onFlagsSubModeChange={vi.fn()}
        roundLength={10}
        onRoundLengthChange={vi.fn()}
        pool={[france, germany]}
        currentTarget={france}
        questionIndex={0}
        totalQuestions={2}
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
    const input = getByRole('textbox', { name: /country name/i });
    fireEvent.change(input, { target: { value: 'Fran' } });

    const option = getByRole('option', { name: /france/i });
    fireEvent.pointerDown(option);
    expect(onSubmitText).toHaveBeenCalledWith('France');
  });

  it('LearnHub renders opaque mobile backdrop when expanded and hides it when toggled to Map view', () => {
    const { container, getByRole } = render(
      <LearnHub
        pool={[france, germany]}
        selection="World"
        selectionLabel="World"
        srsStore={createEmptySrsStore()}
        learnTrack="countries"
        onLearnTrackChange={vi.fn()}
        studyStreak={{ currentStreak: 1, bestStreak: 1, todayCount: 5, activeDaysTotal: 1 }}
        nowMs={Date.now()}
        recallStyle="mixed"
        onRecallStyleChange={vi.fn()}
        dailyNewLimit={10}
        onDailyNewLimitChange={vi.fn()}
        burySiblings={true}
        onBurySiblingsChange={vi.fn()}
        typingAutocomplete={false}
        onTypingAutocompleteChange={vi.fn()}
        drillFilter="all-learned"
        onDrillFilterChange={vi.fn()}
        onStartAnkiStudy={vi.fn()}
        onAddExtraNewToday={vi.fn()}
        onStartCramKnown={vi.fn()}
        onStartTroubleSpots={vi.fn()}
        onPreviewCluster={vi.fn()}
        onUnsuspendAll={vi.fn()}
        onResetSrs={vi.fn()}
      />,
    );

    expect(container.querySelector('.learn-hub-mobile-backdrop')).toBeTruthy();
    const mapBtn = getByRole('button', { name: /map/i });
    fireEvent.click(mapBtn);

    expect(container.querySelector('.learn-hub-mobile-backdrop')).toBeNull();
    expect(container.querySelector('.learn-hub-panel.collapsed-mobile')).toBeTruthy();
    expect(getByRole('button', { name: /deck/i })).toBeTruthy();
  });

  it('keeps typing input focusable (readOnly, not disabled) during awaitingNext, applies mobile keyboard attributes, and clears cleanly', () => {
    const onNextQuestion = vi.fn();
    const onSubmitText = vi.fn(() => false);
    const { getByRole, queryByRole, rerender } = render(
      <QuizHud
        mode="identify"
        capitalsSubMode="name-capital"
        flagsSubMode="name-country"
        onCapitalsSubModeChange={vi.fn()}
        onFlagsSubModeChange={vi.fn()}
        roundLength={10}
        onRoundLengthChange={vi.fn()}
        pool={[france, germany]}
        currentTarget={france}
        questionIndex={0}
        totalQuestions={2}
        score={0}
        streak={0}
        attemptsUsed={0}
        maxAttempts={3}
        hintLevel={0}
        awaitingNext={false}
        wasCorrect={null}
        feedback={null}
        typingAutocomplete={true}
        onTypingAutocompleteChange={vi.fn()}
        onSubmitText={onSubmitText}
        onRequestHint={vi.fn()}
        onRevealOrSkip={vi.fn()}
        onNextQuestion={onNextQuestion}
        onRecenter={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    const input = getByRole('textbox', { name: /country name/i }) as HTMLInputElement;
    expect(input.getAttribute('autocorrect')).toBe('off');
    expect(input.getAttribute('autocapitalize')).toBe('none');
    expect(input.getAttribute('enterkeyhint')).toBe('go');
    expect(input.disabled).toBe(false);

    // Requires 2+ characters before showing autocomplete suggestions
    fireEvent.change(input, { target: { value: 'F' } });
    expect(queryByRole('listbox')).toBeNull();

    fireEvent.change(input, { target: { value: 'Fr' } });
    expect(getByRole('option', { name: /france/i })).toBeTruthy();

    // Clear button resets value without blurring the input
    input.focus();
    const clearBtn = getByRole('button', { name: /clear input/i });
    const pdEvent = new PointerEvent('pointerdown', { bubbles: true, cancelable: true });
    clearBtn.dispatchEvent(pdEvent);
    expect(pdEvent.defaultPrevented).toBe(true);
    fireEvent.click(clearBtn);
    expect(input.value).toBe('');
    expect(document.activeElement).toBe(input);

    // During awaitingNext, input stays enabled (readOnly) so virtual keyboard doesn't yo-yo
    rerender(
      <QuizHud
        mode="identify"
        capitalsSubMode="name-capital"
        flagsSubMode="name-country"
        onCapitalsSubModeChange={vi.fn()}
        onFlagsSubModeChange={vi.fn()}
        roundLength={10}
        onRoundLengthChange={vi.fn()}
        pool={[france, germany]}
        currentTarget={france}
        questionIndex={0}
        totalQuestions={2}
        score={100}
        streak={1}
        attemptsUsed={1}
        maxAttempts={3}
        hintLevel={0}
        awaitingNext={true}
        wasCorrect={true}
        feedback={null}
        typingAutocomplete={true}
        onTypingAutocompleteChange={vi.fn()}
        onSubmitText={onSubmitText}
        onRequestHint={vi.fn()}
        onRevealOrSkip={vi.fn()}
        onNextQuestion={onNextQuestion}
        onRecenter={vi.fn()}
        onRestart={vi.fn()}
      />,
    );

    expect(input.disabled).toBe(false);
    expect(input.readOnly).toBe(true);
    expect(input.getAttribute('enterkeyhint')).toBe('next');

    // Pressing Enter while focused on readOnly input advances exactly once
    input.focus();
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onNextQuestion).toHaveBeenCalledTimes(1);
  });

  it('defaults persisted typing autocomplete ON for coarse pointers and avoids input.select() on wrong guesses on touch', () => {
    const matchMediaMock = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(pointer: coarse)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    vi.stubGlobal('matchMedia', matchMediaMock);

    // Fresh preferences default autocomplete ON for touch devices, while honoring explicit false
    expect(sanitizePreferences({}).learnTypingAutocomplete).toBe(true);
    expect(sanitizePreferences({ learnTypingAutocomplete: false }).learnTypingAutocomplete).toBe(
      false,
    );

    const onSubmitText = vi.fn(() => false);
    const { getByRole } = render(
      <QuizHud
        mode="identify"
        capitalsSubMode="name-capital"
        flagsSubMode="name-country"
        onCapitalsSubModeChange={vi.fn()}
        onFlagsSubModeChange={vi.fn()}
        roundLength={10}
        onRoundLengthChange={vi.fn()}
        pool={[france, germany]}
        currentTarget={france}
        questionIndex={0}
        totalQuestions={2}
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

    // Auto starts ON on coarse pointers
    expect(getByRole('button', { name: /auto on/i })).toBeTruthy();

    // Wrong guess does not trigger input.select() on touch devices (prevents iOS Copy/Look Up popup)
    const input = getByRole('textbox', { name: /country name/i }) as HTMLInputElement;
    const selectSpy = vi.spyOn(input, 'select');
    fireEvent.change(input, { target: { value: 'Wrongland' } });
    fireEvent.submit(input.closest('form')!);
    expect(onSubmitText).toHaveBeenCalledWith('Wrongland');
    expect(selectSpy).not.toHaveBeenCalled();
  });
});

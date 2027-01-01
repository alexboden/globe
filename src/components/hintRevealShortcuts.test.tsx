import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { COUNTRIES } from '../data/countries';
import { BordersHud } from './BordersHud';
import { QuizHud } from './QuizHud';

afterEach(() => {
  cleanup();
});

const france = COUNTRIES.find((c) => c.name === 'France')!;
const germany = COUNTRIES.find((c) => c.name === 'Germany')!;

function renderQuizHud(overrides: Partial<Parameters<typeof QuizHud>[0]> = {}) {
  const onRequestHint = vi.fn();
  const onRevealOrSkip = vi.fn();
  const onNextQuestion = vi.fn();
  const onSubmitText = vi.fn(() => false);

  const utils = render(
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
      totalQuestions={10}
      score={0}
      streak={0}
      attemptsUsed={0}
      maxAttempts={3}
      hintLevel={0}
      awaitingNext={false}
      wasCorrect={null}
      feedback={null}
      onSubmitText={onSubmitText}
      onRequestHint={onRequestHint}
      onRevealOrSkip={onRevealOrSkip}
      onNextQuestion={onNextQuestion}
      onRecenter={vi.fn()}
      onRestart={vi.fn()}
      {...overrides}
    />,
  );

  return { ...utils, onRequestHint, onRevealOrSkip, onNextQuestion, onSubmitText };
}

describe('Hint (?) and Reveal (Shift+Enter) keyboard shortcuts', () => {
  it('triggers hint on ? and reveal on Shift+Enter in typing mode without inserting ? into input', () => {
    const { container, onRequestHint, onRevealOrSkip, onSubmitText } = renderQuizHud({
      mode: 'identify',
    });

    const input = container.querySelector('input.geo-input') as HTMLInputElement;
    expect(input).toBeTruthy();

    // Even when input is NOT focused, pressing ? triggers hint and is ignored by useTypeToFocus
    fireEvent.keyDown(window, { key: '?', shiftKey: true });
    expect(onRequestHint).toHaveBeenCalledTimes(1);
    expect(input.value).toBe('');

    // When input IS focused, ? triggers hint (preventDefault stops char insertion) and Shift+Enter reveals
    input.focus();
    const hintEv = new KeyboardEvent('keydown', { key: '?', shiftKey: true, bubbles: true, cancelable: true });
    input.dispatchEvent(hintEv);
    expect(hintEv.defaultPrevented).toBe(true);
    expect(onRequestHint).toHaveBeenCalledTimes(2);

    const revealEv = new KeyboardEvent('keydown', {
      key: 'Enter',
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    input.dispatchEvent(revealEv);
    expect(revealEv.defaultPrevented).toBe(true);
    expect(onRevealOrSkip).toHaveBeenCalledTimes(1);
    expect(onSubmitText).not.toHaveBeenCalled();

    // Old Option+H / Option+R bindings no longer trigger
    fireEvent.keyDown(window, { code: 'KeyH', key: 'h', altKey: true });
    fireEvent.keyDown(window, { code: 'KeyR', key: 'r', altKey: true });
    expect(onRequestHint).toHaveBeenCalledTimes(2);
    expect(onRevealOrSkip).toHaveBeenCalledTimes(1);
  });

  it('prevents ? from typing into input even when max hints are already shown', () => {
    const { container, onRequestHint } = renderQuizHud({ mode: 'identify', hintLevel: 2 });
    const input = container.querySelector('input.geo-input') as HTMLInputElement;
    input.focus();

    const ev = new KeyboardEvent('keydown', { key: '?', shiftKey: true, bubbles: true, cancelable: true });
    input.dispatchEvent(ev);
    expect(ev.defaultPrevented).toBe(true);
    expect(onRequestHint).not.toHaveBeenCalled();
  });

  it('does not advance on Shift+Enter when awaitingNext, only on plain Enter', () => {
    const { onNextQuestion } = renderQuizHud({ mode: 'pinpoint', awaitingNext: true });

    fireEvent.keyDown(window, { key: 'Enter', shiftKey: true });
    expect(onNextQuestion).not.toHaveBeenCalled();

    fireEvent.keyDown(window, { key: 'Enter' });
    expect(onNextQuestion).toHaveBeenCalledTimes(1);
  });

  it('triggers hint on ? and reveal on Shift+Enter in BordersHud typing mode without blocking letters', () => {
    const onChainHint = vi.fn();
    const onChainReveal = vi.fn();
    const onChainUndo = vi.fn();
    const onRecenter = vi.fn();
    const onNextChallenge = vi.fn();
    const onSubmitCountry = vi.fn(() => true);

    const { container } = render(
      <BordersHud
        subMode="chain"
        onSubModeChange={vi.fn()}
        chainChallenge={{
          start: france,
          end: germany,
          optimalPath: [france.id, germany.id],
          parHops: 1,
        }}
        chainPath={[france.id, germany.id]}
        chainComplete={false}
        chainRevealed={false}
        chainMistakes={0}
        onChainUndo={onChainUndo}
        onChainHint={onChainHint}
        onChainReveal={onChainReveal}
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
        onRecenter={onRecenter}
        onNextChallenge={onNextChallenge}
      />,
    );

    const input = container.querySelector('input.geo-input') as HTMLInputElement;
    expect(input).toBeTruthy();

    fireEvent.keyDown(window, { key: '?', shiftKey: true });
    expect(onChainHint).toHaveBeenCalledTimes(1);
    expect(input.value).toBe('');

    // When input is focused, ? and Shift+Enter still trigger hint/reveal without submitting
    input.focus();
    const hintEv = new KeyboardEvent('keydown', { key: '?', shiftKey: true, bubbles: true, cancelable: true });
    input.dispatchEvent(hintEv);
    expect(hintEv.defaultPrevented).toBe(true);
    expect(onChainHint).toHaveBeenCalledTimes(2);

    const revealEv = new KeyboardEvent('keydown', {
      key: 'Enter',
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    input.dispatchEvent(revealEv);
    expect(revealEv.defaultPrevented).toBe(true);
    expect(onChainReveal).toHaveBeenCalledTimes(1);
    expect(onSubmitCountry).not.toHaveBeenCalled();

    // Bare H / R / C / Z keys do NOT trigger shortcuts (they must be available for typing country names)
    fireEvent.keyDown(window, { code: 'KeyH', key: 'h' });
    fireEvent.keyDown(window, { code: 'KeyR', key: 'r' });
    fireEvent.keyDown(window, { code: 'KeyC', key: 'c' });
    fireEvent.keyDown(window, { code: 'KeyZ', key: 'z' });
    expect(onChainHint).toHaveBeenCalledTimes(2);
    expect(onChainReveal).toHaveBeenCalledTimes(1);
    expect(onRecenter).not.toHaveBeenCalled();
    expect(onChainUndo).not.toHaveBeenCalled();

    // Alt+C and Alt+Z trigger recenter and undo
    fireEvent.keyDown(window, { code: 'KeyC', key: 'c', altKey: true });
    fireEvent.keyDown(window, { code: 'KeyZ', key: 'z', altKey: true });
    expect(onRecenter).toHaveBeenCalledTimes(1);
    expect(onChainUndo).toHaveBeenCalledTimes(1);
  });
});

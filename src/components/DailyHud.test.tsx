import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  generateDailyChallenge,
  type DailyCompletionRecord,
} from '../game/daily';
import { DailyHud } from './DailyHud';

const copyMock = vi.fn<(_text: string) => Promise<boolean>>();

vi.mock('../utils/browser', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../utils/browser')>();
  return {
    ...actual,
    copyTextToClipboard: (text: string) => copyMock(text),
  };
});

afterEach(() => {
  cleanup();
  copyMock.mockReset();
});

const dateKey = '2026-12-29';
const questions = generateDailyChallenge(dateKey);

function renderDailyHud(overrides: Partial<Parameters<typeof DailyHud>[0]> = {}) {
  const onNotify = vi.fn();
  const onPlayToday = vi.fn();
  const utils = render(
    <DailyHud
      dateKey={dateKey}
      dailyStreak={3}
      questions={questions}
      currentIndex={0}
      entries={[]}
      score={0}
      attemptsUsed={0}
      maxAttempts={1}
      hintLevel={0}
      awaitingNext={false}
      wasCorrect={null}
      completedRecord={null}
      feedback={null}
      onSubmitText={vi.fn(() => false)}
      onRequestHint={vi.fn()}
      onRevealOrSkip={vi.fn()}
      onNextQuestion={vi.fn()}
      onRecenter={vi.fn()}
      onFlyToCountry={vi.fn()}
      onPlayToday={onPlayToday}
      onNotify={onNotify}
      {...overrides}
    />,
  );
  return { ...utils, onNotify, onPlayToday };
}

describe('DailyHud copy link & copy results', () => {
  it('copies the /daily shareable link from the active challenge header (even when already on /daily)', async () => {
    window.history.replaceState({}, '', '/daily');
    copyMock.mockResolvedValue(true);
    const { getByRole, onNotify } = renderDailyHud();

    fireEvent.click(getByRole('button', { name: 'Copy daily challenge link' }));

    await waitFor(() => {
      expect(copyMock).toHaveBeenCalledTimes(1);
    });
    expect(copyMock.mock.calls[0][0]).toMatch(/\/daily$/);
    expect(copyMock.mock.calls[0][0]).not.toContain('/daily/daily');
    expect(copyMock.mock.calls[0][0]).not.toContain('?daily=');
    expect(onNotify).toHaveBeenCalledWith('Copied daily challenge link to clipboard');
    window.history.replaceState({}, '', '/');
  });

  it('copies formatted results with link and standalone link from the completed summary', async () => {
    copyMock.mockResolvedValue(true);
    const completedRecord: DailyCompletionRecord = {
      dateKey,
      score: 1120,
      correctCount: 9,
      totalCount: 10,
      elapsedSeconds: 74,
      completedAt: Date.now(),
      entries: questions.map((q, idx) => ({
        countryId: q.country.id,
        kind: q.kind,
        correct: idx !== 4,
        attempts: idx === 2 ? 3 : 1,
        usedHint: idx === 2,
      })),
    };

    const { getByRole, queryByRole, container, onNotify } = renderDailyHud({ completedRecord });

    // No replay button on completed daily summary
    expect(queryByRole('button', { name: /replay/i })).toBeNull();

    // Visual square for 3rd-try-with-hint (index 2) must be sq-hard (orange), not sq-good (yellow)
    const squares = container.querySelectorAll('.daily-squares-row .daily-sq');
    expect(squares[2].classList.contains('sq-hard')).toBe(true);

    // Copy Results includes score, emoji squares, AND daily link
    fireEvent.click(getByRole('button', { name: 'Copy Results' }));
    await waitFor(() => {
      expect(copyMock).toHaveBeenCalledTimes(1);
    });
    const resultsText = copyMock.mock.calls[0][0];
    expect(resultsText).toContain(`Globe Daily · ${dateKey}`);
    expect(resultsText).toContain('9/10 · 1120 pts · 1:14');
    expect(resultsText).toContain('🟩🟩🟧🟩🟥🟩🟩🟩🟩🟩');
    expect(resultsText).toMatch(/\/daily$/);
    expect(resultsText).not.toContain('?daily=');
    expect(onNotify).toHaveBeenCalledWith('Copied daily results & link to clipboard');

    // Copy Link copies only the direct /daily URL
    fireEvent.click(getByRole('button', { name: 'Copy Link' }));
    await waitFor(() => {
      expect(copyMock).toHaveBeenCalledTimes(2);
    });
    const linkText = copyMock.mock.calls[1][0];
    expect(linkText).toMatch(/\/daily$/);
    expect(linkText).not.toContain('?daily=');
    expect(linkText).not.toContain('\n');
    expect(onNotify).toHaveBeenCalledWith('Copied daily challenge link to clipboard');
  });

  it('shows a single-chance indicator instead of multi-strike dots when maxAttempts is 1', () => {
    const { container, rerender } = renderDailyHud({ currentIndex: 0, maxAttempts: 1 });
    expect(container.textContent).toContain('1 chance');
    expect(container.querySelector('.strike-dots')).toBeNull();

    // Identify (index 1) and Flags (index 2) also show the 1 chance prompt
    rerender(
      <DailyHud
        dateKey={dateKey}
        dailyStreak={3}
        questions={questions}
        currentIndex={1}
        entries={[]}
        score={0}
        attemptsUsed={0}
        maxAttempts={1}
        hintLevel={0}
        awaitingNext={false}
        wasCorrect={null}
        completedRecord={null}
        feedback={null}
        onSubmitText={vi.fn(() => false)}
        onRequestHint={vi.fn()}
        onRevealOrSkip={vi.fn()}
        onNextQuestion={vi.fn()}
        onRecenter={vi.fn()}
        onFlyToCountry={vi.fn()}
        onNotify={vi.fn()}
      />,
    );
    expect(container.textContent).toContain('1 chance');
  });
});

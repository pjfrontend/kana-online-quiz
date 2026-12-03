import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { Quiz } from '../../containers/Quiz';
import * as contextModule from '../../data/context';

const mockQuestion = {
  answer: { id: 'a', kana: 'あ', reading: 'a', type: 'h' as const, row: 0, column: 0 },
  questions: [
    { id: 'a', kana: 'あ', reading: 'a', type: 'h' as const, row: 0, column: 0 },
    { id: 'i', kana: 'い', reading: 'i', type: 'h' as const, row: 0, column: 1 },
    { id: 'u', kana: 'う', reading: 'u', type: 'h' as const, row: 0, column: 2 },
    { id: 'e', kana: 'え', reading: 'e', type: 'h' as const, row: 0, column: 3 },
  ],
};

function renderQuiz(incrementCorrectQuestion = vi.fn(), incrementQuizQuestion = vi.fn()) {
  vi.spyOn(contextModule, 'useKanaContext').mockReturnValue({
    kana: 'h',
    setKana: vi.fn(),
    kanaLabel: 'Hiragana',
    quizQuestion: mockQuestion,
    shuffledKanaIds: ['a', 'i'],
    quizIndex: 0,
    correctAnswersCount: 0,
    isLastQuizIndex: false,
    incrementQuizQuestion,
    incrementCorrectQuestion,
    resetQuiz: vi.fn(),
  });

  return render(
    <MemoryRouter>
      <Quiz />
    </MemoryRouter>
  );
}

describe('Quiz', () => {
  it('handles a wrong answer and advances to the next question', () => {
    const incrementCorrectQuestion = vi.fn();
    const incrementQuizQuestion = vi.fn();
    renderQuiz(incrementCorrectQuestion, incrementQuizQuestion);

    expect(screen.getByRole('button', { name: /please choose an option/i })).toBeDisabled();

    const buttons = screen.getAllByTestId('quiz-btn');
    const wrongBtn = buttons.find((btn) => btn.textContent?.includes('i'))!;
    fireEvent.click(wrongBtn);

    expect(incrementCorrectQuestion).not.toHaveBeenCalled();
    const nextBtn = screen.getByRole('button', {
      name: /the correct answer is : a\.\.\. next question/i,
    });
    expect(nextBtn).toBeEnabled();

    fireEvent.click(nextBtn);
    expect(incrementQuizQuestion).toHaveBeenCalledTimes(1);
  });

  it('handles a correct answer and increments the score', () => {
    const incrementCorrectQuestion = vi.fn();
    const incrementQuizQuestion = vi.fn();
    renderQuiz(incrementCorrectQuestion, incrementQuizQuestion);

    const buttons = screen.getAllByTestId('quiz-btn');
    const rightBtn = buttons.find((btn) => btn.textContent?.includes('a'))!;
    fireEvent.click(rightBtn);

    expect(incrementCorrectQuestion).toHaveBeenCalledTimes(1);
    const nextBtn = screen.getByRole('button', { name: /correct! next question/i });
    expect(nextBtn).toBeEnabled();

    fireEvent.click(nextBtn);
    expect(incrementQuizQuestion).toHaveBeenCalledTimes(1);
  });
});
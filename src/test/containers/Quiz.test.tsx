import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import {
  Quiz,
  chooseAnswerFactory,
  getButtonLabel,
  resetQuestionFactory,
} from '../../containers/Quiz';
import { KanaProvider } from '../../data/context';
import { AnswerType, KanaCharacter, QuizQuestion } from '../../data/types';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('Quiz', () => {
  it('renders and handles selecting an answer and advancing', () => {
    render(
      <KanaProvider>
        <Quiz />
      </KanaProvider>
    );

    const nextButton = screen.getByRole('button', { name: /please choose an option/i });
    expect(nextButton).toBeDisabled();

    const optionButtons = screen.getAllByTestId('quiz-btn');
    fireEvent.click(optionButtons[0]);

    const enabledNextButton = screen.getByRole('button', { name: /next question/i });
    expect(enabledNextButton).toBeEnabled();
    fireEvent.click(enabledNextButton);
  });
});

describe('getButtonLabel', () => {
  it('should return the correct type for unanswered', () => {
    const label = getButtonLabel({ answerType: 'unanswered', quizQuestion: undefined });
    expect(label).toBe('Please choose an option');
  });

  it('should return the correct type for correct', () => {
    const label = getButtonLabel({ answerType: 'correct', quizQuestion: undefined });
    expect(label).toBe('Correct! Next question');
  });

  it('should return the correct type for wrong (Line 22)', () => {
    const label = getButtonLabel({
      answerType: 'wrong',
      quizQuestion: { answer: { reading: 'foo' } as KanaCharacter } as QuizQuestion,
    });
    expect(label).toBe('The correct answer is : foo... Next question');
  });
});

describe('chooseAnswerFactory', () => {
  const quizQuestion = {
    answer: { id: 'k_0', row: 0, kana: 'ア', reading: 'a', type: 'k', column: 0 },
    questions: [
      { id: 'k_0', row: 0, kana: 'ア', reading: 'a', type: 'k', column: 0 },
      { id: 'h_0', row: 0, kana: 'あ', reading: 'a', type: 'h', column: 0 },
    ],
  } as QuizQuestion;

  it('should choose the right answer and increment correct count', () => {
    let chosenId: string | null = null;
    let answerType: AnswerType = 'unanswered';
    let correctQuestion = 0;

    const chooseAnswer = chooseAnswerFactory({
      setChosenId: (x) => {
        chosenId = typeof x === 'function' ? x(chosenId) : x;
      },
      quizQuestion,
      setAnswerType: (x) => {
        answerType = typeof x === 'function' ? x(answerType) : x;
      },
      incrementCorrectQuestion: () => {
        correctQuestion += 1;
      },
    });

    chooseAnswer(quizQuestion.questions[0]);
    expect(chosenId).toBe('k_0');
    expect(answerType).toBe('correct');
    expect(correctQuestion).toBe(1);
  });

  it('should choose the wrong answer without incrementing correct count (Line 45)', () => {
    let chosenId: string | null = null;
    let answerType: AnswerType = 'unanswered';
    let correctQuestion = 0;

    const chooseAnswer = chooseAnswerFactory({
      setChosenId: (x) => {
        chosenId = typeof x === 'function' ? x(chosenId) : x;
      },
      quizQuestion,
      setAnswerType: (x) => {
        answerType = typeof x === 'function' ? x(answerType) : x;
      },
      incrementCorrectQuestion: () => {
        correctQuestion += 1;
      },
    });

    chooseAnswer(quizQuestion.questions[1]);
    expect(chosenId).toBe('h_0');
    expect(answerType).toBe('wrong');
    expect(correctQuestion).toBe(0);
  });
});

describe('resetQuestionFactory', () => {
  it('should prep the next question', () => {
    let chosenId: string | null = 'foo';
    let quizQuestion = 0;
    let answerType: AnswerType = 'wrong';

    const resetQuestion = resetQuestionFactory({
      setChosenId: (x) => {
        chosenId = typeof x === 'function' ? x(chosenId) : x;
      },
      incrementQuizQuestion: () => {
        quizQuestion += 1;
      },
      setAnswerType: (x) => {
        answerType = typeof x === 'function' ? x(answerType) : x;
      },
    });

    resetQuestion();
    expect(chosenId).toBe(null);
    expect(quizQuestion).toBe(1);
    expect(answerType).toBe('unanswered');
  });
});
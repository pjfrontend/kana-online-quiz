import { afterEach, describe, expect, it, vi } from 'vitest';
import { populateQuiz } from '../../utils/createQuizQuestion';

describe('populateQuiz', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should populate the other questions', () => {
    const shuffledKanaIds = ['h_0', 'h_1'];
    const questions = [];
    populateQuiz({
      answerId: 'h_0',
      shuffledKanaIds,
      numberOfQuestions: shuffledKanaIds.length,
      questions,
    });
    expect(questions).toStrictEqual([
      { column: 1, id: 'h_1', kana: 'い', reading: 'i', row: 0, type: 'h' },
    ]);
  });

  it('should retry when getRandomElement picks the answerId', () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0) // picks 'h_0' (matches answerId) -> enters while loop (line 23)
      .mockReturnValueOnce(0.5); // picks 'h_1' -> exits loop

    const shuffledKanaIds = ['h_0', 'h_1'];
    const questions = [];
    populateQuiz({
      answerId: 'h_0',
      shuffledKanaIds,
      numberOfQuestions: shuffledKanaIds.length,
      questions,
    });
    expect(questions).toStrictEqual([
      { column: 1, id: 'h_1', kana: 'い', reading: 'i', row: 0, type: 'h' },
    ]);
  });

  it('should fail', () => {
    const shuffledKanaIds = ['h_0'];
    const questions = [];
    populateQuiz({
      answerId: 'h_0',
      shuffledKanaIds,
      numberOfQuestions: shuffledKanaIds.length,
      questions,
    });
    expect(questions).toStrictEqual([]);
  });
});
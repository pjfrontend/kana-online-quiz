// src/components/Quiz.tsx
import {Box, Button, Stack, Typography} from '@mui/material';
import React, {useMemo, useState} from 'react';
import {BackButton} from '../components/BackButton';
import {Tally} from '../components/Tally';
import {useKanaContext} from '../data/context';
import {AnswerType, KanaCharacter, QuizQuestion} from '../data/types';
import {useSetKana} from '../hooks/useSetKana';
import {QuizQuestionButton} from '../components/QuizQuestionButton';

export const getButtonLabel = ({
  answerType,
  quizQuestion,
}: {
  answerType: AnswerType;
  quizQuestion: QuizQuestion | undefined;
}) => {
  if (answerType === 'unanswered') {
    return 'Please choose an option';
  }

  if (answerType === 'correct') {
    return 'Correct! Next question';
  }

  return `The correct answer is : ${quizQuestion?.answer.reading}... Next question`;
};

const getFeedbackColor = (answerType: AnswerType): 'success' | 'error' | 'primary' => {
  if (answerType === 'correct') {
    return 'success';
  }
  if (answerType === 'wrong') {
    return 'error';
  }
  return 'primary';
};

export const chooseAnswerFactory = ({
  setChosenId,
  quizQuestion,
  setAnswerType,
  incrementCorrectQuestion,
}: {
  setChosenId: React.Dispatch<React.SetStateAction<string | null>>;
  quizQuestion: QuizQuestion | undefined;
  setAnswerType: React.Dispatch<React.SetStateAction<AnswerType>>;
  incrementCorrectQuestion: (isCorrectAnswer?: boolean | undefined) => void;
}) => {
  return (question: KanaCharacter) => {
    setChosenId(question.id);
    const thisAnswerType: AnswerType =
      question.id === quizQuestion?.answer.id ? 'correct' : 'wrong';
    setAnswerType(thisAnswerType);
    if (thisAnswerType === 'correct') {
      incrementCorrectQuestion();
    }
  };
};

export const resetQuestionFactory = ({
  setChosenId,
  incrementQuizQuestion,
  setAnswerType,
}: {
  incrementQuizQuestion: () => void;
  setChosenId: React.Dispatch<React.SetStateAction<string | null>>;
  setAnswerType: React.Dispatch<React.SetStateAction<AnswerType>>;
}) => {
  return () => {
    setChosenId(null);
    setAnswerType('unanswered');
    incrementQuizQuestion();
  };
};

export const Quiz: React.FC = () => {
  const {
    kanaLabel,
    quizQuestion,
    incrementQuizQuestion,
    isLastQuizIndex,
    incrementCorrectQuestion,
  } = useKanaContext();
  const [chosenId, setChosenId] = useState<string | null>(null);
  const [answerType, setAnswerType] = useState<AnswerType>('unanswered');
  const buttonLabel = useMemo(
    () => getButtonLabel({answerType, quizQuestion}),
    [answerType, quizQuestion?.answer.reading]
  );
  const chooseAnswer = chooseAnswerFactory({
    setChosenId,
    quizQuestion,
    setAnswerType,
    incrementCorrectQuestion,
  });
  const resetQuestion = resetQuestionFactory({
    setChosenId,
    incrementQuizQuestion,
    setAnswerType,
  });
  useSetKana();

  const feedbackColor = getFeedbackColor(answerType);

  return (
    <Box sx={{display: 'flex', flexDirection: 'column', gap: 3}}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Typography variant="h3" component="h1">
          {kanaLabel} Quiz
        </Typography>
        <BackButton />
      </Box>

      <Tally />

      {/* Flashcard Stage */}
      <Box
        sx={{
          py: {xs: 4, sm: 6},
          px: 3,
          borderRadius: 4,
          textAlign: 'center',
          background: 'linear-gradient(180deg, #FFFDF9 0%, #FAF5EC 100%)',
          border: '1px solid rgba(24, 24, 27, 0.09)',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.8)',
        }}
      >
        <Typography
          variant="overline"
          sx={{color: 'text.secondary', fontWeight: 700, letterSpacing: '0.12em'}}
        >
          Identify this character
        </Typography>
        <Typography
          variant="h1"
          sx={{
            fontSize: {xs: '4.5rem', sm: '6.5rem'},
            lineHeight: 1.15,
            mt: 1,
            color: 'text.primary',
          }}
        >
          {quizQuestion?.answer.kana}
        </Typography>
      </Box>

      {/* Answer Grid */}
      <Box
        key={quizQuestion?.answer.id}
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
        {quizQuestion?.questions.map((question) => (
          <QuizQuestionButton
            key={question.id}
            question={question}
            answerType={answerType}
            chooseAnswer={chooseAnswer}
          />
        ))}
      </Box>

      <Stack
        direction={{xs: 'column', sm: 'row'}}
        spacing={1.5}
        justifyContent="space-between"
      >
        <Button
          variant="contained"
          color={feedbackColor}
          size="large"
          disabled={answerType === 'unanswered' || isLastQuizIndex}
          onClick={resetQuestion}
          sx={{flex: 1, py: 1.5}}
        >
          {buttonLabel}
        </Button>
      </Stack>
    </Box>
  );
};

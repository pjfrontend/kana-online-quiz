// src/components/QuizQuestionButton.tsx
import React from 'react';
import {Box, Typography} from '@mui/material';
import {AnswerType, KanaCharacter} from '../data/types';

export interface QuizQuestionButtonProps {
  question: KanaCharacter;
  answerType: AnswerType;
  chooseAnswer: (question: KanaCharacter) => void;
}

export const QuizQuestionButton: React.FC<QuizQuestionButtonProps> = ({
  question,
  answerType,
  chooseAnswer,
}) => {
  const isAnswered = answerType !== 'unanswered';

  return (
    <Box
      component="button"
      type="button"
      data-testid="quiz-btn"
      disabled={isAnswered}
      onClick={() => chooseAnswer(question)}
      sx={{
        flex: '1 1 calc(50% - 12px)',
        minWidth: 130,
        py: 2,
        px: 2.5,
        borderRadius: 3,
        border: '1.5px solid rgba(24, 24, 27, 0.12)',
        backgroundColor: 'background.paper',
        color: 'text.primary',
        cursor: isAnswered ? 'default' : 'pointer',
        transition:
          'transform 140ms ease, border-color 140ms ease, box-shadow 140ms ease, background-color 140ms ease',
        '&:hover:not(:disabled)': {
          transform: 'translateY(-2px)',
          borderColor: 'primary.main',
          boxShadow: '0 10px 20px -10px rgba(225, 29, 72, 0.35)',
        },
        '&:active:not(:disabled)': {
          transform: 'translateY(0) scale(0.98)',
        },
        '&:disabled': {
          opacity: 0.72,
        },
      }}
    >
      <Typography variant="h6" sx={{fontWeight: 700}}>
        {question.reading}
      </Typography>
    </Box>
  );
};

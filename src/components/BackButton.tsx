// src/components/BackButton.tsx
import { Button } from '@mui/material';
import React from 'react';
import { NavigateFunction, useNavigate } from 'react-router-dom';
import { useKanaContext } from '../data/context';

export const backActionFactory = ({
  resetQuiz,
  navigate,
}: {
  navigate: NavigateFunction;
  resetQuiz: () => void;
}) => {
  return () => {
    resetQuiz();
    navigate(`/`);
  };
};

export const BackButton: React.FC = () => {
  const navigate = useNavigate();
  const { resetQuiz } = useKanaContext();
  return (
    <Button
      variant="outlined"
      color="secondary"
      size="small"
      onClick={backActionFactory({ resetQuiz, navigate })}
      sx={{
        borderColor: 'rgba(24, 24, 27, 0.15)',
        '&:hover': {
          borderColor: 'secondary.main',
          bgcolor: 'rgba(24, 24, 27, 0.04)',
        },
      }}
    >
      ← Back to main page
    </Button>
  );
};
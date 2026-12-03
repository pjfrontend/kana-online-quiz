// src/components/MainMenu.tsx
import { Typography, Button, Box, Stack, Chip } from '@mui/material';
import React from 'react';
import { NavigateFunction, useNavigate } from 'react-router-dom';
import { KanaChoice } from '../components/KanaChoice';
import { useKanaContext } from '../data/context';
import { KanaType } from '../data/types';

export const navigateFactory = ({
  navigate,
  where,
  kana,
}: {
  navigate: NavigateFunction;
  kana: KanaType;
  where: string;
}) => {
  return () => navigate(`/${where}/${kana}`);
};

export const MainMenu: React.FC = () => {
  const navigate = useNavigate();
  const { kana, kanaLabel } = useKanaContext();
  const toQuiz = navigateFactory({ where: 'quiz', navigate, kana });
  const toReview = navigateFactory({ where: 'review', navigate, kana });

  return (
    <Box
      sx={{
        maxWidth: 460,
        mx: 'auto',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <Box>
        <Chip
          label="かな • KANA STUDIO"
          size="small"
          sx={{
            mb: 1.5,
            fontWeight: 700,
            letterSpacing: '0.06em',
            bgcolor: 'primary.light',
            color: 'primary.dark',
          }}
        />
        <Typography variant="h3" component="h1">
          {kanaLabel} Quiz
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          Sharpen your recognition speed or browse the full character chart.
        </Typography>
      </Box>

      <KanaChoice />

      <Stack spacing={1.5} sx={{ mt: 1 }}>
        <Button
          variant="contained"
          size="large"
          onClick={toQuiz}
          sx={{
            py: 1.5,
            boxShadow: '0 10px 24px -8px rgba(225, 29, 72, 0.5)',
          }}
        >
          New {kanaLabel} Quiz
        </Button>
        <Button
          variant="outlined"
          size="large"
          color="secondary"
          onClick={toReview}
          sx={{
            py: 1.4,
            borderColor: 'rgba(24, 24, 27, 0.16)',
            '&:hover': {
              borderColor: 'secondary.main',
              bgcolor: 'rgba(24, 24, 27, 0.03)',
            },
          }}
        >
          {kanaLabel} Review
        </Button>
      </Stack>
    </Box>
  );
};
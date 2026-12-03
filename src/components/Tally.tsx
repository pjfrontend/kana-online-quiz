// src/components/Tally.tsx
import { Box, Chip, Stack } from '@mui/material';
import React from 'react';
import { useKanaContext } from '../data/context';

export const Tally: React.FC = () => {
  const { correctAnswersCount, shuffledKanaIds, quizIndex } = useKanaContext();

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1,
        px: 2,
        py: 1.25,
        borderRadius: 3,
        bgcolor: 'background.default',
        border: '1px solid rgba(24, 24, 27, 0.08)',
      }}
    >
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        <Chip
          label={`Question ${quizIndex + 1} of ${shuffledKanaIds.length}`}
          size="small"
          sx={{ fontWeight: 700, bgcolor: 'background.paper' }}
        />
        <Chip
          label={`Correct: ${correctAnswersCount}`}
          size="small"
          sx={{
            fontWeight: 700,
            bgcolor: 'success.light',
            color: 'success.main',
          }}
        />
      </Stack>
    </Box>
  );
};
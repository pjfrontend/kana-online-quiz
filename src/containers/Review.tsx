// src/components/Review.tsx
import { Box, Typography } from '@mui/material';
import React from 'react';
import { BackButton } from '../components/BackButton';
import { KanaChart } from '../components/KanaChart';
import { useKanaContext } from '../data/context';
import { useSetKana } from '../hooks/useSetKana';

export const Review: React.FC = () => {
  const { kanaLabel } = useKanaContext();
  useSetKana();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h3" component="h1">
            {kanaLabel} Review
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Hover any character tile to inspect its romaji reading.
          </Typography>
        </Box>
        <BackButton />
      </Box>

      <KanaChart />
    </Box>
  );
};
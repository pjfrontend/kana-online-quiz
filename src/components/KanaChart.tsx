// src/components/KanaChart.tsx
import React from 'react';
import {Box, Typography} from '@mui/material';
import {useKanaChart} from '../hooks/useKanaChart';

export const KanaChart: React.FC = () => {
  const {columnMax, rowMax, getKanaByColumnRow} = useKanaChart();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 1.25,
        overflowX: 'auto',
        pb: 1,
      }}
    >
      {Array.from(Array(rowMax).keys()).map((row: number) => (
        <Box
          key={`row-${row}`}
          sx={{
            display: 'grid',
            gridTemplateColumns: `repeat(${columnMax}, minmax(68px, 1fr))`,
            gap: 1.25,
          }}
        >
          {Array.from(Array(columnMax).keys()).map((col: number) => {
            const kanaSymbol = getKanaByColumnRow(row, col);
            const hasKana = Boolean(kanaSymbol?.kana);

            return (
              <Box
                key={`row-${row}-col-${col}`}
                sx={{
                  py: 1.5,
                  px: 1,
                  borderRadius: 2.5,
                  textAlign: 'center',
                  bgcolor: hasKana ? 'background.paper' : 'transparent',
                  border: hasKana
                    ? '1px solid rgba(24, 24, 27, 0.09)'
                    : '1px dashed rgba(24, 24, 27, 0.05)',
                  transition:
                    'transform 140ms ease, border-color 140ms ease, box-shadow 140ms ease',
                  ...(hasKana && {
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      borderColor: 'primary.main',
                      boxShadow: '0 8px 18px -10px rgba(24, 24, 27, 0.2)',
                    },
                  }),
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: '"Noto Sans JP", sans-serif',
                    fontWeight: 700,
                    lineHeight: 1.2,
                    minHeight: '1.5em',
                  }}
                >
                  {kanaSymbol?.kana ?? ''}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    color: 'text.secondary',
                    fontWeight: 600,
                    mt: 0.25,
                    minHeight: '1.2em',
                  }}
                >
                  {kanaSymbol?.reading ?? ''}
                </Typography>
              </Box>
            );
          })}
        </Box>
      ))}
    </Box>
  );
};

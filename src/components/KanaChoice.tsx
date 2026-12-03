// src/components/KanaChoice.tsx
import {
  Box,
  FormControl,
  FormLabel,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import React from 'react';
import {useKanaContext} from '../data/context';
import {KanaType} from '../data/types';

export const setKanaActionFactory = (
  setKana: React.Dispatch<React.SetStateAction<KanaType>>
): {
  setKatakana: () => void;
  setHiragana: () => void;
} => {
  return {
    setKatakana: () => {
      setKana('k');
    },
    setHiragana: () => {
      setKana('h');
    },
  };
};

export const KanaChoice: React.FC = () => {
  const {kana, setKana} = useKanaContext();
  const {setKatakana, setHiragana} = setKanaActionFactory(setKana);

  const handleChange = (_: React.MouseEvent<HTMLElement>, value: KanaType | null) => {
    if (value === 'h') setHiragana();
    if (value === 'k') setKatakana();
  };

  return (
    <FormControl fullWidth sx={{my: 2}}>
      <FormLabel
        sx={{
          fontSize: '0.75rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: 'text.secondary',
          mb: 1.5,
          textAlign: 'center',
        }}
      >
        Choose a Japanese script
      </FormLabel>
      <ToggleButtonGroup
        exclusive
        value={kana}
        onChange={handleChange}
        fullWidth
        sx={{
          gap: 1.5,
          '& .MuiToggleButtonGroup-grouped': {
            border: '1px solid rgba(24, 24, 27, 0.12) !important',
            borderRadius: '14px !important',
            py: 1.5,
            px: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 0.25,
            transition: 'all 160ms ease',
            '&.Mui-selected': {
              backgroundColor: 'primary.main',
              color: 'primary.contrastText',
              borderColor: 'primary.main !important',
              boxShadow: '0 8px 20px -6px rgba(225, 29, 72, 0.45)',
              '&:hover': {
                backgroundColor: 'primary.dark',
              },
            },
          },
        }}
      >
        <ToggleButton value="h" aria-label="Hiragana">
          <Typography
            variant="h6"
            sx={{fontFamily: '"Noto Sans JP", sans-serif', fontWeight: 700}}
          >
            あいうえお
          </Typography>
          <Typography variant="caption" sx={{opacity: 0.85}}>
            Hiragana
          </Typography>
        </ToggleButton>
        <ToggleButton value="k" aria-label="Katakana">
          <Typography
            variant="h6"
            sx={{fontFamily: '"Noto Sans JP", sans-serif', fontWeight: 700}}
          >
            アイウエオ
          </Typography>
          <Typography variant="caption" sx={{opacity: 0.85}}>
            Katakana
          </Typography>
        </ToggleButton>
      </ToggleButtonGroup>
    </FormControl>
  );
};

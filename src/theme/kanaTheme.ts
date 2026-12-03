// src/theme/kanaTheme.ts
import { createTheme } from '@mui/material/styles';

export const kanaTheme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#E11D48', // Vermilion accent
            light: '#FFE4E6',
            dark: '#9F1239',
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#18181B', // Sumi ink
        },
        background: {
            default: '#F5F1EA', // Warm washi backdrop
            paper: '#FFFDF9',   // Crisp card surface
        },
        text: {
            primary: '#18181B',
            secondary: '#52525B',
        },
        success: {
            main: '#059669',
            light: '#D1FAE5',
        },
        error: {
            main: '#DC2626',
            light: '#FEE2E2',
        },
    },
    typography: {
        fontFamily: '"Plus Jakarta Sans", "Noto Sans JP", "Inter", sans-serif',
        h1: {
            fontFamily: '"Noto Serif JP", "Noto Sans JP", serif',
            fontWeight: 700,
            letterSpacing: '-0.02em',
        },
        h3: {
            fontWeight: 800,
            letterSpacing: '-0.03em',
        },
        h5: {
            fontWeight: 700,
            letterSpacing: '-0.01em',
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 12,
        },
    },
    shape: {
        borderRadius: 16,
    },
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    border: '1px solid rgba(24, 24, 27, 0.08)',
                    boxShadow: '0 12px 32px -12px rgba(24, 24, 27, 0.08)',
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    paddingTop: 10,
                    paddingBottom: 10,
                    paddingLeft: 18,
                    paddingRight: 18,
                    transition: 'transform 140ms ease, box-shadow 140ms ease, background-color 140ms ease',
                    '&:active': {
                        transform: 'scale(0.98)',
                    },
                },
            },
        },
    },
});
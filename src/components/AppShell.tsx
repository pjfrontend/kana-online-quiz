// src/components/AppShell.tsx
import React from 'react';
import { Box, Container, Paper } from '@mui/material';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                background:
                    'radial-gradient(circle at 15% 10%, rgba(225, 29, 72, 0.07), transparent 45%), radial-gradient(circle at 85% 90%, rgba(24, 24, 27, 0.06), transparent 45%), #F5F1EA',
                display: 'flex',
                alignItems: 'center',
                py: { xs: 3, sm: 6 },
            }}
        >
            <Container maxWidth="md">
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 3, sm: 5 },
                        borderRadius: 4,
                    }}
                >
                    {children}
                </Paper>
            </Container>
        </Box>
    );
};
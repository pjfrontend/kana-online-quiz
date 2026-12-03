import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppShell } from '../../components/AppShell';
import { KanaChoice } from '../../components/KanaChoice';
import { KanaProvider } from '../../data/context';

describe('AppShell and KanaChoice', () => {
    it('renders AppShell with children', () => {
        render(
            <AppShell>
                <div>Shell content</div>
            </AppShell>
        );

        expect(screen.getByText('Shell content')).toBeInTheDocument();
    });

    it('switches between Hiragana and Katakana', () => {
        render(
            <KanaProvider>
                <KanaChoice />
            </KanaProvider>
        );

        const katakanaButton = screen.getByLabelText('Katakana');
        const hiraganaButton = screen.getByLabelText('Hiragana');

        fireEvent.click(katakanaButton);
        expect(katakanaButton).toHaveAttribute('aria-pressed', 'true');
        expect(hiraganaButton).toHaveAttribute('aria-pressed', 'false');

        fireEvent.click(hiraganaButton);
        expect(hiraganaButton).toHaveAttribute('aria-pressed', 'true');
        expect(katakanaButton).toHaveAttribute('aria-pressed', 'false');
    });
});
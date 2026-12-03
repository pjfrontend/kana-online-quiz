import React from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { KanaProvider } from '../../data/context';
import { useSetKana } from '../../hooks/useSetKana';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useParams: () => ({ kana: 'k' }),
  };
});

describe('useSetKana', () => {
  it('should set the kana type on the context', async () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <KanaProvider>{children}</KanaProvider>
    );
    const { result } = renderHook(() => useSetKana(), { wrapper });

    await waitFor(() => {
      expect(result.current).toBe('k');
    });
  });
});
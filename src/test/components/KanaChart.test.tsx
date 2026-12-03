import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { KanaChart } from '../../components/KanaChart';
import * as useKanaChartModule from '../../hooks/useKanaChart';

describe('KanaChart', () => {
  it('renders populated kana tiles and empty grid slots cleanly', () => {
    vi.spyOn(useKanaChartModule, 'useKanaChart').mockReturnValue({
      kanaChart: [],
      rowMax: 2,
      columnMax: 2,
      getKanaByColumnRow: (row: number, col: number) => {
        if (row === 0 && col === 0) {
          return { id: '1', kana: 'あ', reading: 'a', type: 'h' };
        }
        if (row === 0 && col === 1) {
          return { id: '2', kana: 'い', reading: 'i', type: 'h' };
        }
        return undefined;
      },
    } as ReturnType<typeof useKanaChartModule.useKanaChart>);

    render(<KanaChart />);

    expect(screen.getByText('あ')).toBeInTheDocument();
    expect(screen.getByText('a')).toBeInTheDocument();
    expect(screen.getByText('い')).toBeInTheDocument();
    expect(screen.getByText('i')).toBeInTheDocument();
  });
});
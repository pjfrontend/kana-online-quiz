import React from 'react';
import {render} from '@testing-library/react';
import {vi} from 'vitest';
import {Review} from '../../containers/Review';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>(
    'react-router-dom'
  );
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('Review', () => {
  it('renders', () => {
    render(<Review />);
  });
});

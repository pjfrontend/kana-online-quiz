import React from 'react';
import {render} from '@testing-library/react';
import {vi} from 'vitest';
import {BackButton, backActionFactory} from '../../components/BackButton';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>(
    'react-router-dom'
  );
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('BackButton', () => {
  it('renders', () => {
    render(<BackButton />);
  });
});

describe('backActionFactory', () => {
  it('should return a function that navigates back to home', () => {
    const resetQuiz = vi.fn();
    const navigate = vi.fn();
    const backFn = backActionFactory({resetQuiz, navigate});
    expect(navigate).not.toHaveBeenCalled();
    expect(resetQuiz).not.toHaveBeenCalled();
    backFn();
    expect(navigate).toHaveBeenCalledTimes(1);
    expect(resetQuiz).toHaveBeenCalledTimes(1);
  });
});

import React from 'react';
import {render} from '@testing-library/react';
import {vi} from 'vitest';
import {MainMenu, navigateFactory} from '../../containers/MainMenu';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>(
    'react-router-dom'
  );
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('MainMenu', () => {
  it('renders', () => {
    render(<MainMenu />);
  });
});

describe('navigateFactory', () => {
  it('should return a function that goes to an address', () => {
    const navigate = vi.fn();
    const toQuiz = navigateFactory({where: 'quiz', navigate, kana: 'h'});
    toQuiz();
    expect(navigate).toBeCalledWith('/quiz/h');
  });
});

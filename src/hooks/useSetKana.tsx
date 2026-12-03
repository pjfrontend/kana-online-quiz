import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useKanaContext } from '../data/context';
import { KanaType } from '../data/types';

export const useSetKana = () => {
  const { kana } = useParams<{ kana?: string }>();
  const { kana: currentKana, setKana } = useKanaContext();

  useEffect(() => {
    if ((kana === 'h' || kana === 'k') && kana !== currentKana) {
      setKana(kana as KanaType);
    }
  }, [kana, currentKana, setKana]);

  return currentKana;
};
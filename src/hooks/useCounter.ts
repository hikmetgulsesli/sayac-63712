import { useState, useCallback, useEffect } from 'react';
import type { CounterStore } from '../types/counter';
import { loadCount, saveCount } from '../lib/storage';

export function useCounter(): CounterStore {
  const [count, setCount] = useState<number>(loadCount);

  useEffect(() => {
    saveCount(count);
  }, [count]);

  const increment = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  const decrement = useCallback(() => {
    setCount((c) => c - 1);
  }, []);

  const reset = useCallback(() => {
    setCount(0);
  }, []);

  return { count, increment, decrement, reset };
}

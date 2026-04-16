import { render, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import App from '../App';

// Store reference to persist across test runs
let store: Record<string, string> = {};

beforeEach(() => {
  // Reset store before each test
  store = {};
  
  // Define localStorage mock directly
  Object.defineProperty(globalThis, 'localStorage', {
    value: {
      getItem: (key: string) => store[key] ?? null,
      setItem: (key: string, value: string) => { store[key] = value; },
      removeItem: (key: string) => { delete store[key]; },
      clear: () => { store = {}; },
    },
    writable: true,
    configurable: true,
  });
});

describe('Sayaç Uygulaması', () => {
  it('artır butonu sayacı artırır', async () => {
    const { getByRole, getByText } = render(<App />);
    const plusButton = getByRole('button', { name: /artır/i });
    fireEvent.click(plusButton);
    expect(getByText('1')).toBeTruthy();
  });

  it('azalt butonu sayacı azaltır', async () => {
    store['sayac-count'] = '5';
    const { getByRole, getByText } = render(<App />);
    const minusButton = getByRole('button', { name: /azalt/i });
    fireEvent.click(minusButton);
    expect(getByText('4')).toBeTruthy();
  });

  it('sıfırla butonu sayacı sıfırlar', async () => {
    store['sayac-count'] = '10';
    const { getAllByRole, getByText } = render(<App />);
    const resetButtons = getAllByRole('button', { name: /sıfırla/i });
    fireEvent.click(resetButtons[0]);
    expect(getByText('0')).toBeTruthy();
  });

  it('sayac localStorage\'a kaydedilir', async () => {
    const { getByRole } = render(<App />);
    const plusButton = getByRole('button', { name: /artır/i });
    fireEvent.click(plusButton);
    expect(store['sayac-count']).toBe('1');
  });

  it('sayac başlangıçta localStorage\'dan yüklenir', async () => {
    store['sayac-count'] = '42';
    const { getByText } = render(<App />);
    expect(getByText('42')).toBeTruthy();
  });

  it('negatif sayılarla çalışır', async () => {
    store['sayac-count'] = '-5';
    const { getByRole, getByText } = render(<App />);
    const minusButton = getByRole('button', { name: /azalt/i });
    fireEvent.click(minusButton);
    expect(getByText('-6')).toBeTruthy();
  });
});

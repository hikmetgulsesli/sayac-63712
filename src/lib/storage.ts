const STORAGE_KEY = 'sayac-count';

export function loadCount(): number {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      const parsed = parseInt(stored, 10);
      return isNaN(parsed) ? 0 : parsed;
    }
  } catch {
    // localStorage not available
  }
  return 0;
}

export function saveCount(count: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(count));
  } catch {
    // localStorage not available
  }
}

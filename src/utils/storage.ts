import { LS_KEY } from '../constants';
import type { AppState } from '../types';

const DEFAULT_STATE: AppState = {
  totalXP: 0,
  records: {},
  currentNotes: '',
  lastActiveDate: '',
};

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch {
    console.error('Failed to save state to localStorage');
  }
}

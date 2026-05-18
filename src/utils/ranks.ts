import { RANKS } from '../constants';
import type { Rank } from '../types';

/** Returns the current rank object for a given XP total */
export function getRank(xp: number): Rank {
  const safeXP = Math.max(0, xp);
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (safeXP >= rank.minXP) {
      current = rank;
    } else {
      break;
    }
  }
  return current;
}

/** Returns the next rank (or null if max rank) */
export function getNextRank(xp: number): Rank | null {
  const safeXP = Math.max(0, xp);
  for (let i = 0; i < RANKS.length; i++) {
    if (safeXP < RANKS[i].minXP) {
      return RANKS[i];
    }
  }
  return null; // Radiante — maxed out
}

/**
 * Returns progress within current rank as 0-100 percentage.
 */
export function rankProgress(xp: number): number {
  const safeXP = Math.max(0, xp);
  const current = getRank(safeXP);
  const next = getNextRank(safeXP);

  if (!next) return 100; // Radiante — fully maxed

  const rangeStart = current.minXP;
  const rangeEnd = next.minXP;
  const inRange = safeXP - rangeStart;
  const totalRange = rangeEnd - rangeStart;

  return Math.min(100, Math.round((inRange / totalRange) * 100));
}

/** XP needed to reach next rank */
export function xpToNextRank(xp: number): number {
  const next = getNextRank(xp);
  if (!next) return 0;
  return Math.max(0, next.minXP - Math.max(0, xp));
}

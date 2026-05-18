import { HABITS, INJURY_TAG } from '../constants';
import type { DayRecord } from '../types';

/** Returns true if the notes string contains #lesion */
export function hasInjuryTag(notes: string): boolean {
  return notes.toLowerCase().includes(INJURY_TAG.toLowerCase());
}

/**
 * Calculates the effective progress (0-100) for a given day.
 * If #lesion is present, gym (20%) is excluded and total is
 * rescaled over the remaining 80%.
 */
export function calcProgress(
  completed: Record<string, boolean>,
  notes: string
): number {
  const injured = hasInjuryTag(notes);

  let totalWeight = 0;
  let earnedWeight = 0;

  for (const habit of HABITS) {
    if (injured && habit.id === 'gym') continue; // exempt gym
    totalWeight += habit.weight;
    if (completed[habit.id]) earnedWeight += habit.weight;
  }

  if (totalWeight === 0) return 0;
  return Math.round((earnedWeight / totalWeight) * 100);
}

/**
 * Calculates XP earned for a progress value.
 * +100 XP at 100%, proportional otherwise.
 * Returns 0 for negative-zone (penalty handled separately).
 */
export function calcXPForProgress(progress: number): number {
  if (progress <= 0) return 0;
  return Math.round((progress / 100) * 100);
}

/** Returns how many habits were completed in a day record */
export function completedCount(record: DayRecord): number {
  return Object.values(record.completed).filter(Boolean).length;
}

/** Returns a label for a given progress value */
export function progressLabel(progress: number): string {
  if (progress === 100) return 'PERFECTO';
  if (progress >= 80)  return 'ÉLITE';
  if (progress >= 60)  return 'SÓLIDO';
  if (progress >= 40)  return 'BÁSICO';
  if (progress > 0)    return 'PENALIZADO';
  return 'SIN ACTIVIDAD';
}

export function progressColor(progress: number): string {
  if (progress === 100) return '#ff4655';
  if (progress >= 80)   return '#ff6b77';
  if (progress >= 60)   return '#ff8a40';
  if (progress >= 40)   return '#ffd700';
  return '#6b3030';
}

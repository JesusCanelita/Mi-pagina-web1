export interface Habit {
  id: string;
  label: string;
  weight: number; // percentage 0-100
  icon: string;
  description: string;
}

export interface DayRecord {
  date: string; // YYYY-MM-DD
  completed: Record<string, boolean>;
  notes: string;
  xpEarned: number;
  progress: number; // 0-100
  penaltyApplied: boolean;
}

export interface AppState {
  totalXP: number;
  records: Record<string, DayRecord>; // keyed by YYYY-MM-DD
  currentNotes: string; // today's notes buffer
  lastActiveDate: string; // last date the app was used
}

export interface Rank {
  name: string;
  minXP: number;
  iconUrl: string;
  color: string;
  tier: number;
}

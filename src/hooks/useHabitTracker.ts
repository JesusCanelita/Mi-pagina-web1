import { useState, useEffect, useCallback, useRef } from 'react';
import { loadState, saveState } from '../utils/storage';
import { calcProgress, calcXPForProgress, hasInjuryTag } from '../utils/habits';
import { todayKey, yesterdayKey, isGraceWindow, moreThan24hApart } from '../utils/dates';
import { getRank } from '../utils/ranks';
import {
  PENALTY_INACTIVITY,
  PENALTY_LOW_PROGRESS,
} from '../constants';
import type { AppState, DayRecord } from '../types';

export type ToastType = 'success' | 'warning' | 'error' | 'info';
export interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

let toastId = 0;

export function useHabitTracker() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeDate, setActiveDate] = useState<string>(() => todayKey());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [rankUpAnim, setRankUpAnim] = useState(false);
  const prevRankTier = useRef<number>(-1);

  /* ─── Grace window flag ───────────────── */
  const graceActive = isGraceWindow();

  /* ─── Persist to localStorage ─────────── */
  useEffect(() => {
    saveState(state);
  }, [state]);

  /* ─── Toast helpers ───────────────────── */
  const addToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  /* ─── Inactivity penalty on mount ─────── */
  useEffect(() => {
    const today = todayKey();
    const yesterday = yesterdayKey();

    setState(prev => {
      const lastDate = prev.lastActiveDate;
      if (!lastDate || lastDate === today) return { ...prev, lastActiveDate: today };

      // Check if yesterday was missed (no record or 0 progress)
      const yRecord = prev.records[yesterday];
      const wasMissed = !yRecord || yRecord.progress === 0;

      // Check gap > 1 day
      const bigGap = moreThan24hApart(lastDate, today);

      if (wasMissed || bigGap) {
        const newXP = Math.max(0, prev.totalXP + PENALTY_INACTIVITY);
        addToast(`⚠️ SIN ACTIVIDAD DETECTADA — ${PENALTY_INACTIVITY} XP`, 'error');
        return { ...prev, totalXP: newXP, lastActiveDate: today };
      }

      return { ...prev, lastActiveDate: today };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ─── Rank-up detection ───────────────── */
  useEffect(() => {
    const rank = getRank(state.totalXP);
    if (prevRankTier.current !== -1 && rank.tier > prevRankTier.current) {
      setRankUpAnim(true);
      addToast(`🔥 ¡SUBIDA DE RANGO! — ${rank.name.toUpperCase()}`, 'success');
      setTimeout(() => setRankUpAnim(false), 1000);
    }
    prevRankTier.current = rank.tier;
  }, [state.totalXP, addToast]);

  /* ─── Derived: today's / activeDate record ─ */
  const getRecord = useCallback(
    (date: string): DayRecord => {
      return (
        state.records[date] ?? {
          date,
          completed: {},
          notes: date === todayKey() ? state.currentNotes : '',
          xpEarned: 0,
          progress: 0,
          penaltyApplied: false,
        }
      );
    },
    [state]
  );

  /* ─── Toggle habit ────────────────────── */
  const toggleHabit = useCallback(
    (habitId: string, date: string) => {
      setState(prev => {
        const record = prev.records[date] ?? {
          date,
          completed: {},
          notes: date === todayKey() ? prev.currentNotes : '',
          xpEarned: 0,
          progress: 0,
          penaltyApplied: false,
        };

        const notesForCalc =
          date === todayKey() ? prev.currentNotes : record.notes;

        const newCompleted = {
          ...record.completed,
          [habitId]: !record.completed[habitId],
        };

        const newProgress = calcProgress(newCompleted, notesForCalc);
        const newXP = calcXPForProgress(newProgress);

        const oldXP = record.xpEarned;
        const xpDiff = newXP - oldXP;

        // Penalty is only applied on finalization (see finalizeDay), not live
        // Live progress never deranks — penalty is only on finalization

        const newRecord: DayRecord = {
          ...record,
          completed: newCompleted,
          notes: notesForCalc,
          xpEarned: newXP,
          progress: newProgress,
        };

        // XP update (add/subtract diff)
        const rawXP = prev.totalXP + xpDiff;
        const clampedXP = Math.max(0, rawXP);

        return {
          ...prev,
          totalXP: clampedXP,
          records: { ...prev.records, [date]: newRecord },
          lastActiveDate: date === todayKey() ? date : prev.lastActiveDate,
        };
      });
    },
    []
  );

  /* ─── Update notes ───────────────────── */
  const updateNotes = useCallback((notes: string, date: string) => {
    setState(prev => {
      const isToday = date === todayKey();

      if (isToday) {
        // Also update current record's progress if it exists
        const record = prev.records[date];
        if (record) {
          const newProgress = calcProgress(record.completed, notes);
          const newXP = calcXPForProgress(newProgress);
          const xpDiff = newXP - record.xpEarned;
          return {
            ...prev,
            currentNotes: notes,
            totalXP: Math.max(0, prev.totalXP + xpDiff),
            records: {
              ...prev.records,
              [date]: { ...record, notes, progress: newProgress, xpEarned: newXP },
            },
          };
        }
        return { ...prev, currentNotes: notes };
      }

      // Editing a past day's notes
      const record = prev.records[date];
      if (!record) return prev;
      const newProgress = calcProgress(record.completed, notes);
      const newXP = calcXPForProgress(newProgress);
      const xpDiff = newXP - record.xpEarned;
      return {
        ...prev,
        totalXP: Math.max(0, prev.totalXP + xpDiff),
        records: {
          ...prev.records,
          [date]: { ...record, notes, progress: newProgress, xpEarned: newXP },
        },
      };
    });
  }, []);

  /* ─── Finalize day (apply penalty if needed) ─ */
  const finalizeDay = useCallback(
    (date: string) => {
      setState(prev => {
        const record = prev.records[date];
        if (!record || record.penaltyApplied) return prev;

        const injured = hasInjuryTag(record.notes);
        const shouldPenalize = record.progress < 40 && !injured;

        if (shouldPenalize) {
          addToast(
            `💀 DÍA PENALIZADO (${record.progress}%) — ${PENALTY_LOW_PROGRESS} XP`,
            'error'
          );
          return {
            ...prev,
            totalXP: Math.max(0, prev.totalXP + PENALTY_LOW_PROGRESS),
            records: {
              ...prev.records,
              [date]: { ...record, penaltyApplied: true },
            },
          };
        }

        if (record.progress === 100) {
          addToast('🏆 ¡DÍA PERFECTO! +100 XP', 'success');
        } else if (record.progress >= 80) {
          addToast(`⚡ DÍA ÉLITE — +${record.xpEarned} XP`, 'success');
        }

        return {
          ...prev,
          records: {
            ...prev.records,
            [date]: { ...record, penaltyApplied: true },
          },
        };
      });
    },
    [addToast]
  );

  /* ─── Stats ──────────────────────────── */
  const getStats = useCallback(() => {
    const records = Object.values(state.records);
    const perfectDays = records.filter(r => r.progress === 100).length;
    const totalDays = records.filter(r => r.progress > 0).length;

    const now = new Date();

    // Weekly: last 7 days
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - 6);
    const weekKey = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const weekCompleted = records.filter(r => {
      const d = new Date(r.date + 'T12:00:00');
      return d >= weekStart && r.progress === 100;
    }).length;

    // Monthly: current month
    const monthCompleted = records.filter(r => {
      const [y, m] = r.date.split('-').map(Number);
      return y === now.getFullYear() && m === now.getMonth() + 1 && r.progress === 100;
    }).length;

    // Streak
    let streak = 0;
    const d = new Date();
    while (true) {
      const key = weekKey(d);
      const rec = state.records[key];
      if (rec && rec.progress >= 40) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }

    return { perfectDays, totalDays, weekCompleted, monthCompleted, streak };
  }, [state.records]);

  /* ─── Reset (dev) ────────────────────── */
  const resetAll = useCallback(() => {
    const fresh: AppState = {
      totalXP: 0,
      records: {},
      currentNotes: '',
      lastActiveDate: todayKey(),
    };
    setState(fresh);
    addToast('🔄 Datos reiniciados', 'info');
  }, [addToast]);

  return {
    state,
    activeDate,
    setActiveDate,
    graceActive,
    getRecord,
    toggleHabit,
    updateNotes,
    finalizeDay,
    getStats,
    toasts,
    rankUpAnim,
    resetAll,
    addToast,
  };
}

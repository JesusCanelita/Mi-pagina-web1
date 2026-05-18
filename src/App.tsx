import { useState, useCallback } from 'react';
import Header from './components/Header';
import HabitCard from './components/HabitCard';
import ProgressRing from './components/ProgressRing';
import DailyProgressBar from './components/DailyProgressBar';
import NotesPanel from './components/NotesPanel';
import StatsPanel from './components/StatsPanel';
import GraceBanner from './components/GraceBanner';
import RankProgress from './components/RankProgress';
import ToastContainer from './components/ToastContainer';
import { useHabitTracker } from './hooks/useHabitTracker';
import { todayKey, yesterdayKey, formatDateDisplay } from './utils/dates';
import { hasInjuryTag } from './utils/habits';

type Tab = 'today' | 'stats' | 'ranks';

export default function App() {
  const {
    state,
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
  } = useHabitTracker();

  const [tab, setTab] = useState<Tab>('today');
  const [editingYesterday, setEditingYesterday] = useState(false);
  const [showReset, setShowReset] = useState(false);

  const today = todayKey();
  const yesterday = yesterdayKey();

  const currentDate = editingYesterday ? yesterday : today;
  const record = getRecord(currentDate);

  const notes = currentDate === today ? state.currentNotes : (record.notes ?? '');
  const hasInjury = hasInjuryTag(notes);
  const stats = getStats();

  const handleToggleYesterday = useCallback(() => {
    if (!graceActive) return;
    const next = !editingYesterday;
    setEditingYesterday(next);
    setActiveDate(next ? yesterday : today);
  }, [graceActive, editingYesterday, yesterday, today, setActiveDate]);

  const handleFinalize = () => {
    finalizeDay(currentDate);
  };

  const handleNotesChange = (val: string) => {
    updateNotes(val, currentDate);
  };

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'today', label: 'Hoy', icon: '🎯' },
    { id: 'stats', label: 'Estadísticas', icon: '📊' },
    { id: 'ranks', label: 'Rangos', icon: '🏆' },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#050505' }}>
      {/* Scanline overlay */}
      <div className="scanlines" />

      {/* Header */}
      <Header totalXP={state.totalXP} rankUpAnim={rankUpAnim} />

      {/* Grace window banner */}
      {graceActive && (
        <div className="max-w-7xl mx-auto w-full px-4 mt-3">
          <GraceBanner
            onEditYesterday={handleToggleYesterday}
            editingYesterday={editingYesterday}
          />
        </div>
      )}

      {/* Editing yesterday banner */}
      {editingYesterday && (
        <div className="max-w-7xl mx-auto w-full px-4 mt-2">
          <div
            className="flex items-center gap-3 px-4 py-2 border border-[#3a2000] text-sm font-body"
            style={{
              background: '#0f0600',
              clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
            }}
          >
            <span>📝</span>
            <span className="text-[#ff8a40]">
              Editando: <strong>{formatDateDisplay(yesterday)}</strong>
            </span>
            <button
              className="ml-auto btn-ghost text-xs px-3 py-1"
              onClick={() => { setEditingYesterday(false); setActiveDate(today); }}
            >
              ← Volver a Hoy
            </button>
          </div>
        </div>
      )}

      {/* Tab navigation */}
      <div className="max-w-7xl mx-auto w-full px-4 mt-4">
        <div className="flex gap-1 border-b border-[#1a1a1a]">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 py-3 text-sm font-body font-semibold uppercase tracking-wider transition-all duration-200 border-b-2 -mb-px
                ${tab === t.id
                  ? 'border-[#ff4655] text-[#ff4655]'
                  : 'border-transparent text-[#4a4a4a] hover:text-[#8a8a8a] hover:border-[#3a3a3a]'
                }`}
            >
              <span className="mr-1.5">{t.icon}</span>{t.label}
            </button>
          ))}

          {/* Reset button (right-aligned) */}
          <div className="ml-auto flex items-center">
            {showReset ? (
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[#6b3030] font-body uppercase">¿Confirmar reset?</span>
                <button
                  className="btn-blood text-xs px-3 py-1.5"
                  onClick={() => { resetAll(); setShowReset(false); }}
                >
                  Sí, borrar
                </button>
                <button
                  className="btn-ghost text-xs px-3 py-1.5"
                  onClick={() => setShowReset(false)}
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                className="btn-ghost text-xs px-3 py-2 opacity-30 hover:opacity-70"
                onClick={() => setShowReset(true)}
                title="Reiniciar todos los datos"
              >
                ⚠ Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">

        {/* ═══════ TODAY TAB ═══════════════════════════════════════════════ */}
        {tab === 'today' && (
          <div className="flex flex-col lg:flex-row gap-6">

            {/* Left column: habits + notes */}
            <div className="flex-1 flex flex-col gap-5">

              {/* Date heading */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-title text-2xl font-black uppercase tracking-widest text-white">
                    {editingYesterday ? formatDateDisplay(yesterday) : 'HOY'}
                  </div>
                  <div className="font-mono-display text-[11px] text-[#3a3a3a]">
                    {currentDate}
                  </div>
                </div>

                {record.penaltyApplied && (
                  <div
                    className="flex items-center gap-2 px-3 py-1.5 text-[11px] font-mono-display"
                    style={{
                      background: '#0f0f0f',
                      border: '1px solid #2a4a2a',
                      color: '#3a8a3a',
                      clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))',
                    }}
                  >
                    ✓ DÍA FINALIZADO
                  </div>
                )}
              </div>

              {/* Section divider */}
              <div className="section-divider" />

              {/* Habit list */}
              <div>
                <div className="text-[11px] font-body uppercase tracking-widest text-[#4a4a4a] mb-3">
                  Hábitos del día
                </div>
                <HabitCard
                  completed={record.completed}
                  notes={notes}
                  onToggle={id => toggleHabit(id, currentDate)}
                  readonly={record.penaltyApplied}
                />
              </div>

              {/* Section divider */}
              <div className="section-divider" />

              {/* Notes */}
              <NotesPanel
                value={notes}
                onChange={handleNotesChange}
                date={currentDate}
              />

              {/* Finalize button */}
              {!record.penaltyApplied && (
                <button
                  className="btn-blood w-full py-3 text-sm"
                  onClick={handleFinalize}
                >
                  ⚡ Finalizar Día — Registrar XP
                </button>
              )}
            </div>

            {/* Right column: progress + summary */}
            <div className="w-full lg:w-72 flex flex-col gap-5">

              {/* Progress ring */}
              <div
                className="card-hover flex flex-col items-center gap-4 p-5 border border-[#1a1a1a] relative overflow-hidden"
                style={{
                  background: '#0a0a0a',
                  clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))',
                }}
              >
                {/* bg glow */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, rgba(255,70,85,${record.progress > 0 ? 0.04 : 0}) 0%, transparent 70%)`,
                  }}
                />
                <ProgressRing progress={record.progress} />
                <DailyProgressBar progress={record.progress} />
              </div>

              {/* Quick stats */}
              <div
                className="card-hover border border-[#1a1a1a] p-4 flex flex-col gap-3"
                style={{
                  background: '#0a0a0a',
                  clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))',
                }}
              >
                <div className="text-[11px] font-body uppercase tracking-widest text-[#4a4a4a]">
                  Resumen Rápido
                </div>

                <QuickStat label="Racha" value={`${stats.streak} días`} icon="🔥" />
                <QuickStat label="Semana" value={`${stats.weekCompleted}/7 perfectos`} icon="📅" />
                <QuickStat label="XP Hoy" value={`+${record.xpEarned} XP`} icon="⚡" highlight />
                {hasInjury && (
                  <QuickStat label="Lesión" value="Gimnasio exento" icon="⚠️" warn />
                )}
              </div>

              {/* Penalty warning */}
              {record.progress < 40 && record.progress > 0 && !hasInjury && !record.penaltyApplied && (
                <div
                  className="border border-[#4a1a1a] p-3 text-[11px] font-body text-[#8a3a3a] blink"
                  style={{
                    background: '#0f0505',
                    clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
                  }}
                >
                  💀 Penalización activa: al finalizar el día con menos del 40%, recibirás <strong>-100 XP</strong>.
                </div>
              )}

              {/* XP breakdown */}
              <div
                className="border border-[#1a1a1a] p-4"
                style={{
                  background: '#080808',
                  clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
                }}
              >
                <div className="text-[11px] font-body uppercase tracking-widest text-[#4a4a4a] mb-3">
                  Sistema de XP
                </div>
                <div className="flex flex-col gap-2 text-[11px] font-body">
                  <XPRule icon="🏆" label="Día 100%" value="+100 XP" positive />
                  <XPRule icon="⚡" label="Proporcional" value="+(progreso)%" positive />
                  <XPRule icon="💀" label="< 40% sin lesión" value="-100 XP" />
                  <XPRule icon="👻" label="Sin actividad 24h" value="-150 XP" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══════ STATS TAB ═══════════════════════════════════════════════ */}
        {tab === 'stats' && (
          <div className="animate-in">
            <div className="mb-5">
              <div className="font-title text-2xl font-black uppercase tracking-widest text-white">
                ESTADÍSTICAS
              </div>
              <div className="font-mono-display text-[11px] text-[#3a3a3a]">
                Rendimiento histórico
              </div>
            </div>
            <div className="section-divider mb-5" />
            <StatsPanel
              records={state.records}
              totalXP={state.totalXP}
              stats={stats}
            />
          </div>
        )}

        {/* ═══════ RANKS TAB ═══════════════════════════════════════════════ */}
        {tab === 'ranks' && (
          <div className="animate-in">
            <div className="mb-5">
              <div className="font-title text-2xl font-black uppercase tracking-widest text-white">
                ESCALA DE RANGOS
              </div>
              <div className="font-mono-display text-[11px] text-[#3a3a3a]">
                MMR — Sistema de Progresión
              </div>
            </div>
            <div className="section-divider mb-5" />
            <div className="max-w-md">
              <RankProgress totalXP={state.totalXP} />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#111] py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-[10px] font-mono-display text-[#2a2a2a]">
            THE RADIANT PATH v1.0 — DATOS EN LOCALSTORAGE
          </div>
          <div className="text-[10px] font-mono-display text-[#2a2a2a]">
            {Object.keys(state.records).length} registros guardados
          </div>
        </div>
      </footer>

      {/* Toasts */}
      <ToastContainer toasts={toasts} />
    </div>
  );
}

/* ─── Helper sub-components ──────────────────────── */

function QuickStat({
  icon, label, value, highlight, warn,
}: {
  icon: string; label: string; value: string; highlight?: boolean; warn?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-sm">{icon}</span>
        <span className="text-[11px] font-body text-[#4a4a4a] uppercase tracking-wide">{label}</span>
      </div>
      <span
        className="font-mono-display text-xs"
        style={{
          color: warn ? '#ffd700' : highlight ? '#ff4655' : '#8a8a8a',
        }}
      >
        {value}
      </span>
    </div>
  );
}

function XPRule({
  icon, label, value, positive,
}: {
  icon: string; label: string; value: string; positive?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <span>{icon}</span>
        <span className="text-[#4a4a4a] uppercase tracking-wide">{label}</span>
      </div>
      <span
        className="font-mono-display text-xs"
        style={{ color: positive ? '#3a8a3a' : '#6b3030' }}
      >
        {value}
      </span>
    </div>
  );
}

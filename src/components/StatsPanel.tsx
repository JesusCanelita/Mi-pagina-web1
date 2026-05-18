import { getLastNDays } from '../utils/dates';
import { progressColor } from '../utils/habits';
import type { DayRecord } from '../types';

interface StatsPanelProps {
  records: Record<string, DayRecord>;
  totalXP: number;
  stats: {
    perfectDays: number;
    totalDays: number;
    weekCompleted: number;
    monthCompleted: number;
    streak: number;
  };
}

export default function StatsPanel({ records, totalXP, stats }: StatsPanelProps) {
  const last30 = getLastNDays(30);

  return (
    <div className="flex flex-col gap-5">

      {/* ─── Stat badges ─────────────────── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBadge
          label="Racha Actual"
          value={stats.streak}
          suffix="días"
          icon="🔥"
          highlight={stats.streak >= 7}
        />
        <StatBadge
          label="Esta Semana"
          value={stats.weekCompleted}
          suffix="/7"
          icon="📅"
          highlight={stats.weekCompleted >= 5}
        />
        <StatBadge
          label="Este Mes"
          value={stats.monthCompleted}
          suffix=""
          icon="🗓️"
          highlight={stats.monthCompleted >= 20}
        />
        <StatBadge
          label="XP Total"
          value={totalXP.toLocaleString()}
          suffix=""
          icon="⚡"
          highlight
        />
      </div>

      {/* ─── 30-day heatmap ──────────────── */}
      <div>
        <div className="text-[11px] font-body uppercase tracking-widest text-[#4a4a4a] mb-3">
          Últimos 30 días
        </div>
        <div className="flex flex-wrap gap-1.5">
          {last30.map(dateKey => {
            const rec = records[dateKey];
            const progress = rec?.progress ?? 0;
            const isToday = dateKey === getLastNDays(1)[0];
            const day = dateKey.split('-')[2];

            let pillClass = 'day-pill empty';
            if (progress === 100) pillClass = 'day-pill complete';
            else if (progress > 0) pillClass = 'day-pill partial';
            if (isToday) pillClass += ' today';

            return (
              <div
                key={dateKey}
                className={pillClass}
                title={`${dateKey}: ${progress}%`}
                style={progress > 0 && progress < 100 ? {
                  boxShadow: `0 0 6px ${progressColor(progress)}33`,
                } : undefined}
              >
                {day}
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-2">
          <LegendItem color="#ff4655" label="Perfecto" />
          <LegendItem color="#3a1a1e" label="Parcial" border />
          <LegendItem color="#111" label="Sin datos" border />
        </div>
      </div>

      {/* ─── Perfect days total ──────────── */}
      <div className="flex items-center gap-3 px-4 py-3 border border-[#1a1a1a]"
        style={{
          background: '#080808',
          clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
        }}
      >
        <span className="text-2xl">🏆</span>
        <div>
          <div className="font-mono-display text-xl" style={{ color: '#ff4655' }}>
            {stats.perfectDays}
          </div>
          <div className="text-[11px] font-body uppercase tracking-wider text-[#3a3a3a]">
            días perfectos totales (100%)
          </div>
        </div>
        <div className="ml-auto text-right">
          <div className="font-mono-display text-xl text-[#3a3a3a]">
            {stats.totalDays}
          </div>
          <div className="text-[11px] font-body uppercase tracking-wider text-[#2a2a2a]">
            días con actividad
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBadge({
  label, value, suffix, icon, highlight,
}: {
  label: string; value: number | string; suffix: string; icon: string; highlight?: boolean;
}) {
  return (
    <div
      className="stat-badge flex flex-col items-center gap-1 py-3 px-2"
    >
      <div className="text-lg">{icon}</div>
      <div
        className="font-mono-display text-xl font-bold"
        style={{ color: highlight ? '#ff4655' : '#e8e8e8' }}
      >
        {value}{suffix}
      </div>
      <div className="text-[10px] font-body uppercase tracking-wider text-[#3a3a3a] text-center">
        {label}
      </div>
    </div>
  );
}

function LegendItem({ color, label, border }: { color: string; label: string; border?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <div
        className="w-3 h-3"
        style={{
          background: color,
          border: border ? '1px solid #2a2a2a' : 'none',
          clipPath: 'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% 100%, 2px 100%, 0 calc(100% - 2px))',
        }}
      />
      <span className="text-[10px] font-body text-[#3a3a3a] uppercase tracking-wider">{label}</span>
    </div>
  );
}

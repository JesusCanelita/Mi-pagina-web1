import { HABITS, INJURY_TAG } from '../constants';
import { hasInjuryTag } from '../utils/habits';

interface HabitCardProps {
  completed: Record<string, boolean>;
  notes: string;
  onToggle: (id: string) => void;
  readonly?: boolean;
}

export default function HabitCard({ completed, notes, onToggle, readonly }: HabitCardProps) {
  const injured = hasInjuryTag(notes);

  return (
    <div className="flex flex-col gap-2">
      {HABITS.map(habit => {
        const isExempt = injured && habit.id === 'gym';
        const isDone = !!completed[habit.id];

        return (
          <div
            key={habit.id}
            className={`card-hover relative flex items-center gap-4 px-4 py-3 border transition-all duration-200
              ${isExempt
                ? 'opacity-40 cursor-not-allowed border-[#2a2a2a] bg-[#0a0a0a]'
                : isDone
                  ? 'border-[rgba(255,70,85,0.35)] bg-[#110a0b]'
                  : 'border-[#1e1e1e] bg-[#0c0c0c] cursor-pointer'
              }`}
            style={{
              clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
            }}
            onClick={() => {
              if (!isExempt && !readonly) onToggle(habit.id);
            }}
          >
            {/* done overlay */}
            {isDone && !isExempt && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(90deg, rgba(255,70,85,0.04) 0%, transparent 60%)',
                }}
              />
            )}

            {/* checkbox */}
            <input
              type="checkbox"
              className="habit-checkbox"
              checked={isDone}
              disabled={isExempt || readonly}
              onChange={() => {}}
              onClick={e => {
                e.stopPropagation();
                if (!isExempt && !readonly) onToggle(habit.id);
              }}
            />

            {/* icon */}
            <span className="text-xl select-none" title={habit.description}>
              {habit.icon}
            </span>

            {/* label + description */}
            <div className="flex-1 min-w-0">
              <div
                className={`font-body font-semibold text-base uppercase tracking-wide transition-colors
                  ${isDone ? 'line-through text-[#4a4a4a]' : 'text-[#e8e8e8]'}
                  ${isExempt ? 'text-[#3a3a3a]' : ''}`}
              >
                {habit.label}
                {isExempt && (
                  <span className="ml-2 text-[11px] font-mono-display no-underline" style={{ color: '#ffd700', textDecoration: 'none' }}>
                    [EXENTO]
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[#3a3a3a] font-body mt-0.5 truncate">
                {habit.description}
              </div>
            </div>

            {/* weight badge */}
            <div
              className={`flex-shrink-0 text-center`}
              style={{ minWidth: '46px' }}
            >
              <div
                className="font-mono-display text-sm font-bold"
                style={{ color: isDone ? '#ff4655' : '#3a3a3a' }}
              >
                {isExempt ? '—' : `+${habit.weight}%`}
              </div>
              <div className="text-[9px] text-[#2a2a2a] uppercase tracking-wider font-body">
                PESO
              </div>
            </div>

            {/* done indicator glow strip */}
            {isDone && !isExempt && (
              <div
                className="absolute left-0 top-0 bottom-0 w-[3px]"
                style={{ background: 'linear-gradient(180deg, #ff4655, #cc2233)' }}
              />
            )}
          </div>
        );
      })}

      {/* injury note */}
      {injured && (
        <div
          className="flex items-center gap-3 px-4 py-2 border border-[#3a2800] text-[12px] font-body"
          style={{
            background: '#0f0900',
            clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
          }}
        >
          <span className="text-base">⚠️</span>
          <span className="text-[#ffd700]">
            Etiqueta <strong>{INJURY_TAG}</strong> detectada — Gimnasio exento. Progreso recalculado sobre el 80% restante.
          </span>
        </div>
      )}
    </div>
  );
}

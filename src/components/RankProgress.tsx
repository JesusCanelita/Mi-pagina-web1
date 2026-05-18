import { RANKS } from '../constants';
import { getRank } from '../utils/ranks';

interface RankProgressProps {
  totalXP: number;
}

export default function RankProgress({ totalXP }: RankProgressProps) {
  const current = getRank(totalXP);

  return (
    <div className="flex flex-col gap-3">
      <div className="text-[11px] font-body uppercase tracking-widest text-[#4a4a4a]">
        Escala de Rangos
      </div>

      <div className="flex flex-col gap-1.5">
        {RANKS.map(rank => {
          const isCurrent = rank.name === current.name;
          const isAchieved = totalXP >= rank.minXP;

          return (
            <div
              key={rank.name}
              className={`flex items-center gap-3 px-3 py-2 border transition-all duration-200
                ${isCurrent
                  ? 'border-[rgba(255,70,85,0.4)] glow-red'
                  : isAchieved
                    ? 'border-[#2a2a2a]'
                    : 'border-[#141414] opacity-40'
                }`}
              style={{
                background: isCurrent ? '#110a0b' : isAchieved ? '#0c0c0c' : '#080808',
                clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))',
              }}
            >
              <img
                src={rank.iconUrl}
                alt={rank.name}
                className="w-8 h-8 object-contain flex-shrink-0"
                style={{
                  filter: isAchieved
                    ? `drop-shadow(0 0 4px ${rank.color}66)`
                    : 'grayscale(100%) brightness(0.3)',
                }}
                onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />

              <div className="flex-1 min-w-0">
                <div
                  className="font-title font-bold text-sm uppercase tracking-wider"
                  style={{ color: isCurrent ? rank.color : isAchieved ? '#6a6a6a' : '#2a2a2a' }}
                >
                  {rank.name}
                  {isCurrent && (
                    <span className="ml-2 text-[10px] font-mono-display blink" style={{ color: '#ff4655' }}>
                      ◆ ACTUAL
                    </span>
                  )}
                </div>
                <div className="text-[10px] font-mono-display text-[#3a3a3a]">
                  {rank.minXP.toLocaleString()} XP
                </div>
              </div>

              {isAchieved && !isCurrent && (
                <div className="text-[#2a4a2a] text-sm">✓</div>
              )}
              {isCurrent && (
                <div className="font-mono-display text-xs" style={{ color: '#ff4655' }}>
                  {totalXP.toLocaleString()}
                </div>
              )}
              {!isAchieved && (
                <div className="font-mono-display text-[10px] text-[#2a2a2a]">
                  -{(rank.minXP - totalXP).toLocaleString()}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

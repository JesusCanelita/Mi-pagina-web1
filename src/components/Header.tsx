
import { useClock } from '../hooks/useClock';
import { getRank, getNextRank, rankProgress, xpToNextRank } from '../utils/ranks';

interface HeaderProps {
  totalXP: number;
  rankUpAnim: boolean;
}

export default function Header({ totalXP, rankUpAnim }: HeaderProps) {
  const { display } = useClock();
  const rank = getRank(totalXP);
  const nextRank = getNextRank(totalXP);
  const progress = rankProgress(totalXP);
  const xpLeft = xpToNextRank(totalXP);

  return (
    <header className="relative w-full border-b border-[#1a1a1a]" style={{ background: '#080808' }}>
      {/* top accent line */}
      <div className="h-[2px] w-full" style={{ background: 'linear-gradient(90deg, #ff4655, #cc2233 40%, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

        {/* ─── LEFT: Clock + Title ─────────────────── */}
        <div className="flex items-center gap-6">
          <div>
            <div
              className="font-mono-display text-3xl leading-none glow-red-text"
              style={{ color: '#ff4655', letterSpacing: '0.05em' }}
            >
              {display}
            </div>
            <div className="text-[10px] font-body uppercase tracking-[0.2em] text-[#3a3a3a] mt-0.5">
              TIEMPO REAL
            </div>
          </div>

          <div className="h-10 w-px bg-[#2a2a2a]" />

          <div>
            <div className="font-title text-lg font-black uppercase tracking-widest" style={{ color: '#fff' }}>
              The <span style={{ color: '#ff4655' }}>Radiant</span> Path
            </div>
            <div className="text-[10px] font-body uppercase tracking-[0.2em] text-[#3a3a3a]">
              Ultra-Hardcore Habit Tracker
            </div>
          </div>
        </div>

        {/* ─── RIGHT: Rank + XP ────────────────────── */}
        <div className="flex items-center gap-4">
          {/* XP number */}
          <div className="text-right hidden sm:block">
            <div className="font-mono-display text-sm" style={{ color: '#ff4655' }}>
              {totalXP.toLocaleString()} XP
            </div>
            {nextRank ? (
              <div className="text-[10px] text-[#4a4a4a] font-body uppercase tracking-wider">
                {xpLeft.toLocaleString()} para {nextRank.name}
              </div>
            ) : (
              <div className="text-[10px] font-body uppercase tracking-wider" style={{ color: '#ffe580' }}>
                RANGO MÁXIMO
              </div>
            )}
          </div>

          {/* Rank block */}
          <div className="flex flex-col items-center gap-1">
            <img
              src={rank.iconUrl}
              alt={rank.name}
              className={`w-14 h-14 object-contain drop-shadow-lg ${rankUpAnim ? 'rank-up' : ''}`}
              style={{ filter: `drop-shadow(0 0 8px ${rank.color}55)` }}
              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <div
              className="text-[11px] font-title font-black uppercase tracking-widest"
              style={{ color: rank.color }}
            >
              {rank.name}
            </div>

            {/* XP bar */}
            <div className="w-24 xp-bar rounded-none">
              <div
                className="xp-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-[9px] font-mono-display text-[#3a3a3a]">
              {progress}%
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

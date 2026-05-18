import { progressLabel, progressColor } from '../utils/habits';

interface ProgressRingProps {
  progress: number;
  size?: number;
}

export default function ProgressRing({ progress, size = 140 }: ProgressRingProps) {
  const r = (size - 16) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (progress / 100) * circ;
  const color = progressColor(progress);
  const label = progressLabel(progress);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="rotate-[-90deg]">
          {/* track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="#1a1a1a"
            strokeWidth={8}
          />
          {/* progress */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={8}
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="square"
            style={{
              transition: 'stroke-dasharray 0.6s cubic-bezier(0.4,0,0.2,1)',
              filter: progress > 0 ? `drop-shadow(0 0 6px ${color}88)` : 'none',
            }}
          />
          {/* tick marks */}
          {[0, 25, 50, 75].map(pct => {
            const angle = (pct / 100) * 2 * Math.PI - Math.PI / 2;
            const x1 = size / 2 + (r - 6) * Math.cos(angle);
            const y1 = size / 2 + (r - 6) * Math.sin(angle);
            const x2 = size / 2 + (r + 2) * Math.cos(angle);
            const y2 = size / 2 + (r + 2) * Math.sin(angle);
            return (
              <line
                key={pct}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#2a2a2a"
                strokeWidth={2}
              />
            );
          })}
        </svg>

        {/* center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div
            className="font-mono-display font-bold leading-none"
            style={{ fontSize: size * 0.22, color }}
          >
            {progress}%
          </div>
          <div className="text-[10px] font-body uppercase tracking-widest text-[#3a3a3a] mt-1">
            PROGRESO
          </div>
        </div>
      </div>

      {/* label */}
      <div
        className="font-title text-sm font-black uppercase tracking-widest"
        style={{ color, textShadow: `0 0 8px ${color}55` }}
      >
        {label}
      </div>
    </div>
  );
}

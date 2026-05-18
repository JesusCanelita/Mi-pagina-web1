interface DailyProgressBarProps {
  progress: number;
}

export default function DailyProgressBar({ progress }: DailyProgressBarProps) {
  const isComplete = progress === 100;
  const isDanger = progress < 40;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-[11px] font-body uppercase tracking-widest text-[#4a4a4a]">
          PROGRESO DEL DÍA
        </span>
        <span
          className="font-mono-display text-sm"
          style={{ color: isDanger ? '#6b3030' : isComplete ? '#ff4655' : '#ff8a40' }}
        >
          {progress}%
        </span>
      </div>

      <div
        className="w-full h-3 relative overflow-hidden"
        style={{
          background: '#0f0f0f',
          clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))',
          border: '1px solid #1a1a1a',
        }}
      >
        <div
          className={`progress-bar-fill ${isComplete ? 'complete' : ''}`}
          style={{ width: `${progress}%` }}
        />

        {/* 40% danger line */}
        <div
          className="absolute top-0 bottom-0 w-px opacity-40"
          style={{ left: '40%', background: '#ff4655' }}
          title="Umbral de penalización: 40%"
        />
      </div>

      {/* danger warning */}
      {progress > 0 && progress < 40 && (
        <div className="mt-1.5 text-[10px] font-body uppercase tracking-wider text-[#6b3030] blink">
          ⚠ Por debajo del umbral de penalización (40%)
        </div>
      )}
    </div>
  );
}

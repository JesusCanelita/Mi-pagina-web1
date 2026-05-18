import { yesterdayKey, formatDateDisplay } from '../utils/dates';

interface GraceBannerProps {
  onEditYesterday: () => void;
  editingYesterday: boolean;
}

export default function GraceBanner({ onEditYesterday, editingYesterday }: GraceBannerProps) {
  const yKey = yesterdayKey();

  return (
    <div
      className="grace-banner w-full flex items-center justify-between gap-4 px-4 py-3 border border-[#3a2000]"
      style={{
        background: 'linear-gradient(90deg, #120800, #0f0600)',
        clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
      }}
    >
      <div className="flex items-center gap-3">
        <span className="text-xl">🌙</span>
        <div>
          <div className="text-sm font-body font-semibold uppercase tracking-wide text-[#ff8a40]">
            Ventana de Gracia Activa (00:00 – 04:00)
          </div>
          <div className="text-[11px] text-[#4a3a2a] font-body">
            Puedes editar los hábitos del día anterior: <span className="text-[#ff8a40]">{formatDateDisplay(yKey)}</span>
          </div>
        </div>
      </div>

      <button
        className={`btn-ghost text-sm px-4 py-2 ${editingYesterday ? 'border-[#ff8a40] text-[#ff8a40]' : ''}`}
        onClick={onEditYesterday}
      >
        {editingYesterday ? '← Volver a Hoy' : 'Editar Día Anterior'}
      </button>
    </div>
  );
}

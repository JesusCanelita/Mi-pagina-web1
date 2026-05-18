import { useRef, useEffect } from 'react';
import { INJURY_TAG } from '../constants';

interface NotesPanelProps {
  value: string;
  onChange: (val: string) => void;
  date: string;
}

export default function NotesPanel({ value, onChange, date }: NotesPanelProps) {
  const saveRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSaved = useRef<string | null>(null);

  // Display a "saved" flash indicator
  const indicatorRef = useRef<HTMLSpanElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    onChange(val);

    // Debounced auto-save notification
    if (saveRef.current) clearTimeout(saveRef.current);
    saveRef.current = setTimeout(() => {
      lastSaved.current = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      if (indicatorRef.current) {
        indicatorRef.current.textContent = `Guardado ${lastSaved.current}`;
        indicatorRef.current.style.opacity = '1';
        setTimeout(() => {
          if (indicatorRef.current) indicatorRef.current.style.opacity = '0';
        }, 2000);
      }
    }, 600);
  };

  useEffect(() => {
    return () => {
      if (saveRef.current) clearTimeout(saveRef.current);
    };
  }, []);

  // Highlight #lesion in textarea (not possible natively — show notice below)
  const hasTag = value.toLowerCase().includes(INJURY_TAG.toLowerCase());

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-body uppercase tracking-widest text-[#4a4a4a]">
            📝 Bloc de Notas
          </span>
          {hasTag && (
            <span className="tag-lesion text-[11px] font-mono-display px-2 py-0.5"
              style={{ background: '#1a1200', border: '1px solid rgba(255,215,0,0.2)' }}>
              {INJURY_TAG} ACTIVO
            </span>
          )}
        </div>
        <span
          ref={indicatorRef}
          className="text-[10px] font-mono-display text-[#2a4a2a] transition-opacity duration-500"
          style={{ opacity: 0 }}
        >
          Guardado auto
        </span>
      </div>

      <textarea
        className="notes-textarea w-full rounded-none px-4 py-3 min-h-[120px]"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
        }}
        placeholder={`Notas del día ${date}...\n\nEscribe "${INJURY_TAG}" para eximir el gimnasio si tienes una lesión.`}
        value={value}
        onChange={handleChange}
        spellCheck={false}
      />

      <div className="text-[10px] font-mono-display text-[#2a2a2a] text-right">
        {value.length} caracteres — autoguardado activo
      </div>
    </div>
  );
}

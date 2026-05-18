import type { Toast } from '../hooks/useHabitTracker';

interface ToastContainerProps {
  toasts: Toast[];
}

const typeStyles: Record<string, { border: string; bg: string; icon: string }> = {
  success: { border: '#2a4a2a', bg: '#0a180a', icon: '✅' },
  error:   { border: '#4a1a1a', bg: '#180a0a', icon: '❌' },
  warning: { border: '#4a3a00', bg: '#1a1200', icon: '⚠️' },
  info:    { border: '#1a2a4a', bg: '#0a0f18', icon: 'ℹ️' },
};

export default function ToastContainer({ toasts }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
      {toasts.map(toast => {
        const style = typeStyles[toast.type] ?? typeStyles.info;
        return (
          <div
            key={toast.id}
            className="animate-in flex items-center gap-3 px-4 py-3 border text-sm font-body font-semibold max-w-xs"
            style={{
              background: style.bg,
              borderColor: style.border,
              color: '#e8e8e8',
              clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
              boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
            }}
          >
            <span className="text-base">{style.icon}</span>
            <span className="flex-1">{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}

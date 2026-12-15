import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

const STATUS_MAP = {
  success: {
    icon: CheckCircle2,
    classes: 'border-[var(--tl-success-border)] bg-white text-[var(--tl-navy-dark)]',
    iconColor: 'text-[var(--tl-success)]',
  },
  error: {
    icon: AlertCircle,
    classes: 'border-[var(--tl-error-border)] bg-white text-[var(--tl-navy-dark)]',
    iconColor: 'text-[var(--tl-error)]',
  },
  warning: {
    icon: AlertTriangle,
    classes: 'border-[var(--tl-warning-border)] bg-white text-[var(--tl-navy-dark)]',
    iconColor: 'text-[var(--tl-warning)]',
  },
  info: {
    icon: Info,
    classes: 'border-[var(--tl-border-orange)] bg-white text-[var(--tl-navy-dark)]',
    iconColor: 'text-[var(--tl-orange-primary)]',
  },
};

/**
 * Reusable lightweight Toast notification item & viewport stack.
 */
export function ToastContainer({ toasts = [], onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed bottom-4 right-4 z-[var(--tl-z-toast)] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
    >
      {toasts.map((toast) => {
        const config = STATUS_MAP[toast.type] || STATUS_MAP.info;
        const Icon = config.icon;

        return (
          <div
            key={toast.id}
            role="status"
            className={`tl-toast-enter flex items-start gap-3 rounded-[var(--tl-radius-md)] border px-4 py-3 shadow-[var(--tl-shadow-lg)] ${config.classes}`}
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.iconColor}`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              {toast.title && <p className="text-sm font-semibold leading-snug">{toast.title}</p>}
              {toast.message && (
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--tl-text-secondary)]">
                  {toast.message}
                </p>
              )}
            </div>
            {onDismiss && (
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                aria-label="Dismiss notification"
                className="rounded p-0.5 text-[var(--tl-text-muted)] transition-colors hover:bg-slate-100 hover:text-[var(--tl-text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

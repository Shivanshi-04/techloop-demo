const TONE_CLASSES = {
  orange:
    'bg-[var(--tl-orange-light)] text-[var(--tl-orange-hover)] border border-[var(--tl-border-orange)]',
  discount:
    'bg-[var(--tl-orange-light)] text-[var(--tl-orange-primary)] border border-transparent font-bold',
  warranty:
    'bg-[var(--tl-orange-tint)] text-[#C2410C] border border-[#FED7AA]',
  neutral:
    'bg-slate-100 text-slate-700 border border-slate-200',
  success:
    'bg-[var(--tl-success-bg)] text-[var(--tl-success)] border border-[var(--tl-success-border)]',
  warning:
    'bg-[var(--tl-warning-bg)] text-[var(--tl-warning)] border border-[var(--tl-warning-border)]',
  error:
    'bg-[var(--tl-error-bg)] text-[var(--tl-error)] border border-[var(--tl-error-border)]',
};

/**
 * Reusable semantic badge / pill for discounts, warranty, condition, and status.
 */
export default function Badge({ children, tone = 'orange', className = '', icon = null }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.72rem] font-semibold leading-tight tracking-tight ${
        TONE_CLASSES[tone] || TONE_CLASSES.orange
      } ${className}`}
    >
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}

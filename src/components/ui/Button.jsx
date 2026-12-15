import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-[var(--tl-orange-primary)] text-white border border-transparent shadow-[var(--tl-shadow-orange)] hover:bg-[var(--tl-orange-hover)] hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-white text-[var(--tl-navy-dark)] border border-[var(--tl-border-strong)] shadow-[var(--tl-shadow-xs)] hover:border-[var(--tl-orange-primary)] hover:bg-[var(--tl-orange-light)] hover:text-[var(--tl-orange-hover)]',
  outline:
    'bg-transparent text-[var(--tl-orange-primary)] border border-[var(--tl-orange-primary)] hover:bg-[var(--tl-orange-light)]',
  ghost:
    'bg-transparent text-[var(--tl-text-primary)] border border-transparent hover:bg-slate-100',
  dark:
    'bg-[var(--tl-navy-dark)] text-white border border-transparent hover:bg-slate-800',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-sm sm:text-[0.9375rem] gap-2',
};

const RADIUS_CLASSES = {
  md: 'rounded-[var(--tl-radius-sm)]',
  pill: 'rounded-full',
};

/**
 * Reusable TechLoop button supporting polymorphic <button> or <Link> rendering.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  radius = 'pill',
  to,
  href,
  className = '',
  disabled = false,
  type = 'button',
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center font-[family-name:var(--tl-font-heading)] font-semibold',
    'transition-all duration-[var(--tl-duration-base)] ease-[var(--tl-ease)] cursor-pointer',
    'disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    RADIUS_CLASSES[radius] || RADIUS_CLASSES.pill,
    className,
  ].join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
}

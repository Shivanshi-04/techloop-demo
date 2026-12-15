/**
 * Base surface card matching TechLoop border, radius, and subtle hover elevation rules.
 */
export default function Card({
  children,
  interactive = false,
  warm = false,
  padding = 'md',
  className = '',
  ...props
}) {
  const padMap = {
    none: '',
    sm: 'p-3.5',
    md: 'p-4 sm:p-5',
    lg: 'p-6 sm:p-7',
  };

  return (
    <div
      className={`tl-card ${interactive ? 'tl-card-interactive' : ''} ${
        warm ? 'bg-[var(--tl-card-warm-bg)]' : ''
      } ${padMap[padding] ?? padMap.md} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

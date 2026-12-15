import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Consistent section title + subtitle + optional right action link.
 */
export default function SectionHeading({
  title,
  subtitle,
  actionLabel,
  actionTo,
  underline = true,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-2 ${
        isCentered
          ? 'items-center text-center'
          : 'sm:flex-row sm:items-end sm:justify-between'
      } ${className}`}
    >
      <div>
        <h2 className={`tl-h2 ${underline ? 'tl-heading-underline' : ''}`}>{title}</h2>
        {subtitle && <p className="tl-body mt-2.5 max-w-2xl">{subtitle}</p>}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[var(--tl-orange-primary)] transition-colors hover:text-[var(--tl-orange-hover)] sm:self-auto"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

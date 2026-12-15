import { Link } from 'react-router-dom';

/**
 * Brand logo mark and wordmark for TechLoop.
 * Bold vibrant orange loop-T emblem matching the TechLoop theme identity.
 */
export default function Logo({ variant = 'light', showTagline = true, to = '/', className = '' }) {
  const isDark = variant === 'dark';

  const content = (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
      >
        {/* Dynamic outer orange loop swoosh */}
        <path
          d="M36.5 17.5C38.4 23.9 35.8 31.2 29.8 35.2C23.1 39.7 13.8 38.4 8.7 32.1C3.8 26.1 4.4 17.1 10.1 11.7C14.8 7.3 21.6 6.2 27.6 8.6"
          stroke="#FF6B1A"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Bold T crossbar & stem integrated inside loop */}
        <path
          d="M12.5 16.5H31.5C32.9 16.5 34 15.4 34 14C34 12.6 32.9 11.5 31.5 11.5H15.5"
          stroke="#FF8A3D"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <path
          d="M21.5 16.5V30.5"
          stroke="#FF6B1A"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="34.5" cy="14" r="2.2" fill="#FFFFFF" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--tl-font-heading)] text-[1.12rem] font-extrabold tracking-tight sm:text-[1.28rem] ${
            isDark ? 'text-white' : 'text-[var(--tl-navy-dark)]'
          }`}
        >
          TechLoop
        </span>
        {showTagline && (
          <span
            className={`mt-0.5 text-[0.62rem] font-medium tracking-tight sm:text-[0.68rem] ${
              isDark ? 'text-slate-400' : 'text-[var(--tl-text-secondary)]'
            }`}
          >
            Better Tech. Longer Life.
          </span>
        )}
      </span>
    </span>
  );

  if (!to) return content;

  return (
    <Link to={to} className="inline-flex items-center rounded-lg focus-visible:outline-none">
      {content}
    </Link>
  );
}

/**
 * Centered responsive max-width container (1280px max, responsive horizontal gutters).
 */
export function Container({ children, className = '', as: Component = 'div' }) {
  return <Component className={`tl-container ${className}`}>{children}</Component>;
}

/**
 * Consistent vertical section wrapper with optional warm/white surface variants.
 */
export function Section({
  children,
  surface = 'transparent',
  className = '',
  containerClassName = '',
  id,
}) {
  const surfaceMap = {
    transparent: '',
    white: 'bg-white',
    warm: 'bg-[var(--tl-bg-warm)]',
    tint: 'bg-[var(--tl-orange-tint)]',
    dark: 'bg-[var(--tl-navy-dark)] text-white',
  };

  return (
    <section id={id} className={`tl-section ${surfaceMap[surface] || ''} ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

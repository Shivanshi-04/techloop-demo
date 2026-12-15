const baseFieldStyles =
  'w-full rounded-[var(--tl-radius-sm)] border border-[var(--tl-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--tl-text-primary)] placeholder:text-[var(--tl-text-muted)] transition-all duration-[var(--tl-duration-fast)] focus:border-[var(--tl-orange-primary)] focus:outline-none focus:shadow-[var(--tl-shadow-focus)] disabled:bg-slate-50 disabled:cursor-not-allowed';

function FieldWrapper({ id, label, error, hint, required, children, className = '' }) {
  const messageId = id ? `${id}-feedback` : undefined;
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="tl-label text-[var(--tl-text-primary)]">
          {label}
          {required && <span className="ml-0.5 text-[var(--tl-orange-primary)]">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p id={messageId} role="alert" className="text-xs font-medium text-[var(--tl-error)]">
          {error}
        </p>
      ) : hint ? (
        <p id={messageId} className="text-xs text-[var(--tl-text-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Input({ id, label, error, hint, required, className = '', inputClassName = '', ...props }) {
  const describedBy = (error || hint) && id ? `${id}-feedback` : undefined;
  return (
    <FieldWrapper id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`${baseFieldStyles} ${error ? 'border-[var(--tl-error)]' : ''} ${inputClassName}`}
        {...props}
      />
    </FieldWrapper>
  );
}

export function Select({ id, label, error, hint, required, options = [], children, className = '', ...props }) {
  const describedBy = (error || hint) && id ? `${id}-feedback` : undefined;
  return (
    <FieldWrapper id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <select
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`${baseFieldStyles} cursor-pointer ${error ? 'border-[var(--tl-error)]' : ''}`}
        {...props}
      >
        {children ||
          options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
      </select>
    </FieldWrapper>
  );
}

export function Textarea({ id, label, error, hint, required, rows = 4, className = '', ...props }) {
  const describedBy = (error || hint) && id ? `${id}-feedback` : undefined;
  return (
    <FieldWrapper id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`${baseFieldStyles} resize-y ${error ? 'border-[var(--tl-error)]' : ''}`}
        {...props}
      />
    </FieldWrapper>
  );
}

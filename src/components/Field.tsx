import { useId, type ComponentProps, type ReactNode } from 'react'

import { cx } from '../lib/cx'

const control =
  'h-13 w-full rounded-[var(--radius-control)] border-2 bg-night-deep px-4 text-[17px] text-paper placeholder:text-faint transition-[border-color,box-shadow] duration-150 focus:outline-none focus-visible:outline-none focus:border-cyan focus:shadow-[4px_4px_0_var(--color-cyan)] hover:border-line-strong disabled:opacity-45'

type FieldProps = ComponentProps<'input'> & { label: string; hint?: string; error?: string; icon?: ReactNode }

/* Label, input, hint and error, wired with ids so screen readers read them together. */
export function TextField({ label, hint, error, icon, className, id, ...rest }: FieldProps) {
  const auto = useId()
  const fid = id ?? auto
  const desc = [hint && `${fid}-hint`, error && `${fid}-err`].filter(Boolean).join(' ') || undefined
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={fid} className="font-mono text-[14px] font-bold text-yellow">
        {label}
      </label>
      <div className="relative">
        {icon && <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-faint">{icon}</span>}
        <input
          id={fid}
          aria-invalid={error ? true : undefined}
          aria-describedby={desc}
          {...rest}
          className={cx(control, icon ? 'pl-11' : undefined, error ? 'border-danger' : 'border-line')}
        />
      </div>
      {hint && !error && (
        <p id={`${fid}-hint`} className="text-[14px] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${fid}-err`} className="text-[14.5px] font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

type AreaProps = ComponentProps<'textarea'> & { label: string; hint?: string; error?: string }

/* Multi-line version of TextField for messages. */
export function TextArea({ label, hint, error, className, id, ...rest }: AreaProps) {
  const auto = useId()
  const fid = id ?? auto
  const desc = [hint && `${fid}-hint`, error && `${fid}-err`].filter(Boolean).join(' ') || undefined
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={fid} className="font-mono text-[14px] font-bold text-yellow">
        {label}
      </label>
      <textarea
        id={fid}
        aria-invalid={error ? true : undefined}
        aria-describedby={desc}
        {...rest}
        className={cx(control, 'h-auto min-h-[150px] resize-y py-3 leading-relaxed', error ? 'border-danger' : 'border-line')}
      />
      {hint && !error && (
        <p id={`${fid}-hint`} className="text-[14px] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${fid}-err`} className="text-[14.5px] font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

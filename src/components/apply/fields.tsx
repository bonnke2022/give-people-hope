import type { ReactNode } from 'react'

export const fieldClass =
  'mt-1 w-full rounded-xl border border-rule bg-paper px-3.5 py-3 text-sm text-ink outline-none transition focus:border-green/40 focus:ring-2 focus:ring-green/10'

const labelClass = 'text-sm font-medium text-ink'
const hintClass = 'mt-1 text-xs leading-relaxed text-muted'

type TextProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
  error?: string
  placeholder?: string
  required?: boolean
  inputMode?: 'text' | 'numeric' | 'email' | 'tel' | 'url'
  type?: 'text' | 'email' | 'tel' | 'date'
  autoComplete?: string
}

export function TextField({
  id,
  label,
  value,
  onChange,
  hint,
  error,
  placeholder,
  required,
  inputMode,
  type = 'text',
  autoComplete,
}: TextProps) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
        {required ? ' *' : ''}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        className={fieldClass}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      {hint && <p className={hintClass}>{hint}</p>}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}

type AreaProps = Omit<TextProps, 'type' | 'inputMode'> & { rows?: number }

export function TextAreaField({
  id,
  label,
  value,
  onChange,
  hint,
  error,
  placeholder,
  required,
  rows = 4,
}: AreaProps) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
        {required ? ' *' : ''}
      </label>
      <textarea
        id={id}
        rows={rows}
        className={`${fieldClass} resize-y`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      {hint && <p className={hintClass}>{hint}</p>}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}

type SelectProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: Array<{ value: string; label: string }>
  hint?: string
  error?: string
  required?: boolean
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  hint,
  error,
  required,
}: SelectProps) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
        {required ? ' *' : ''}
      </label>
      <select
        id={id}
        className={fieldClass}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Choose…</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint && <p className={hintClass}>{hint}</p>}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}

type CheckProps = {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  children: ReactNode
  error?: string
}

export function CheckField({ id, checked, onChange, children, error }: CheckProps) {
  return (
    <div>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-muted" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border-rule text-green focus:ring-green/20"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>{children}</span>
      </label>
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}

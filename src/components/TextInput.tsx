import { useId } from 'react'
import type { ComponentProps } from 'react'
import * as styles from './TextInput.module.css'

export type TextInputProps = Omit<ComponentProps<'input'>, 'type'> & {
  fullWidth?: boolean
  label: string
  type?: 'text' | 'search' | 'url' | 'email' | 'tel' | 'password'
}

export function TextInput({
  fullWidth,
  label,
  id,
  type = 'text',
  className,
  placeholder,
  ...props
}: TextInputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  return (
    <div
      className={[styles.root, fullWidth && styles.fullWidth, className].filter(Boolean).join(' ')}
    >
      <input
        {...props}
        id={inputId}
        type={type}
        placeholder={placeholder || ' '}
        className={styles.input}
      />
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
    </div>
  )
}

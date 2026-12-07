import { useId, useLayoutEffect, useRef } from 'react'
import type { ComponentProps } from 'react'
import * as styles from './CheckBox.module.css'

export type CheckBoxProps = Omit<ComponentProps<'input'>, 'type' | 'ref'> & {
  label: string
  indeterminate?: boolean
}

export function CheckBox({ label, id, className, indeterminate = false, ...props }: CheckBoxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const inputRef = useRef<HTMLInputElement>(null)

  useLayoutEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

  return (
    <label className={[styles.root, className].filter(Boolean).join(' ')} htmlFor={inputId}>
      <input {...props} ref={inputRef} id={inputId} type="checkbox" className={styles.input} />
      <span className={styles.label}>{label}</span>
    </label>
  )
}

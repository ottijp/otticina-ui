import type { ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'
import * as styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean
  fullWidth?: boolean
  icon?: LucideIcon
  loading?: boolean
  outlined?: boolean
  size?: ButtonSize
  variant?: ButtonVariant
}
export type IconButtonProps = Omit<
  ButtonProps,
  'aria-label' | 'children' | 'fullWidth' | 'icon'
> & {
  'aria-label': string
  icon: LucideIcon
}
export type BackdropButtonProps = Omit<ButtonProps, 'children' | 'icon' | 'variant'>

export function Button({
  active = false,
  className,
  children,
  disabled = false,
  fullWidth = false,
  icon: Icon,
  loading = false,
  outlined = false,
  size = 'md',
  type = 'button',
  variant = 'secondary',
  ...props
}: ButtonProps) {
  const classes = [
    styles.root,
    styles[variant],
    styles[size],
    active && styles.active,
    fullWidth && styles.fullWidth,
    outlined && styles.outlined,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <button
      {...props}
      aria-busy={loading || props['aria-busy']}
      className={classes}
      disabled={disabled || loading}
      type={type}
    >
      {loading && <span className={styles.loadingIndicator} aria-hidden="true" />}
      <span className={styles.content}>
        {Icon && <Icon aria-hidden="true" className={styles.icon} strokeWidth={1.5} />}
        {children}
      </span>
    </button>
  )
}

export function IconButton({ className, ...props }: IconButtonProps) {
  return <Button {...props} className={[styles.iconOnly, className].filter(Boolean).join(' ')} />
}

export function BackdropButton({ className, ...props }: BackdropButtonProps) {
  return (
    <Button
      tabIndex={-1}
      aria-hidden="true"
      {...props}
      className={[styles.backdrop, className].filter(Boolean).join(' ')}
    />
  )
}

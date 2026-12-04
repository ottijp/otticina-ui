import { X } from 'lucide-react'
import { useId, type ReactNode, type RefObject } from 'react'
import { Button, IconButton, type ButtonProps } from './Button.js'
import { Modal } from './Modal.js'
import * as styles from './Dialog.module.css'

export type DialogProps = {
  children: ReactNode
  closeOnBackdrop?: boolean
  onClose: () => void
  size?: 'narrow' | 'standard' | 'wide'
  title: ReactNode
  initialFocusRef?: RefObject<HTMLElement | null>
}

export function DialogActionsButton(props: ButtonProps) {
  return <Button {...props} />
}

export function DialogActions({ children }: { children: ReactNode }) {
  return <div className={styles.actions}>{children}</div>
}

export function Dialog({
  children,
  closeOnBackdrop = false,
  onClose,
  size = 'standard',
  title,
  initialFocusRef,
}: DialogProps) {
  const titleId = useId()
  return (
    <Modal
      closeOnBackdrop={closeOnBackdrop}
      initialFocusRef={initialFocusRef}
      onClose={onClose}
      className={[styles.dialog, size === 'wide' && styles.wide, size === 'narrow' && styles.narrow]
        .filter(Boolean)
        .join(' ')}
      labelledBy={titleId}
    >
      <div className={styles.heading}>
        <h2 id={titleId}>{title}</h2>
        <IconButton aria-label="Close" variant="ghost" icon={X} onClick={onClose} />
      </div>
      {children}
    </Modal>
  )
}

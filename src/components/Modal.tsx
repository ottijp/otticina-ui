import {
  useLayoutEffect,
  useRef,
  type AnimationEventHandler,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from 'react'
import * as styles from './Modal.module.css'

type ModalProps = {
  children: ReactNode
  className: string
  closeOnBackdrop?: boolean
  initialFocusRef?: RefObject<HTMLElement | null>
  labelledBy: string
  onClose: () => void
  onAnimationEnd?: AnimationEventHandler<HTMLDialogElement>
}

export function Modal({
  children,
  className,
  closeOnBackdrop = false,
  initialFocusRef,
  labelledBy,
  onClose,
  onAnimationEnd,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const feedbackAnimation = useRef<Animation | null>(null)
  const pointerStartedOnBackdrop = useRef(false)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.showModal()
    initialFocusRef?.current?.focus()
    return () => {
      feedbackAnimation.current?.cancel()
      dialog.close()
    }
  }, [initialFocusRef])

  const isBackdrop = (event: MouseEvent<HTMLDialogElement> | PointerEvent<HTMLDialogElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    return (
      event.clientX < rect.left ||
      rect.right < event.clientX ||
      event.clientY < rect.top ||
      rect.bottom < event.clientY
    )
  }

  return (
    <dialog
      ref={dialogRef}
      className={[styles.modal, className].filter(Boolean).join(' ')}
      aria-labelledby={labelledBy}
      onAnimationEnd={onAnimationEnd}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onPointerDown={(event) => {
        pointerStartedOnBackdrop.current = isBackdrop(event)
      }}
      onClick={(event) => {
        const clickedBackdrop = pointerStartedOnBackdrop.current && isBackdrop(event)
        pointerStartedOnBackdrop.current = false
        if (!clickedBackdrop) return
        if (closeOnBackdrop) {
          onClose()
        } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          feedbackAnimation.current?.cancel()
          feedbackAnimation.current = event.currentTarget.animate(
            [{ transform: 'scale(1)' }, { transform: 'scale(1.025)' }, { transform: 'scale(1)' }],
            { duration: 180, easing: 'ease-out' },
          )
        }
      }}
    >
      {children}
    </dialog>
  )
}

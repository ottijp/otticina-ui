import type { CSSProperties, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import * as styles from './TooltipPosition.module.css'

type TooltipProps = {
  anchorName: string
  children: ReactNode
  id?: string
  placement: 'above' | 'below'
}

export function Tooltip({ anchorName, children, id, placement }: TooltipProps) {
  const style: CSSProperties & { '--tooltip-anchor': string } = { '--tooltip-anchor': anchorName }
  if (typeof document === 'undefined') return null
  return createPortal(
    <span
      id={id}
      className={[styles.positioned, styles[placement]].join(' ')}
      style={style}
      role="tooltip"
    >
      {children}
    </span>,
    document.body,
  )
}

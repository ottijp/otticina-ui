import { Info } from 'lucide-react'
import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react'
import { IconButton } from './Button.js'
import { Tooltip } from './Tooltip.js'
import * as styles from './HelpTooltip.module.css'

export type HelpTooltipProps = {
  children: ReactNode
  label: string
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

export function HelpTooltip({ children, label, isOpen, onOpenChange }: HelpTooltipProps) {
  const rootRef = useRef<HTMLSpanElement>(null)
  const id = useId()
  const anchorName = `--help-tooltip-${id.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const anchorStyle: CSSProperties = { anchorName: isOpen ? anchorName : undefined }

  useEffect(() => {
    if (!isOpen) return
    const close = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || !rootRef.current?.contains(event.target)) {
        onOpenChange(false)
      }
    }
    window.addEventListener('pointerdown', close)
    return () => window.removeEventListener('pointerdown', close)
  }, [isOpen, onOpenChange])

  return (
    <span ref={rootRef} className={styles.root} style={anchorStyle}>
      <IconButton
        aria-label={label}
        aria-expanded={isOpen}
        aria-describedby={isOpen ? id : undefined}
        active={isOpen}
        size="sm"
        variant="ghost"
        icon={Info}
        onClick={() => onOpenChange(!isOpen)}
      />
      {isOpen && (
        <Tooltip id={id} anchorName={anchorName} placement="below">
          {children}
        </Tooltip>
      )}
    </span>
  )
}

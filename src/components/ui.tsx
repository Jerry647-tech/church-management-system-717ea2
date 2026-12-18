import { useEffect, useRef, type ReactNode } from 'react'
import { Search, X } from 'lucide-react'
import { initials } from '../lib/workspace'

export function PageIntro({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string
  title: string
  description: string
  actions?: ReactNode
}) {
  return (
    <div className="page-intro">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  )
}

export function Avatar({
  name,
  color = 'honey',
}: {
  name: string
  color?: string
}) {
  return (
    <span className={`avatar tone-${color}`} aria-hidden="true">
      {initials(name)}
    </span>
  )
}

export function DateTile({ date }: { date: string }) {
  const value = new Date(`${date}T12:00:00Z`)
  return (
    <span className="date-tile" aria-hidden="true">
      <span>
        {value.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' })}
      </span>
      <strong>{value.getUTCDate()}</strong>
    </span>
  )
}

export function SearchField({
  value,
  onChange,
  placeholder,
  label,
  autoFocus,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
  label: string
  autoFocus?: boolean
}) {
  return (
    <label className="search-field">
      <Search size={17} aria-hidden="true" />
      <input
        autoFocus={autoFocus}
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}

export function EmptyState({
  title,
  detail,
  action,
}: {
  title: string
  detail: string
  action?: ReactNode
}) {
  return (
    <div className="empty-state">
      <span className="metric-icon tone-sky">
        <Search size={20} aria-hidden="true" />
      </span>
      <strong>{title}</strong>
      <p>{detail}</p>
      {action}
    </div>
  )
}

export function Modal({
  title,
  description,
  children,
  onClose,
}: {
  title: string
  description?: string
  children: ReactNode
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    const trigger = document.activeElement
    if (!element) return
    element.showModal()
    return () => {
      element.close()
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className="modal"
      aria-labelledby="modal-title"
      aria-describedby={description ? 'modal-description' : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="modal-inner">
        <header className="modal-heading">
          <div>
            <h2 id="modal-title">{title}</h2>
            {description && <p id="modal-description">{description}</p>}
          </div>
          <button
            className="icon-button"
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}

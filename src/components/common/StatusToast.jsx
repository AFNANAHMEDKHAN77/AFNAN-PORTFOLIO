import { X } from 'lucide-react'
import './StatusToast.css'

export function StatusToast({ message, onDismiss }) {
  if (!message) return null

  return (
    <div
      className="status-toast"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="status-toast__dot" aria-hidden="true" />
      <span className="status-toast__text">{message}</span>
      <button
        type="button"
        className="status-toast__close"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  )
}

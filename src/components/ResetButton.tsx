import { RotateCcw } from 'lucide-react'
import './Button.css'

interface ResetButtonProps {
  onClick: () => void
  disabled?: boolean
}

export function ResetButton({ onClick, disabled = false }: ResetButtonProps) {
  return (
    <button
      className="btn btn-reset"
      onClick={onClick}
      disabled={disabled}
      aria-label="Reset counter to zero"
      type="button"
    >
      <RotateCcw size={20} aria-hidden="true" />
      <span className="btn-label">Reset</span>
    </button>
  )
}
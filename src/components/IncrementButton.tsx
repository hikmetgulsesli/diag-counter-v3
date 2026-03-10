import { Plus } from 'lucide-react'
import './Button.css'

interface IncrementButtonProps {
  onClick: () => void
  disabled?: boolean
}

export function IncrementButton({ onClick, disabled = false }: IncrementButtonProps) {
  return (
    <button
      className="btn btn-increment"
      onClick={onClick}
      disabled={disabled}
      aria-label="Increment counter"
      type="button"
    >
      <Plus size={20} aria-hidden="true" />
      <span className="btn-label">Increment</span>
    </button>
  )
}
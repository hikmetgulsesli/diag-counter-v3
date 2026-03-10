import { Minus } from 'lucide-react'
import './Button.css'

interface DecrementButtonProps {
  onClick: () => void
  disabled?: boolean
}

export function DecrementButton({ onClick, disabled = false }: DecrementButtonProps) {
  return (
    <button
      className="btn btn-decrement"
      onClick={onClick}
      disabled={disabled}
      aria-label="Decrement counter"
      type="button"
    >
      <Minus size={20} aria-hidden="true" />
      <span className="btn-label">Decrement</span>
    </button>
  )
}
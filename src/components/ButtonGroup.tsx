import './ButtonGroup.css';

interface ButtonGroupProps {
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

function ButtonGroup({ onIncrement, onDecrement, onReset }: ButtonGroupProps) {
  return (
    <div className="button-group">
      <button onClick={onDecrement} className="button-group__button" aria-label="Decrement">
        Decrement
      </button>
      <button onClick={onReset} className="button-group__button" aria-label="Reset">
        Reset
      </button>
      <button onClick={onIncrement} className="button-group__button" aria-label="Increment">
        Increment
      </button>
    </div>
  );
}

export default ButtonGroup;

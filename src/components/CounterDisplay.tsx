import './CounterDisplay.css';

interface CounterDisplayProps {
  count: number;
}

export function CounterDisplay({ count }: CounterDisplayProps) {
  return (
    <div className="counter-display">
      <span className="counter-value">{count}</span>
    </div>
  );
}
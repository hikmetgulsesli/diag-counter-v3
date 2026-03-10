import { useState } from 'react';
import { IncrementButton, DecrementButton, ResetButton } from './components';
import { CounterDisplay } from './components/CounterDisplay';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="container">
      <div className="card">
        <h1>Counter App</h1>
        <CounterDisplay count={count} />
        <div className="button-group">
          <DecrementButton onClick={decrement} />
          <ResetButton onClick={reset} />
          <IncrementButton onClick={increment} />
        </div>
      </div>
    </div>
  );
}

export default App;
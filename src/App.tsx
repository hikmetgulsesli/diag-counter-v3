import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)

  return (
    <div className="counter-app">
      <h1>Counter</h1>
      <div className="counter-display">{count}</div>
      <div className="counter-controls">
        <button className="counter-button decrement" onClick={decrement}>
          Decrement
        </button>
        <button className="counter-button reset" onClick={reset}>
          Reset
        </button>
        <button className="counter-button increment" onClick={increment}>
          Increment
        </button>
      </div>
    </div>
  )
}

export default App

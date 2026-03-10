import { useState } from 'react'
import ButtonGroup from './components/ButtonGroup'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Counter: {count}</h1>
      <ButtonGroup
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
      />
    </div>
  )
}

export default App

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  return (
    <div className="demo">
      <output className="large-number" aria-label="Count">{count}</output>
      <div className="controls">
        <button type="button" onClick={() => setCount((value) => Math.max(0, value - step))} disabled={count === 0}>
          Decrease
        </button>
        <button type="button" onClick={() => setCount(0)}>Reset</button>
        <button className="primary" type="button" onClick={() => setCount((value) => value + step)}>
          Increase
        </button>
      </div>
      <label className="controls">
        Step
        <select value={step} onChange={(event) => setStep(Number(event.target.value))}>
          {[1, 2, 3, 4, 5].map((size) => <option key={size}>{size}</option>)}
        </select>
      </label>
    </div>
  )
}

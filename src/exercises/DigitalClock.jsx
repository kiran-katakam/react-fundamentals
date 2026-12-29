import { useEffect, useState } from 'react'

function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="clock-face">
      <time className="large-number" dateTime={now.toISOString()}>
        {now.toLocaleTimeString()}
      </time>
      <p>{now.toLocaleDateString(undefined, { dateStyle: 'full' })}</p>
    </div>
  )
}

export default function DigitalClock() {
  const [visible, setVisible] = useState(true)

  return (
    <div className="demo">
      {visible && <Clock />}
      <button type="button" onClick={() => setVisible((current) => !current)}>
        {visible ? 'Hide clock' : 'Show clock'}
      </button>
    </div>
  )
}

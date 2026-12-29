import { useId, useState } from 'react'

export default function PasswordToggle() {
  const inputId = useId()
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)

  return (
    <div className="demo">
      <label className="field" htmlFor={inputId}>Password</label>
      <div className="password-field">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="off"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-controls={inputId}
        >
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" />
            <circle cx="12" cy="12" r="2.5" />
            {visible && <path d="m3 3 18 18" />}
          </svg>
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      {password === '' && <p role="status">Enter a password to try the toggle.</p>}
    </div>
  )
}

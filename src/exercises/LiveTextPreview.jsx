import { useId, useState } from 'react'

const limit = 100

export default function LiveTextPreview() {
  const inputId = useId()
  const [text, setText] = useState('')

  return (
    <div className="demo">
      <label className="field" htmlFor={inputId}>Enter text</label>
      <textarea
        id={inputId}
        rows="3"
        maxLength={limit}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="controls">
        <span>Characters: {text.length}/{limit}</span>
        <span>Remaining: {limit - text.length}</span>
        <button type="button" onClick={() => setText('')}>Clear</button>
      </div>
      <h3>Preview</h3>
      <p className="preview-text">{text || 'Nothing to preview yet.'}</p>
    </div>
  )
}

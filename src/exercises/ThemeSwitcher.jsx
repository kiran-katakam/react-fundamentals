import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext(null)

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <header className={`theme-header ${theme}`}>
      <h3>My App</h3>
      <button type="button" onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'}
      </button>
    </header>
  )
}

function Content() {
  const { theme } = useContext(ThemeContext)

  return (
    <div className={`theme-content ${theme}`}>
      <h3>Welcome!</h3>
      <p>Current theme: {theme}</p>
    </div>
  )
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState('light')

  function toggleTheme() {
    setTheme((current) => current === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="theme-demo">
        <Header />
        <Content />
      </div>
    </ThemeContext.Provider>
  )
}

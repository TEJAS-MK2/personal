import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { CommandPalette } from './CommandPalette'
import { AgentMode } from './AgentMode'

export type Navigate = (path: string) => void

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Interests', path: '/experiments' },
  { label: 'Writing', path: '/writing' },
  { label: 'Uses', path: '/uses' },
  { label: 'Now', path: '/now' },
  { label: 'Contact', path: '/contact' },
]

function useKolkataClock() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true,
  }))
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true,
    }))
    update()
    const interval = window.setInterval(update, 30000)
    return () => window.clearInterval(interval)
  }, [])
  return time
}

function readSavedTheme() {
  try {
    return window.localStorage.getItem('pijush-theme') === 'dark'
  } catch {
    return false
  }
}

export function SiteShell({
  children, navigate, pathname = '/',
}: { children: ReactNode; navigate: Navigate; pathname: string }) {
  const time = useKolkataClock()
  const [dark, setDark] = useState(readSavedTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (themeColor) themeColor.content = dark ? '#080a0d' : '#f5f4ef'
    try {
      window.localStorage.setItem('pijush-theme', dark ? 'dark' : 'light')
    } catch {
      // The theme still works for this session when storage is unavailable.
    }
  }, [dark])

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(path)
  }

  return <div className="reference-site">
    <a className="reference-skip" href="#main">Skip to content</a>
    <header className="reference-header">
      <a className="reference-brand" href="/" onClick={event => handleNavigation(event, '/')} aria-label="P. PIJUSH home">
        <span className="reference-brand-mark">P.</span><span>PIJUSH<span className="reference-brand-dot">.</span></span>
      </a>
      <nav className="reference-nav" aria-label="Main navigation">
        {navigation.map(item => <a
          key={item.path}
          href={item.path}
          aria-current={pathname === item.path ? 'page' : undefined}
          onClick={event => handleNavigation(event, item.path)}
        >{item.label}</a>)}
      </nav>
      <div className="reference-header-actions">
        <span className="reference-clock">{time} IST</span>
        <CommandPalette />
        <AgentMode />
        <button className="reference-theme" type="button" onClick={() => setDark(value => !value)}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title="Toggle theme">
          {dark ? '☼' : '◐'}
        </button>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="reference-footer">
      <span>PIJUSH / BUILT WITH CURIOSITY</span>
      <span>© {new Date().getFullYear()}</span>
      <a href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">GitHub ↗</a>
    </footer>
  </div>
}

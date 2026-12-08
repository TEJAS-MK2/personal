import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'

export type Navigate = (path: string) => void

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Interests', path: '/experiments' },
  { label: 'Notes', path: '/writing' },
  { label: 'Uses', path: '/uses' },
  { label: 'Now', path: '/now' },
  { label: 'Contact', path: '/contact' },
]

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
  const [dark, setDark] = useState(readSavedTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (themeColor) themeColor.content = dark ? '#171816' : '#f4f1e9'
    try {
      window.localStorage.setItem('pijush-theme', dark ? 'dark' : 'light')
    } catch {
      // The selected theme remains available for this session.
    }
  }, [dark])

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(path)
  }

  return <div className="site-frame">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="wordmark" href="/" onClick={event => handleNavigation(event, '/')} aria-label="Pijush home">
        <span className="wordmark-symbol">P</span><span>PIJUSH<span className="wordmark-period">.</span></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map(item => <a key={item.path} href={item.path}
          aria-current={pathname === item.path ? 'page' : undefined}
          onClick={event => handleNavigation(event, item.path)}>{item.label}</a>)}
      </nav>
      <button className="theme-toggle" type="button" onClick={() => setDark(value => !value)}
        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title="Toggle colour theme">
        {dark ? '☼' : '◐'}
      </button>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <span>PIJUSH CHAKRABORTY</span><span>MADE WITH CARE · © {new Date().getFullYear()}</span>
      <a href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">GITHUB ↗</a>
    </footer>
  </div>
}

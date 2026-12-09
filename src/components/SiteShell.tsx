import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'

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
  try { return window.localStorage.getItem('pijush-theme') === 'dark' } catch { return false }
}

export function SiteShell({ children, navigate, pathname = '/' }: { children: ReactNode; navigate: Navigate; pathname: string }) {
  const [dark, setDark] = useState(readSavedTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])
  useEffect(() => { setMenuOpen(false) }, [pathname])
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (themeColor) themeColor.content = dark ? '#101B2B' : '#F5F1E8'
    try { window.localStorage.setItem('pijush-theme', dark ? 'dark' : 'light') } catch { /* Session-only preference. */ }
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
        <span className="wordmark-symbol">P<span>.</span></span><span>PIJUSH /</span>
      </a>
      <button ref={menuButtonRef} className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(value => !value)}>
        <span className="menu-toggle-lines" aria-hidden="true"><span /><span /></span>
        <span className="menu-toggle-label">MENU</span>
      </button>
      <nav id="site-navigation" className={menuOpen ? 'main-nav mobile-menu-open' : 'main-nav'} aria-label="Main navigation" aria-hidden={!menuOpen}>
        <div className="nav-panel-heading"><span className="nav-panel-kicker">PIJUSH / PERSONAL</span><span className="nav-panel-caption">Explore the site</span></div>
        <div className="nav-panel-links">
          {navigation.map((item, index) => <a key={item.path} href={item.path} aria-current={pathname === item.path ? 'page' : undefined} tabIndex={menuOpen ? 0 : -1} onClick={event => { handleNavigation(event, item.path); setMenuOpen(false) }}><span className="nav-link-index">0{index + 1}</span><span className="nav-link-label">{item.label}</span><span className="nav-link-arrow" aria-hidden="true">↗</span></a>)}
        </div>
        <div className="nav-panel-footer"><span>STUDENT DEVELOPER</span><span>INDIA · 2026</span></div>
      </nav>
      <button className="theme-toggle" type="button" onClick={() => setDark(value => !value)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={dark} title="Toggle colour theme">{dark ? '☼' : '◐'}</button>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer"><a className="footer-mark" href="/" onClick={event => handleNavigation(event, '/')}>P.</a><span>MADE WHILE LEARNING · © {new Date().getFullYear()}</span><a href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">GITHUB ↗</a></footer>
  </div>
}

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'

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

export function SiteShell({ children, navigate, pathname = '/' }: { children: ReactNode; navigate: Navigate; pathname: string }) {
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

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(path)
  }

  return <div className="site-frame reference-site-frame">
    <a className="skip-link" href="#main">Skip to content</a>
    {menuOpen && <div className="mobile-menu-backdrop" aria-hidden="true" onClick={() => setMenuOpen(false)} />}
    <header className="site-header reference-shell-header">
      <a className="wordmark reference-shell-name" href="/" onClick={event => handleNavigation(event, '/')} aria-label="Pijush home">Pijush Chakraborty</a>
      <button ref={menuButtonRef} className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(value => !value)}>
        <span className="menu-toggle-lines" aria-hidden="true"><span /><span /></span>
        <span className="menu-toggle-label">MENU</span>
      </button>
      <nav id="site-navigation" className={menuOpen ? 'main-nav mobile-menu-open' : 'main-nav'} aria-label="Main navigation">
        <div className="nav-panel-heading"><span className="nav-panel-kicker">PIJUSH / PERSONAL</span><span className="nav-panel-caption">Explore the site</span></div>
        <div className="nav-panel-links">
          {navigation.map((item, index) => <a key={item.path} href={item.path} aria-current={pathname === item.path ? 'page' : undefined} onClick={event => { handleNavigation(event, item.path); setMenuOpen(false) }}><span className="nav-link-index">0{index + 1}</span><span className="nav-link-label">{item.label}</span><span className="nav-link-arrow" aria-hidden="true">{pathname === item.path ? '•' : '→'}</span></a>)}
        </div>
        <div className="nav-panel-footer"><span>STUDENT DEVELOPER</span><span>INDIA · 2026</span></div>
      </nav>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer reference-shell-footer">
      <a className="footer-mark" href="/" onClick={event => handleNavigation(event, '/')}>P.</a>
      <span>MADE WHILE LEARNING · © {new Date().getFullYear()}</span>
      <nav className="site-footer-legal" aria-label="Legal information">
        <a onClick={event => handleNavigation(event, '/terms')} href="/terms">TERMS</a>
        <a onClick={event => handleNavigation(event, '/privacy')} href="/privacy">PRIVACY</a>
      </nav>
      <a href="https://github.com/TEJAS-MK2" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
    </footer>
  </div>
}

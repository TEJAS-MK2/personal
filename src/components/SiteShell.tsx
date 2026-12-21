import type { MouseEvent, ReactNode } from 'react'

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
  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(path)
  }

  return <div className="site-frame reference-site-frame">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="reference-shell-header">
      <a className="reference-shell-name" href="/" onClick={event => handleNavigation(event, '/')} aria-label="Pijush Chakraborty home">Pijush Chakraborty</a>
      <nav className="reference-site-nav" aria-label="Main navigation">
        {navigation.map(item => <a key={item.path} href={item.path} aria-current={pathname === item.path ? 'page' : undefined} onClick={event => handleNavigation(event, item.path)}>{item.label}</a>)}
      </nav>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="reference-shell-footer">
      <span>© {new Date().getFullYear()} Pijush Chakraborty</span>
      <nav aria-label="Legal information"><a href="/terms" onClick={event => handleNavigation(event, '/terms')}>Terms</a><a href="/privacy" onClick={event => handleNavigation(event, '/privacy')}>Privacy</a></nav>
      <a href="https://github.com/TEJAS-MK2" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
    </footer>
  </div>
}

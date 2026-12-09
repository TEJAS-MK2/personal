import { useEffect, useState } from 'react'
import { SiteShell } from './components/SiteShell'
import {
  AboutPage, ContactPage, ExperimentsPage, HomePage, NotFoundPage,
  WritingPage, UsesPage, NowPage,
} from './pages/Pages'
import './mobbin-style.css'

const knownRoutes = new Set(['/', '/about', '/experiments', '/writing', '/uses', '/now', '/contact'])

function readPath() {
  const path = window.location.pathname.replace(/\/+$/, '')
  return path || '/'
}

function pageMetadata(path: string) {
  const metadata: Record<string, { title: string; description: string }> = {
    '/': { title: 'Pijush Chakraborty — Student developer', description: 'A personal website about software, systems, thoughtful interfaces and learning by building.' },
    '/about': { title: 'About — Pijush Chakraborty', description: 'A little context about Pijush and how he approaches learning software.' },
    '/experiments': { title: 'Interests — Pijush Chakraborty', description: 'Web interfaces, systems, networks and developer tools.' },
    '/writing': { title: 'Field notes — Pijush Chakraborty', description: 'Working notes and observations about learning and building software.' },
    '/uses': { title: 'Uses — Pijush Chakraborty', description: 'The tools and environments in Pijush’s current toolkit.' },
    '/now': { title: 'Now — Pijush Chakraborty', description: 'A snapshot of what Pijush is currently learning and exploring.' },
    '/contact': { title: 'Contact — Pijush Chakraborty', description: 'Get in touch through Pijush’s public GitHub profile.' },
  }
  return { ...(metadata[path] ?? { title: 'Page not found — Pijush Chakraborty', description: 'This page could not be found.' }), indexable: knownRoutes.has(path) }
}

export default function App() {
  const [path, setPath] = useState(readPath)

  useEffect(() => {
    const onPopState = () => setPath(readPath())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const metadata = pageMetadata(path)
    document.title = metadata.title
    const setMeta = (selector: string, value: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector)
      if (element) element.content = value
    }
    setMeta('meta[name="description"]', metadata.description)
    setMeta('meta[name="robots"]', metadata.indexable ? 'index,follow' : 'noindex,nofollow')
    setMeta('meta[property="og:title"]', metadata.title)
    setMeta('meta[property="og:description"]', metadata.description)
    setMeta('meta[name="twitter:title"]', metadata.title)
    setMeta('meta[name="twitter:description"]', metadata.description)
    setMeta('meta[property="og:url"]', window.location.origin + path)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = window.location.origin + path
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path])

  const navigate = (nextPath: string) => {
    const next = nextPath.startsWith('/') ? nextPath : `/${nextPath}`
    if (next === path) return
    window.history.pushState({}, '', next)
    setPath(next)
  }

  const page = (() => {
    if (path === '/') return <HomePage />
    if (path === '/about') return <AboutPage />
    if (path === '/experiments') return <ExperimentsPage />
    if (path === '/writing') return <WritingPage />
    if (path === '/uses') return <UsesPage />
    if (path === '/now') return <NowPage />
    if (path === '/contact') return <ContactPage />
    return <NotFoundPage />
  })()

  return <SiteShell navigate={navigate} pathname={path}>{page}</SiteShell>
}

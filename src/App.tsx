import { useEffect, useState } from 'react'
import { SiteShell } from './components/SiteShell'
import {
  AboutPage, ContactPage, ExperimentsPage, HomePage, NotFoundPage,
  WritingPage, UsesPage, NowPage,
} from './pages/Pages'
import './reference-style.css'
import './mobbin-style.css'

const knownRoutes = new Set(['/', '/about', '/experiments', '/writing', '/uses', '/now', '/contact'])

function readPath() {
  const path = window.location.pathname.replace(/\/+$/, '')
  return path || '/'
}

function pageMetadata(path: string) {
  const metadata: Record<string, { title: string; description: string }> = {
    '/': {
      title: 'Pijush Chakraborty — Student developer',
      description: 'The personal website of Pijush Chakraborty: software, systems and curiosity.',
    },
    '/about': { title: 'About — PIJUSH', description: 'A little about Pijush, a student developer who learns by building.' },
    '/experiments': { title: 'Interests — PIJUSH', description: 'Systems, creative web experiences and developer tools.' },
    '/writing': { title: 'Writing — PIJUSH', description: 'Technical notes and observations from the process of building software.' },
    '/uses': { title: 'Uses — PIJUSH', description: 'The tools and technologies Pijush uses to learn and build.' },
    '/now': { title: 'Now — PIJUSH', description: 'What Pijush is currently learning and building.' },
    '/contact': { title: 'Contact — PIJUSH', description: 'Get in touch with Pijush through verified public channels.' },
  }
  return { ...(metadata[path] ?? { title: 'Page not found — PIJUSH', description: 'This page could not be found.' }), indexable: knownRoutes.has(path) }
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
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) description.content = metadata.description
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (robots) robots.content = metadata.indexable ? 'index,follow' : 'noindex,nofollow'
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

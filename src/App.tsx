import { useEffect, useState } from 'react'
import { SiteShell } from './components/SiteShell'
import {
  AboutPage, ContactPage, ExperimentsPage, NotFoundPage,
  WritingPage, UsesPage, NowPage,
} from './pages/Pages'
import './mobbin-style.css'
import './reference-home.css'

const knownRoutes = new Set(['/', '/about', '/experiments', '/writing', '/uses', '/now', '/contact'])

function readPath() {
  const path = window.location.pathname.replace(/\\/+$/, '')
  return path || '/'
}

function pageMetadata(path: string) {
  const metadata: Record<string, { title: string; description: string }> = {
    '/': { title: 'Pijush Chakraborty', description: 'Pijush Chakraborty — student developer building tools for the web and thoughtful software experiences.' },
    '/about': { title: 'About — Pijush Chakraborty', description: 'A little context about Pijush and how he approaches learning software.' },
    '/experiments': { title: 'Interests — Pijush Chakraborty', description: 'Web interfaces, systems, networks and developer tools.' },
    '/writing': { title: 'Writing — Pijush Chakraborty', description: 'Essays about technology, learning and thoughtful software.' },
    '/uses': { title: 'Uses — Pijush Chakraborty', description: 'The tools and environments in Pijush’s current toolkit.' },
    '/now': { title: 'Now — Pijush Chakraborty', description: 'A snapshot of what Pijush is currently learning and exploring.' },
    '/contact': { title: 'Contact — Pijush Chakraborty', description: 'Get in touch through Pijush’s public profiles.' },
  }
  return { ...(metadata[path] ?? { title: 'Page not found — Pijush Chakraborty', description: 'This page could not be found.' }), indexable: knownRoutes.has(path) }
}

function ReferenceHome() {
  return <main className="reference-home">
    <header className="reference-introduction">
      <p className="reference-name">Pijush Chakraborty</p>
      <h1>Building tools for the web<span>.</span></h1>
      <p className="reference-intro-copy">I'm a student developer interested in <em>crafting useful software</em> and thoughtful web experiences. I like taking ideas apart, understanding how they work, and building something better from them.</p>
      <p className="reference-intro-copy">Most of my time goes into programming, experimenting with interfaces, and making small tools that solve real problems. I care about the details, but I care more about whether the thing is <em>actually useful</em>.</p>
    </header>
    <section className="reference-index-grid" aria-label="A little more">
      <div className="reference-index-column">
        <h2>Building</h2>
        <p>Web applications</p><p>Developer tools</p><p>Open-source software</p><p>Small experiments</p>
      </div>
      <div className="reference-index-column">
        <h2>Writing</h2>
        <p><a href="/writing/ai-before-2030.html">Will AI end the world before 2030?</a><span className="reference-description">A look at the evidence, the risks, and what we can actually say.</span></p>
        <p><a href="/writing/thinking-for-ourselves.html">Are we still thinking for ourselves?</a><span className="reference-description">What AI changes about learning, judgement, and the effort of thinking.</span></p>
      </div>
    </section>
    <section className="reference-now" aria-labelledby="reference-now-title">
      <h2 id="reference-now-title">Now</h2>
      <p>Currently learning, building, and refining projects around the web. Lately, I've been spending time on developer tools, interface design, and making existing work simpler and more reliable.</p>
    </section>
    <footer className="reference-connect">
      <p>Elsewhere, you can find me on <a href="https://github.com/TEJAS-MK2" target="_blank" rel="noopener noreferrer">GitHub</a> and <a href="https://www.instagram.com/404__error_try_again/" target="_blank" rel="noopener noreferrer">Instagram</a>, or reach me at <a href="mailto:omarchyhyprland@gmail.com">email</a>.</p>
      <p className="reference-copyright">© 2026 Pijush Chakraborty</p>
    </footer>
  </main>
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
    const next = nextPath.startsWith('/') ? nextPath : '/' + nextPath
    if (next === path) return
    window.history.pushState({}, '', next)
    setPath(next)
  }

  const page = (() => {
    if (path === '/') return <ReferenceHome />
    if (path === '/about') return <AboutPage />
    if (path === '/experiments') return <ExperimentsPage />
    if (path === '/writing') return <WritingPage />
    if (path === '/uses') return <UsesPage />
    if (path === '/now') return <NowPage />
    if (path === '/contact') return <ContactPage />
    return <NotFoundPage />
  })()

  return path === '/' ? page : <SiteShell navigate={navigate} pathname={path}>{page}</SiteShell>
}

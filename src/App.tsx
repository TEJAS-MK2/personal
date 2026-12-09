import { useEffect, useState } from 'react'
import { SiteShell } from './components/SiteShell'
import {
  AboutPage, ContactPage, ExperimentsPage, NotFoundPage,
  WritingPage, UsesPage, NowPage,
} from './pages/Pages'
import './mobbin-style.css'
import './reference-home.css'

const knownRoutes = new Set(['/', '/about', '/experiments', '/writing', '/uses', '/now', '/contact'])

function readSavedTheme() {
  try { return window.localStorage.getItem('pijush-theme') === 'dark' } catch { return false }
}

function readPath() {
  const path = window.location.pathname.replace(/\/+$/, '')
  return path || '/'
}

function pageMetadata(path: string) {
  const metadata: Record<string, { title: string; description: string }> = {
    '/': { title: 'Pijush Chakraborty', description: 'Pijush Chakraborty writes about software, technology, design, and the human questions that accompany building for the web.' },
    '/about': { title: 'About — Pijush Chakraborty', description: 'A little context about Pijush and how he approaches learning software.' },
    '/experiments': { title: 'Interests — Pijush Chakraborty', description: 'Web interfaces, systems, networks and developer tools.' },
    '/writing': { title: 'Writing — Pijush Chakraborty', description: 'Essays about technology, learning and thoughtful software.' },
    '/uses': { title: 'Uses — Pijush Chakraborty', description: 'The tools and environments in Pijush’s current toolkit.' },
    '/now': { title: 'Now — Pijush Chakraborty', description: 'A snapshot of what Pijush is currently learning and exploring.' },
    '/contact': { title: 'Contact — Pijush Chakraborty', description: 'Get in touch through Pijush’s public profiles.' },
  }
  return { ...(metadata[path] ?? { title: 'Page not found — Pijush Chakraborty', description: 'This page could not be found.' }), indexable: knownRoutes.has(path) }
}

function ReferenceHome({ dark, onToggleTheme }: { dark: boolean; onToggleTheme: () => void }) {
  return <main className="reference-home">
    <header className="reference-introduction">
      <div className="reference-name-row"><p className="reference-name">Pijush Chakraborty</p><button className="theme-toggle reference-theme-toggle" type="button" onClick={onToggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={dark} title="Toggle colour theme">{dark ? '☼' : '◐'}</button></div>
      <h1>Building tools for the web<span>.</span></h1>
      <p className="reference-intro-copy">I’m a student developer interested in how technology becomes part of everyday life: the systems people depend on, the interfaces they make sense of, and the decisions that shape both. I like the work of taking an idea that is still indistinct and giving it a useful form. That means thinking about more than whether something runs. It means asking what problem it actually solves, what assumptions it makes, and whether its details make the experience clearer or more difficult.</p>
      <p className="reference-intro-copy">Most of my practical work is centred on the web, but the questions behind it are broader. I’m drawn to software architecture, interaction design, networks, and the small engineering choices that determine how a product behaves once it meets real people and imperfect conditions. I enjoy understanding how things fit together, tracing a problem beyond its visible symptoms, and improving an implementation without making it needlessly elaborate.</p>
      <p className="reference-intro-copy">I’m still learning, and I want this site to reflect that honestly. I don’t consider a finished project proof that I have mastered its subject; it is usually evidence that I have found a better question to investigate. I’m trying to build sound technical foundations, develop independent judgement, and become more attentive to the difference between complexity that is necessary and complexity that is simply there.</p>
    </header>
    <section className="reference-index-grid" aria-label="Writing">
      <div className="reference-index-column">
        <h2>Writing</h2>
        <p><a href="/writing/ai-before-2030.html">Will AI end the world before 2030?</a><span className="reference-description">A look at the evidence, the risks, and what we can actually say.</span></p>
        <p><a href="/writing/thinking-for-ourselves.html">Are we still thinking for ourselves?</a><span className="reference-description">What AI changes about learning, judgement, and the effort of thinking.</span></p>
        <p><a href="/writing/future-of-human-judgement.html">The future of intelligence is not a contest</a><span className="reference-description">Why capability alone cannot tell us what intelligent systems are for.</span></p>
        <p><a href="/writing/understanding-technology.html">Understanding technology, not just using it</a><span className="reference-description">A case for looking beneath the interfaces we rely on every day.</span></p>
      </div>
    </section>
    <section className="reference-now" aria-labelledby="reference-now-title">
      <h2 id="reference-now-title">Now</h2>
      <p>At present, I’m spending most of my time strengthening the fundamentals behind the software I build. I’m interested in the parts of development that are easy to overlook when attention is fixed on the visible interface: how data moves through an application, how components and services depend on one another, how a system behaves when something fails, and how to make those behaviours understandable. I want to be able to explain not only what I have built, but the reasoning behind its structure and the trade-offs I accepted.</p>
      <p>I’m also returning to older projects with a stricter eye. Rather than treating every new feature as progress, I’m asking whether an existing feature is useful, whether the code is maintainable, and whether the interface communicates its purpose without asking too much of the person using it. That work involves testing, reading documentation, removing unnecessary parts, and learning to recognise when a smaller solution is the more complete one.</p>
      <p>Outside implementation, I’ve been reading and thinking about the place of technology in education, work, and public life — especially the relationship between automated assistance and human judgement. I’m interested in what these systems can genuinely help us do, where their limitations become important, and how people can remain informed participants rather than passive users. The aim is not to arrive at a fixed opinion too quickly, but to keep learning, check claims against evidence, and let practical experience improve the questions I ask.</p>
    </section>
    <footer className="reference-connect">
      <p>Elsewhere, you can find me on <a href="https://github.com/TEJAS-MK2" target="_blank" rel="noopener noreferrer">GitHub</a> and <a href="https://www.instagram.com/404__error_try_again/" target="_blank" rel="noopener noreferrer">Instagram</a>, or reach me at <a href="mailto:omarchyhyprland@gmail.com">email</a>.</p>
      <p className="reference-copyright">© 2026 Pijush Chakraborty</p>
    </footer>
  </main>
}

export default function App() {
  const [path, setPath] = useState(readPath)
  const [dark, setDark] = useState(readSavedTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (themeColor) themeColor.content = dark ? '#101B2B' : '#ffffff'
    try { window.localStorage.setItem('pijush-theme', dark ? 'dark' : 'light') } catch { /* Session-only preference. */ }
  }, [dark])

  const toggleTheme = () => setDark(value => !value)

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
    if (path === '/') return <ReferenceHome dark={dark} onToggleTheme={toggleTheme} />
    if (path === '/about') return <AboutPage />
    if (path === '/experiments') return <ExperimentsPage />
    if (path === '/writing') return <WritingPage />
    if (path === '/uses') return <UsesPage />
    if (path === '/now') return <NowPage />
    if (path === '/contact') return <ContactPage />
    return <NotFoundPage />
  })()

  return path === '/' ? page : <SiteShell navigate={navigate} pathname={path} dark={dark} onToggleTheme={toggleTheme}>{page}</SiteShell>
}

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
  const path = window.location.pathname.replace(/\/+$/, '')
  return path || '/'
}

function pageMetadata(path: string) {
  const metadata: Record<string, { title: string; description: string }> = {
    '/': { title: 'Pijush Chakraborty', description: 'Pijush Chakraborty — student developer exploring technology, design, software architecture, and thoughtful digital experiences.' },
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
      <p className="reference-intro-copy">I'm a student developer drawn to the intersection of technology, design, and the systems that quietly shape our everyday lives. I’m interested in the discipline of turning abstract ideas into coherent, functional experiences — understanding not only how software behaves, but why particular decisions make it more intuitive, resilient, and worthwhile. For me, programming is as much an exercise in curiosity and critical thinking as it is a technical craft.</p>
      <p className="reference-intro-copy">My work moves between web development, interface architecture, and exploratory projects that help me understand the possibilities and limitations of the tools around us. I enjoy examining complicated problems, questioning familiar approaches, and refining rough concepts through deliberate experimentation. I’m especially interested in software that feels considered rather than excessive: systems whose underlying complexity is handled with care, while the experience remains clear, accessible, and genuinely useful.</p>
      <p className="reference-intro-copy">I’m still learning, and that is an intentional part of the process. Each project offers an opportunity to develop better technical judgement, strengthen my understanding of the web, and become more attentive to the details that distinguish something that merely works from something that works well.</p>
    </header>
    <section className="reference-index-grid" aria-label="Writing">
      <div className="reference-index-column">
        <h2>Writing</h2>
        <p><a href="/writing/ai-before-2030.html">Will AI end the world before 2030?</a><span className="reference-description">A look at the evidence, the risks, and what we can actually say.</span></p>
        <p><a href="/writing/thinking-for-ourselves.html">Are we still thinking for ourselves?</a><span className="reference-description">What AI changes about learning, judgement, and the effort of thinking.</span></p>
      </div>
    </section>
    <section className="reference-now" aria-labelledby="reference-now-title">
      <h2 id="reference-now-title">Now</h2>
      <p>At the moment, I’m concentrating on a more deliberate understanding of software development — strengthening my foundations while exploring the architectural, visual, and practical considerations that shape well-made digital products. Much of my attention is devoted to the web: how interfaces communicate, how applications are structured, how systems behave under real-world constraints, and how seemingly small implementation decisions influence reliability and usability.</p>
      <p>I’m also revisiting existing projects with a more critical perspective, looking beyond whether a feature functions and considering whether it belongs, whether it is understandable, and whether it meaningfully improves the experience. That means refining interfaces, simplifying unnecessary complexity, improving the quality of implementation, and learning to recognise when restraint is a better design decision than adding another feature.</p>
      <p>Alongside this practical work, I’m interested in the broader implications of technology — particularly the relationship between human judgement and increasingly capable computational tools. I want to understand these developments with curiosity rather than assumption, and to build a perspective informed by experimentation, evidence, and independent thought. For now, the emphasis is on learning consistently, making thoughtful progress, and allowing each project to become a little more considered than the last.</p>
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

import { lazy, Suspense, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { SiteShell } from './components/SiteShell'
import './reference-home.css'

const RoutePages = lazy(() => import('./pages/RoutePages'))

const knownRoutes = new Set(['/', '/about', '/experiments', '/writing', '/uses', '/now', '/contact', '/terms', '/privacy'])

function readPath() {
  const path = window.location.pathname.replace(/\/+$/, '')
  return path || '/'
}

if (typeof window !== 'undefined' && readPath() !== '/') {
  void import('./pages/RoutePages')
}

function pageMetadata(path: string) {
  const metadata: Record<string, { title: string; description: string }> = {
    '/': { title: 'Pijush Chakraborty', description: 'Pijush Chakraborty writes about software, technology, design, and the human questions that accompany building for the web.' },
    '/about': { title: 'About — Pijush Chakraborty', description: 'A little context about Pijush and how he approaches learning software.' },
    '/experiments': { title: 'Interests — Pijush Chakraborty', description: 'Web interfaces, systems, networks and developer tools.' },
    '/writing': { title: 'Field notes — Pijush Chakraborty', description: 'Working notes and observations about learning and building software.' },
    '/uses': { title: 'Uses — Pijush Chakraborty', description: 'The tools and environments in Pijush’s current toolkit.' },
    '/now': { title: 'Now — Pijush Chakraborty', description: 'A snapshot of what Pijush is currently learning and exploring.' },
    '/contact': { title: 'Contact — Pijush Chakraborty', description: 'Get in touch through Pijush’s public profiles.' },
    '/terms': { title: 'Terms & Conditions — Pijush Chakraborty', description: 'Terms for using Pijush Chakraborty’s personal website and published writing.' },
    '/privacy': { title: 'Privacy Policy — Pijush Chakraborty', description: 'How this personal website handles browser-stored reading preferences, technical requests, and external links.' },
  }
  return { ...(metadata[path] ?? { title: 'Page not found — Pijush Chakraborty', description: 'This page could not be found.' }), indexable: knownRoutes.has(path) }
}

function ReferenceHome({ onSecretTap, onNavigate }: { onSecretTap: () => void; onNavigate: (path: string) => void }) {
  return <main className="reference-home">
    <div className="reference-introduction">
      <button type="button" className="reference-name" onClick={onSecretTap} title="A small secret" aria-label="Open the secret playground after five activations">Pijush Chakraborty</button>
      <h1>Building tools for the web<span aria-hidden="true">.</span></h1>
      <p className="reference-intro-copy">I’m a student developer interested in how technology becomes part of everyday life: the systems people depend on, the interfaces they make sense of, and the decisions that shape both. I like the work of taking an idea that is still indistinct and giving it a useful form. That means thinking about more than whether something runs. It means asking what problem it actually solves, what assumptions it makes, and whether its details make the experience clearer or more difficult.</p>
      <p className="reference-intro-copy">Most of my practical work is centred on the web, but the questions behind it are broader. I’m drawn to software architecture, interaction design, networks, and the small engineering choices that determine how a product behaves once it meets real people and imperfect conditions. I enjoy understanding how things fit together, tracing a problem beyond its visible symptoms, and improving an implementation without making it needlessly elaborate.</p>
      <p className="reference-intro-copy">I’m still learning, and I want this site to reflect that honestly. I don’t consider a finished project proof that I have mastered its subject; it is usually evidence that I have found a better question to investigate. I’m trying to build sound technical foundations, develop independent judgement, and become more attentive to the difference between complexity that is necessary and complexity that is simply there.</p>
    </div>
    <section className="reference-index-grid" aria-label="Writing">
      <div className="reference-index-column">
        <h2>Writing</h2>
        <p><a href="/writing/ai-before-2030.html">Will AI end the world before 2030?</a><span className="reference-description">A look at the evidence, the risks, and what we can actually say.</span></p>
        <p><a href="/writing/thinking-for-ourselves.html">Are we still thinking for ourselves?</a><span className="reference-description">What AI changes about learning, judgement, and the effort of thinking.</span></p>
        <p><a href="/writing/future-of-human-judgement.html">The future of intelligence is not a contest</a><span className="reference-description">Why capability alone cannot tell us what intelligent systems are for.</span></p>
        <p><a href="/writing/understanding-technology.html">Understanding technology, not just using it</a><span className="reference-description">A case for looking beneath the interfaces we rely on every day.</span></p>
        <p><a href="/writing/quiet-responsibility-of-software.html">The quiet responsibility of building software</a><span className="reference-description">Why security, reliability, and care belong in everyday engineering decisions.</span></p>
        <p><a href="/writing/internet-becoming-less-human.html">The Internet Is Becoming Less Human</a><span className="reference-description">How automation and synthetic content are changing online conversation.</span></p>
        <p><a href="/writing/accessibility-is-not-a-finishing-touch.html">Accessibility Is Not a Finishing Touch</a><span className="reference-description">Why accessibility belongs in the foundations of every interface.</span></p>
        <p><a href="/writing/what-a-good-interface-leaves-out.html">The Things a Good Interface Doesn’t Ask You to Notice</a><span className="reference-description">How clarity, restraint, and predictability make software easier to use.</span></p>
        <p><a href="/writing/riemann-hypothesis-ai-and-prime-numbers.html">The Riemann Hypothesis, Prime Numbers, and the AI Proof Debate</a><span className="reference-description">A guide to prime numbers and the remarkable mathematical news of 2026.</span></p>
      </div>
    </section>
    <section className="reference-now" aria-labelledby="reference-now-title">
      <h2 id="reference-now-title">Now</h2>
      <p>At present, I’m spending most of my time strengthening the fundamentals behind the software I build. I’m interested in the parts of development that are easy to overlook when attention is fixed on the visible interface: how data moves through an application, how components and services depend on one another, how a system behaves when something fails, and how to make those behaviours understandable. I want to be able to explain not only what I have built, but the reasoning behind its structure and the trade-offs I accepted.</p>
      <p>I’m also returning to older projects with a stricter eye. Rather than treating every new feature as progress, I’m asking whether an existing feature is useful, whether the code is maintainable, and whether the interface communicates its purpose without asking too much of the person using it. That work involves testing, reading documentation, removing unnecessary parts, and learning to recognise when a smaller solution is the more complete one.</p>
      <p>Outside implementation, I’ve been reading and thinking about the place of technology in education, work, and public life — especially the relationship between automated assistance and human judgement. I’m interested in what these systems can genuinely help us do, where their limitations become important, and how people can remain informed participants rather than passive users. The aim is not to arrive at a fixed opinion too quickly, but to keep learning, check claims against evidence, and let practical experience improve the questions I ask.</p>
    </section>
    <footer className="reference-connect">
      <p>Elsewhere, you can find me on <a href="https://github.com/TEJAS-MK2" target="_blank" rel="noopener noreferrer">GitHub</a> and <a href="https://www.instagram.com/koi.nam.nai.mila" target="_blank" rel="noopener noreferrer">Instagram</a>, or reach me at <a href="mailto:omarchyhyprland@gmail.com">email</a>.</p>
      <p className="reference-copyright">© 2026 Pijush Chakraborty</p>
      <p className="reference-legal-links"><a onClick={event => { if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); onNavigate('/terms') } }} href="/terms">Terms &amp; Conditions</a><span aria-hidden="true"> · </span><a onClick={event => { if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); onNavigate('/privacy') } }} href="/privacy">Privacy Policy</a></p>
    </footer>
  </main>
}


const gameSymbols = ['◆', '●', '▲', '■']
const oddSymbols = ['✳', '✦', '◇', '⬟']

const dialogFocusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function getDialogFocusableElements(dialog: HTMLElement) {
  return Array.from(dialog.querySelectorAll<HTMLElement>(dialogFocusableSelector))
    .filter(element => !element.hasAttribute('hidden')
      && element.getAttribute('aria-hidden') !== 'true'
      && element.getClientRects().length > 0)
}
function SecretPlayground({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<'terminal' | 'game'>('terminal')
  const [command, setCommand] = useState('')
  const [lines, setLines] = useState<string[]>(['PIJUSH / PRIVATE CONSOLE', 'A small corner of the internet. Type help to see what is here.'])
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [baseSymbol, setBaseSymbol] = useState(() => gameSymbols[Math.floor(Math.random() * gameSymbols.length)])
  const [oddIndex, setOddIndex] = useState(() => Math.floor(Math.random() * 4))
  const [oddSymbol, setOddSymbol] = useState(() => oddSymbols[Math.floor(Math.random() * oddSymbols.length)])
  const [feedback, setFeedback] = useState('Find the symbol that does not belong.')
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => { if (mode === 'terminal') inputRef.current?.focus() }, [mode])
  const dialogRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const previousActiveElement = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const initialFocus = dialog.querySelector<HTMLElement>('#secret-command-input')
      ?? getDialogFocusableElements(dialog)[0]
      ?? dialog
    initialFocus.focus()

    return () => {
      document.body.style.overflow = previousBodyOverflow
      previousActiveElement?.focus()
    }
  }, [])
  const startGame = () => { setMode('game'); setFeedback('Find the symbol that does not belong.') }
  const executeCommand = (rawValue: string) => {
    const value = rawValue.trim().toLowerCase()
    if (!value) return
    setLines(current => [...current, '> ' + value])
    setCommand('')
    if (value === 'help') setLines(current => [...current, 'help       show commands', 'about      what this is', 'whoami     identify the visitor', 'date       show local time', 'ls         list this little place', 'play       open the odd-one-out game', 'clear      clear the terminal', 'exit       close the console'])
    else if (value === 'about') setLines(current => [...current, 'An intentionally small playground built into Pijush’s personal site.', 'No tracking. No accounts. Just a few lines of code and a tiny game.'])
    else if (value === 'whoami') setLines(current => [...current, 'A curious visitor. That is quite enough.'])
    else if (value === 'date') setLines(current => [...current, new Date().toLocaleString()])
    else if (value === 'ls') setLines(current => [...current, 'about.txt   notes/   tiny-game/   good-questions.txt'])
    else if (value === 'play') startGame()
    else if (value === 'clear') setLines([])
    else if (value === 'exit') onClose()
    else setLines(current => [...current, 'Command not found: ' + value + '. Try help.'])
  }
  const runCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    executeCommand(command)
  }
  const nextRoundSymbols = () => {
    setBaseSymbol(gameSymbols[Math.floor(Math.random() * gameSymbols.length)])
    setOddIndex(Math.floor(Math.random() * 4))
    setOddSymbol(oddSymbols[Math.floor(Math.random() * oddSymbols.length)])
  }
  const chooseSymbol = (index: number) => {
    if (index === oddIndex) { setScore(value => value + 1); setFeedback('Exactly. Your pattern radar is working.') }
    else setFeedback('Not that one. Look for the odd shape.')
    setRound(value => value + 1)
    nextRoundSymbols()
  }
  const onDialogKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key !== 'Tab') return

    const dialog = dialogRef.current
    if (!dialog) return

    const focusable = getDialogFocusableElements(dialog)
    if (focusable.length === 0) {
      event.preventDefault()
      dialog.focus()
      return
    }

    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const focusIsOutsideDialog = !dialog.contains(document.activeElement)

    if (event.shiftKey && (document.activeElement === first || focusIsOutsideDialog)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (document.activeElement === last || focusIsOutsideDialog)) {
      event.preventDefault()
      first.focus()
    }
  }
  return <div className="secret-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <section ref={dialogRef} className="secret-window" role="dialog" aria-modal="true" aria-labelledby="secret-title" tabIndex={-1} onKeyDown={onDialogKeyDown}>
      <header className="secret-window-head"><div><span className="secret-kicker">PIJUSH / AFTER HOURS</span><h2 id="secret-title">{mode === 'terminal' ? 'A little terminal.' : 'Odd one out.'}</h2></div><button className="secret-close" type="button" onClick={onClose} aria-label="Close secret playground">×</button></header>
      <div className="secret-tabs" role="group" aria-label="Playground mode">
        <button type="button" aria-pressed={mode === 'terminal'} className={mode === 'terminal' ? 'is-active' : ''} onClick={() => setMode('terminal')}>TERMINAL</button>
        <button type="button" aria-pressed={mode === 'game'} className={mode === 'game' ? 'is-active' : ''} onClick={startGame}>TINY GAME</button>
      </div>
      {mode === 'terminal' ? <div className="secret-terminal">
        <div className="secret-output" aria-live="polite">{lines.map((line, index) => <p key={index + '-' + line}>{line}</p>)}</div>
        <form className="secret-command" onSubmit={runCommand}><label htmlFor="secret-command-input">visitor<span>:</span>~$</label><input ref={inputRef} id="secret-command-input" value={command} onChange={event => setCommand(event.target.value)} autoComplete="off" spellCheck={false} aria-label="Terminal command" /><button type="submit">RUN ↵</button></form>
        <p className="secret-hint">Try <button type="button" onClick={() => { executeCommand('help'); inputRef.current?.focus() }}>help</button> or <button type="button" onClick={startGame}>play</button>.</p>
      </div> : <div className="secret-game">
        <div className="secret-game-meta"><span>ROUND {String(round + 1).padStart(2, '0')}</span><span>SCORE {String(score).padStart(2, '0')}</span></div>
        <p className="secret-game-prompt">One of these shapes is different. Find it.</p>
        <div className="secret-game-grid">{[0, 1, 2, 3].map(index => <button type="button" key={round + '-' + index} onClick={() => chooseSymbol(index)} aria-label={'Choose shape ' + (index + 1)} className="secret-game-tile">{index === oddIndex ? oddSymbol : baseSymbol}</button>)}</div>
        <p className="secret-game-feedback" aria-live="polite">{feedback}</p>
        <button className="secret-game-reset" type="button" onClick={() => { setScore(0); setRound(0); setFeedback('Score reset. Find the odd symbol.'); nextRoundSymbols() }}>RESET SCORE ↺</button>
      </div>}
      <footer className="secret-window-foot"><span>NO TRACKING · JUST FOR FUN</span><span>ESC TO CLOSE</span></footer>
    </section>
  </div>
}

export default function App() {
  const [path, setPath] = useState(readPath)
  const [secretOpen, setSecretOpen] = useState(false)
  const nameTapCount = useRef(0)
  const handleSecretTap = () => { nameTapCount.current += 1; if (nameTapCount.current >= 5) { setSecretOpen(true); nameTapCount.current = 0 } }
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
    const url = window.location.origin + path
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]')
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (metadata.indexable) {
      if (ogUrl) ogUrl.content = url
      else {
        const meta = document.createElement('meta')
        meta.setAttribute('property', 'og:url')
        meta.content = url
        document.head.appendChild(meta)
      }
      if (canonical) canonical.href = url
      else {
        const link = document.createElement('link')
        link.rel = 'canonical'
        link.href = url
        document.head.appendChild(link)
      }
    } else {
      ogUrl?.remove()
      canonical?.remove()
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path])

  const navigate = (nextPath: string) => {
    const next = (nextPath.startsWith('/') ? nextPath : '/' + nextPath).replace(/\/+$/, '') || '/'
    if (next === path) return
    window.history.pushState({}, '', next)
    setPath(next)
  }

  const page = path === '/'
    ? <ReferenceHome onSecretTap={handleSecretTap} onNavigate={navigate} />
    : <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
        <RoutePages path={path} />
      </Suspense>

  useEffect(() => {
    const onShortcut = (event: WindowEventMap['keydown']) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSecretOpen(true) }
      if (event.key === 'Escape') setSecretOpen(false)
    }
    window.addEventListener('keydown', onShortcut)
    return () => window.removeEventListener('keydown', onShortcut)
  }, [])
  return <>{path === '/' ? page : <SiteShell navigate={navigate} pathname={path}>{page}</SiteShell>}{secretOpen && <SecretPlayground onClose={() => setSecretOpen(false)} />}</>
}

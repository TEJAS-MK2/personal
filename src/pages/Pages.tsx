import { useMemo, useState, type ReactNode } from 'react'
import './writing-archive.css'

function PageIntro({ number, label, title, children }: { number: string; label: string; title: ReactNode; children?: ReactNode }) {
  return <header className="page-intro">
    <p className="eyebrow"><span>{number}</span>{label}</p>
    <span className="page-folio">PERSONAL NOTEBOOK / {number}</span>
    <h1>{title}</h1>
    {children && <div className="page-lede">{children}</div>}
  </header>
}

const interests = [
  { number: '01', title: 'Web interfaces', copy: 'Frontend engineering, responsive systems and the details that make software feel clear and considered.' },
  { number: '02', title: 'Systems & networking', copy: 'Linux, networks, servers and understanding what happens after you press Enter.' },
  { number: '03', title: 'Security', copy: 'Learning how systems fail, reasoning about risk and testing responsibly in controlled environments.' },
  { number: '04', title: 'Developer tools', copy: 'Small utilities, command-line workflows and experiments that make everyday work better.' },
]

const toolkit = [
  { group: 'WEB', items: 'HTML, CSS, JavaScript, TypeScript, React, Vite' },
  { group: 'BACKEND', items: 'Node.js, APIs, WebSocket, MongoDB' },
  { group: 'MOBILE', items: 'Flutter, Android tooling' },
  { group: 'SYSTEMS', items: 'Python, Git, Linux, Termux, Ubuntu, Raspberry Pi' },
  { group: 'WORKSPACE', items: 'VS Code, browser developer tools, GitHub' },
]

export function HomePage() {
  return <div className="home-page">
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE STUDENT <span className="eyebrow-note">BASED IN INDIA</span></p>
        <h1>I like to know<br />what’s <em>underneath.</em></h1>
        <p className="hero-intro">I’m Pijush — a student who learns by building for the web, exploring systems, and figuring out why software behaves the way it does.</p>
        <div className="hero-actions">
          <a className="button-link" href="#about">A little about me <span>↘</span></a>
          <a className="text-link" href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
        </div>
        <div className="hero-foot"><span>LEARNING IN PUBLIC</span><span>BUILD / TEST / UNDERSTAND</span></div>
      </div>
      <div className="hero-visual">
        <p className="visual-coordinate">PERSONAL NOTEBOOK <span>/</span> 2026</p>
        <div className="portrait-frame"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3JYUOupfnbfGuibIt7uE53FdEg8/3697d0d4-5f7e-482e-b45d-4126bb77bf9a.webp" alt="Portrait of Pijush Chakraborty" width="1096" height="1536" fetchPriority="high" decoding="async" /></div>
        <p className="visual-caption"><span>01 / THE PERSON</span><span>CURIOUS BY DEFAULT</span></p>
      </div>
      <span className="hero-index">01 <i>—</i> 04</span>
    </section>

    <section className="intro-block" id="about">
      <p className="eyebrow">A LITTLE CONTEXT <span>01</span></p>
      <div><h2>Curiosity starts the work.<br /><em>Building makes it real.</em></h2>
        <p>I’m interested in what happens on both sides of a screen: the interface someone uses and the systems quietly making it work. That curiosity takes me between design, code, operating systems, networks and the tools that connect them.</p>
        <a className="text-link" href="/about">More about me <span>↗</span></a>
      </div>
    </section>

    <section className="interest-section">
      <div className="section-top"><p className="eyebrow">SUBJECTS I KEEP EXPLORING <span>02</span></p><p className="section-aside">Different layers. One curiosity.</p></div>
      <div className="interest-index">{interests.map(item => <article className="interest-entry" key={item.number}>
        <span className="entry-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div><span className="entry-mark" aria-hidden="true">↗</span>
      </article>)}</div>
      <a className="text-link" href="/experiments">A closer look at my interests <span>↗</span></a>
    </section>

    <section className="now-section">
      <div className="now-mark">NOW<span>↘</span></div>
      <div><p className="eyebrow">CURRENTLY LEARNING</p><h2>Better interfaces.<br />Deeper systems.<br /><em>More reliable software.</em></h2>
        <p>Frontend craft, Linux and networking fundamentals, and building applications that behave well beyond the happy path.</p>
        <a className="button-link button-outline" href="/now">What has my attention <span>↗</span></a>
      </div>
    </section>

    <section className="toolkit-section">
      <div className="section-top"><p className="eyebrow">TOOLS ON MY WORKBENCH <span>03</span></p><p className="section-aside">Tools change. Fundamentals stay.</p></div>
      <div className="toolkit-list">{toolkit.map(item => <div className="toolkit-row" key={item.group}><span>{item.group}</span><p>{item.items}</p></div>)}</div>
      <a className="text-link" href="/uses">More about my setup <span>↗</span></a>
    </section>

    <section className="contact-band"><p className="eyebrow">OPEN TO GOOD CONVERSATIONS <span>04</span></p><h2>Have a question?<br /><em>Let’s compare notes.</em></h2><a className="button-link" href="/contact">Get in touch <span>↗</span></a><span className="contact-scribble" aria-hidden="true">✳</span></section>
  </div>
}

export function AboutPage() {
  return <div className="inner-page">
    <PageIntro number="01" label="ABOUT" title={<>I’m Pijush.<br /><em>Still figuring things out.</em></>}>
      <p>A computer science student drawn to the space between software, systems and design. I learn best by making things, testing them and understanding why they behave the way they do.</p>
    </PageIntro>
    <div className="story-layout"><p className="eyebrow">HOW I THINK</p><div><h2>Don’t just use the tool.<br /><em>Understand the tool.</em></h2><div className="prose"><p>I rarely want to stop at knowing which button to press. I want to know what happens behind it: which service responds, how data moves, what can fail and how the pieces fit together.</p><p>That curiosity takes me from frontend interfaces to Linux terminals, networking labs and mobile experiments. I’m still learning, and I like keeping that process visible.</p><p>I care about software that respects the person using it: clear interfaces, sensible defaults, useful feedback and engineering that holds up when things get messy.</p></div></div></div>
  </div>
}

export function ExperimentsPage() {
  return <div className="inner-page">
    <PageIntro number="02" label="INTERESTS" title={<>A few rabbit holes<br /><em>I’m happy to follow.</em></>}>
      <p>These subjects overlap more than they first appear. Understanding one layer often changes how I think about another.</p>
    </PageIntro>
    <div className="interest-detail-list">{interests.map(item => <article key={item.number}><span>{item.number}</span><div><h2>{item.title}</h2><p>{item.copy}</p></div></article>)}</div>
    <p className="page-footnote">These are areas I’m actively learning about, not claims of professional specialisation.</p>
  </div>
}

const writingEntries = [
  { number: '01', title: 'Will AI end the world before 2030?', href: '/writing/ai-before-2030.html', topic: 'AI & SOCIETY', summary: 'A careful look at catastrophic risk, the evidence available today, and what a 2030 horizon can — and cannot — tell us.', date: '09 DEC 2026', dateTime: '2026-12-09', time: '6 MIN READ' },
  { number: '02', title: 'Are we still thinking for ourselves?', href: '/writing/thinking-for-ourselves.html', topic: 'LEARNING & JUDGEMENT', summary: 'What research says about AI assistance, cognitive effort, and the difference between getting an answer and learning.', date: '09 DEC 2026', dateTime: '2026-12-09', time: '5 MIN READ' },
  { number: '03', title: 'The future of intelligence is not a contest', href: '/writing/future-of-human-judgement.html', topic: 'HUMAN–AI DECISIONS', summary: 'Why capability is only one part of intelligence, and why human judgement needs a meaningful place in automated decisions.', date: '09 DEC 2026', dateTime: '2026-12-09', time: '7 MIN READ' },
  { number: '04', title: 'Understanding technology, not just using it', href: '/writing/understanding-technology.html', topic: 'DIGITAL LITERACY', summary: 'A case for looking beneath familiar interfaces, understanding their assumptions, and making more informed choices.', date: '09 DEC 2026', dateTime: '2026-12-09', time: '7 MIN READ' },
  { number: '05', title: 'The quiet responsibility of building software', href: '/writing/quiet-responsibility-of-software.html', topic: 'SOFTWARE ENGINEERING', summary: 'Why security, reliability, privacy, and care belong in ordinary engineering decisions — not as an afterthought.', date: '09 DEC 2026', dateTime: '2026-12-09', time: '6 MIN READ' },
  { number: '06', title: 'The Internet Is Becoming Less Human', href: '/writing/internet-becoming-less-human.html', topic: 'THE SOCIAL WEB', summary: 'How automation, synthetic media, and recommendation systems are changing what online activity means.', date: '09 DEC 2026', dateTime: '2026-12-09', time: '7 MIN READ' },
  { number: '07', title: 'Accessibility Is Not a Finishing Touch', href: '/writing/accessibility-is-not-a-finishing-touch.html', topic: 'ACCESSIBLE DESIGN', summary: 'Why accessibility belongs in the foundations of every interface, not in a final round of polish.', date: '10 DEC 2026', dateTime: '2026-12-10', time: '6 MIN READ' },
  { number: '08', title: 'The Things a Good Interface Doesn’t Ask You to Notice', href: '/writing/what-a-good-interface-leaves-out.html', topic: 'INTERFACE DESIGN', summary: 'How clarity, restraint, and predictability make software easier to use and easier to trust.', date: '10 DEC 2026', dateTime: '2026-12-10', time: '6 MIN READ' },
  { number: '09', title: 'The Riemann Hypothesis, Prime Numbers, and the AI Proof Debate', href: '/writing/riemann-hypothesis-ai-and-prime-numbers.html', topic: 'MATHEMATICS & AI', summary: 'A guide to the hidden pattern in prime numbers and the extraordinary 2026 reports of an AI-assisted proof.', date: '10 DEC 2026', dateTime: '2026-12-10', time: '8 MIN READ' },
]

export function WritingPage() {
  const [query, setQuery] = useState('')
  const [activeTopic, setActiveTopic] = useState('ALL')
  const topics = Array.from(new Set(writingEntries.map(entry => entry.topic)))
  const filteredEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    return writingEntries.filter(entry => {
      const matchesTopic = activeTopic === 'ALL' || entry.topic === activeTopic
      const searchableText = `${entry.title} ${entry.topic} ${entry.summary}`.toLocaleLowerCase()
      return matchesTopic && (!normalizedQuery || searchableText.includes(normalizedQuery))
    })
  }, [activeTopic, query])
  const filtersActive = query.trim().length > 0 || activeTopic !== 'ALL'
  const clearFilters = () => {
    setQuery('')
    setActiveTopic('ALL')
  }

  return <div className="inner-page writing-page">
    <PageIntro number="03" label="FIELD NOTES / NINE ESSAYS" title={<>Ideas worth<br /><em>sitting with.</em></>}>
      <p>Writing about the systems we build, the tools we rely on, and the human questions that technology keeps bringing back. Each essay includes its sources so the argument can be checked, challenged, and followed further.</p>
    </PageIntro>
    <div className="writing-filter" role="search" aria-label="Search published essays">
      <div className="writing-filter-field">
        <label htmlFor="writing-search">SEARCH THE ARCHIVE</label>
        <input
          id="writing-search"
          type="search"
          placeholder="Try “AI”, “interfaces”, or “judgement”"
          value={query}
          onChange={event => setQuery(event.target.value)}
          autoComplete="off"
        />
      </div>
      <div className="writing-filter-field">
        <label htmlFor="writing-topic">FILTER BY TOPIC</label>
        <select id="writing-topic" value={activeTopic} onChange={event => setActiveTopic(event.target.value)}>
          <option value="ALL">All topics</option>
          {topics.map(topic => <option key={topic} value={topic}>{topic}</option>)}
        </select>
      </div>
      {filtersActive && <button className="writing-filter-clear" type="button" onClick={clearFilters}>CLEAR FILTERS</button>}
    </div>
    <p className="writing-results" role="status" aria-live="polite">
      {filteredEntries.length} {filteredEntries.length === 1 ? 'essay' : 'essays'} {filtersActive ? 'found' : 'in the archive'}
    </p>
    <ol className="writing-archive" aria-label="Published essays">
      {filteredEntries.length > 0 ? filteredEntries.map(entry => <li className="writing-archive-item" key={entry.number}>
        <a className="writing-entry" href={entry.href}>
          <span className="writing-entry-number">{entry.number}</span>
          <span className="writing-entry-copy">
            <span className="writing-entry-topic">{entry.topic}</span>
            <h2 className="writing-entry-title">{entry.title}</h2>
            <span className="writing-entry-summary">{entry.summary}</span>
          </span>
          <span className="writing-entry-meta"><time dateTime={entry.dateTime}>{entry.date}</time><span>{entry.time}</span><span className="writing-entry-arrow" aria-hidden="true">↗</span></span>
        </a>
      </li>) : <li className="writing-empty">
        <p>No essays match those filters.</p>
        <span>Try another phrase or choose a different topic.</span>
      </li>}
    </ol>
    <p className="page-footnote">Nine essays · Independently written · Research links included with each piece.</p>
  </div>
}

export function UsesPage() {
  return <div className="inner-page">
    <PageIntro number="04" label="USES" title={<>The tools I reach for<br /><em>when making things.</em></>}><p>A practical snapshot of the software and environments I use. Not endorsements or skill rankings — just the current workbench.</p></PageIntro>
    <div className="toolkit-list uses-list">{toolkit.map(item => <div className="toolkit-row" key={item.group}><span>{item.group}</span><p>{item.items}</p></div>)}</div>
    <p className="page-footnote">The exact setup changes from project to project. I prefer tools that are understandable, reliable and easy to maintain.</p>
  </div>
}

export function NowPage() {
  return <div className="inner-page">
    <PageIntro number="05" label="NOW" title={<>What has my<br /><em>attention lately.</em></>}><p>A snapshot of what I’m spending time learning. This changes as new questions come up.</p></PageIntro>
    <div className="now-focus-list">
      <article><span>01 / FRONTEND</span><h2>Making interfaces feel considered</h2><p>Typography, responsive layout, accessibility and the small interaction details that make a site feel intentional.</p></article>
      <article><span>02 / SYSTEMS</span><h2>Understanding what’s underneath</h2><p>Linux, command-line tools, networking concepts and the way services communicate.</p></article>
      <article><span>03 / ENGINEERING</span><h2>Building software that holds up</h2><p>Application structure, APIs, data handling, testing and local-first development patterns.</p></article>
    </div>
    <p className="page-footnote">Last reviewed: December 2026.</p>
  </div>
}

export function ContactPage() {
  return <div className="inner-page contact-page">
    <PageIntro number="06" label="CONTACT" title={<>Have an idea?<br /><em>Let’s talk code.</em></>}><p>Questions, thoughtful feedback or a conversation about making software — find me here.</p></PageIntro>
    <a className="contact-destination" href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer"><span><small>GITHUB PROFILE</small><strong>github.com/TEJAS-MK2</strong></span><span>↗</span></a>
    <p className="page-footnote">GitHub is the public contact route linked here. I don’t publish a personal email address on this site.</p>
  </div>
}

export function NotFoundPage() {
  return <div className="inner-page not-found-page"><PageIntro number="404" label="NOT FOUND" title={<>Wrong turn.<br /><em>It happens.</em></>} /><a className="button-link" href="/">Back to the homepage <span>↗</span></a></div>
}

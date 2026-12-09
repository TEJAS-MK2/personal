import type { ReactNode } from 'react'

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
        <div className="visual-coordinate">PERSONAL NOTEBOOK&nbsp; / &nbsp;2026</div>
        <div className="portrait-frame"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3JYUOupfnbfGuibIt7uE53FdEg8/3697d0d4-5f7e-482e-b45d-4126bb77bf9a.webp" alt="Portrait of Pijush Chakraborty" width="1096" height="1536" fetchPriority="high" decoding="async" /></div>
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="visual-stamp"><span>P.</span><small>MAKE<br />THINGS<br />MAKE SENSE</small></div>
        <p className="visual-caption">CURIOUS BY DEFAULT</p>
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
      <div className="interest-grid">{interests.map(item => <article className="interest-card" key={item.number}>
        <span className="card-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div>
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

export function WritingPage() {
  const notes = [
    { number: '01', title: 'Observe before changing things', copy: 'When something breaks, understand what is happening first. Logs, small tests and a clear reproduction beat random edits.' },
    { number: '02', title: 'The interface is part of the engineering', copy: 'Readable content, useful feedback and predictable behaviour are not finishing touches. They are part of making software work.' },
    { number: '03', title: 'Learn the layers underneath', copy: 'A browser, an API, a server and a network each have their own responsibilities. Knowing where one ends and another begins makes debugging easier.' },
  ]
  return <div className="inner-page">
    <PageIntro number="03" label="FIELD NOTES" title={<>Notes from the<br /><em>learning process.</em></>}><p>Small observations I return to while building and experimenting. More notebook than publication.</p></PageIntro>
    <div className="interest-detail-list">{notes.map(note => <article key={note.number}><span>{note.number}</span><div><h2>{note.title}</h2><p>{note.copy}</p></div></article>)}</div>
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

import type { ReactNode } from 'react'

function PageIntro({ number, label, title, children }: {
  number: string
  label: string
  title: ReactNode
  children?: ReactNode
}) {
  return <header className="page-intro">
    <p className="section-kicker"><span>{number}</span>{label}</p>
    <h1>{title}</h1>
    {children && <div className="page-lede">{children}</div>}
  </header>
}

const interests = [
  { number: '01', title: 'Web interfaces', copy: 'Interfaces that feel fast, clear and considered. I enjoy working across the details: structure, interaction, accessibility and visual rhythm.' },
  { number: '02', title: 'Systems & networking', copy: 'Linux, operating systems, servers, how devices communicate and the layers that make applications work beyond the browser.' },
  { number: '03', title: 'Responsible security learning', copy: 'How services are exposed, how to understand risk and how to test systems responsibly in a controlled lab.' },
  { number: '04', title: 'Developer tools', copy: 'Editors, command-line workflows, automation and small utilities that make development more useful.' },
]

const toolkit = [
  { group: 'WEB', items: 'HTML · CSS · JavaScript · TypeScript · React · Vite' },
  { group: 'BACKEND', items: 'Node.js · APIs · WebSocket · MongoDB' },
  { group: 'MOBILE', items: 'Flutter · Android tooling' },
  { group: 'ENVIRONMENT', items: 'Python · Git · Linux · Termux · VS Code' },
]

export function HomePage() {
  return <div className="home-page">
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> COMPUTER SCIENCE STUDENT & BUILDER</p>
        <h1>Curious by nature.<br /><em>Practical by design.</em></h1>
        <p className="hero-intro">I’m Pijush — I learn by taking software apart, understanding how it works, and building my own version. My interests move between the web, systems and the tools that connect them.</p>
        <div className="hero-actions">
          <a className="button-link" href="#interests">A little about what I do <span aria-hidden="true">↘</span></a>
          <a className="quiet-link" href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-index"><span>BASED IN INDIA</span><span>LEARNING IN PUBLIC, ONE STEP AT A TIME</span></div>
      </div>
      <figure className="hero-portrait">
        <div className="portrait-paper"><img src="/profile-photo.jpg" alt="Portrait of Pijush Chakraborty" width="1050" height="1472" fetchPriority="high" /></div>
        <figcaption><span>PIJUSH CHAKRABORTY</span><span>STUDENT DEVELOPER</span></figcaption>
      </figure>
      <div className="hero-side-note" aria-hidden="true">PERSONAL WEBSITE / 2026</div>
    </section>

    <section className="intro-strip">
      <p className="section-kicker"><span>00</span> A SHORT INTRODUCTION</p>
      <p className="intro-statement">I’m interested in the whole picture — <em>what people see, what developers build, and what happens underneath.</em></p>
    </section>

    <section className="content-section" id="interests">
      <div className="section-heading">
        <p className="section-kicker"><span>01</span> WHAT HOLDS MY ATTENTION</p>
        <h2>A few areas<br />I keep <em>exploring.</em></h2>
        <p className="section-description">I follow questions across disciplines rather than staying in one lane. These are the subjects I find myself returning to.</p>
      </div>
      <div className="interest-list">
        {interests.map(item => <article className="interest-row" key={item.number}>
          <span className="row-number">{item.number}</span>
          <h3>{item.title}</h3>
          <p>{item.copy}</p>
          <span className="row-mark" aria-hidden="true">↗</span>
        </article>)}
      </div>
      <a className="text-link" href="/experiments">Explore my interests <span aria-hidden="true">↗</span></a>
    </section>

    <section className="now-band">
      <div className="now-band-label"><span className="live-dot" /> RIGHT NOW</div>
      <div><h2>Learning, testing,<br /><em>then making it better.</em></h2>
        <p>Currently spending time with frontend engineering, Linux and networking fundamentals, and the craft of building dependable applications.</p>
        <a className="text-link" href="/now">What I’m focused on <span aria-hidden="true">↗</span></a>
      </div>
      <span className="now-index" aria-hidden="true">02</span>
    </section>

    <section className="content-section toolkit-section">
      <div className="section-heading">
        <p className="section-kicker"><span>03</span> THE WORKBENCH</p>
        <h2>Tools are useful.<br /><em>Understanding is better.</em></h2>
        <p className="section-description">A snapshot of the technologies and environments I use while learning and building. The list changes with the problem.</p>
      </div>
      <div className="toolkit-list">
        {toolkit.map(item => <div className="toolkit-row" key={item.group}><span>{item.group}</span><p>{item.items}</p></div>)}
      </div>
      <a className="text-link" href="/uses">More about my setup <span aria-hidden="true">↗</span></a>
    </section>

    <section className="closing-note">
      <p className="section-kicker"><span>04</span> KEEP IN TOUCH</p>
      <h2>Good ideas start<br />with a <em>conversation.</em></h2>
      <p>If you’re interested in software, have a question or want to exchange ideas, I’d be glad to hear from you.</p>
      <a className="button-link" href="/contact">Get in touch <span aria-hidden="true">↗</span></a>
    </section>
  </div>
}

export function AboutPage() {
  return <div className="inner-page">
    <PageIntro number="01" label="ABOUT" title={<>A little context.<br /><em>A lot of curiosity.</em></>}>
      <p>I’m Pijush Chakraborty, a computer science student who enjoys learning through practical work. I’m drawn to the space where software, systems and thoughtful design meet.</p>
    </PageIntro>
    <div className="editorial-columns">
      <section><p className="section-kicker"><span>A</span> HOW I LEARN</p><h2>Start with the<br /><em>how and why.</em></h2></section>
      <div className="prose"><p>I rarely want to stop at knowing which button to press. I want to understand what happens behind it: which service responds, how data moves, what can fail and how the pieces fit together.</p><p>That curiosity usually turns into an experiment. I read, try things in a safe environment, make something small and refine it when I understand the problem a little better.</p></div>
    </div>
    <div className="editorial-columns">
      <section><p className="section-kicker"><span>B</span> WHAT MATTERS</p><h2>Useful over<br /><em>unnecessary.</em></h2></section>
      <div className="prose"><p>I appreciate software that respects the person using it. Clear writing, sensible defaults, fast interactions and careful engineering matter more to me than effects that exist only to impress.</p><p>This website follows the same idea: a straightforward introduction, the things I’m learning and a few ways to get in touch.</p></div>
    </div>
  </div>
}

export function ExperimentsPage() {
  return <div className="inner-page">
    <PageIntro number="02" label="INTERESTS" title={<>Questions worth<br /><em>following.</em></>}>
      <p>My interests overlap. Learning how a network works can change how I build an app; thinking about an interface can make me reconsider the system behind it.</p>
    </PageIntro>
    <div className="interest-detail-list">
      {interests.map(item => <article key={item.number}><span>{item.number}</span><div><h2>{item.title}</h2><p>{item.copy}</p></div></article>)}
    </div>
    <p className="page-footnote">These are learning interests, not claims of professional specialisation.</p>
  </div>
}

export function WritingPage() {
  const notes = [
    { number: '01', title: 'Observe before changing things', copy: 'When something breaks, first understand what is actually happening. Logs, small tests and a clear reproduction beat random edits.' },
    { number: '02', title: 'The interface is part of the engineering', copy: 'Readable content, useful feedback and predictable behaviour are not finishing touches. They are part of making software work.' },
    { number: '03', title: 'Learn the layers underneath', copy: 'A browser, an API, a server and a network each have their own responsibilities. Knowing where one ends and another begins makes debugging easier.' },
  ]
  return <div className="inner-page">
    <PageIntro number="03" label="FIELD NOTES" title={<>Things I’m<br /><em>thinking through.</em></>}>
      <p>A small notebook of principles and observations I return to while learning and building. These are working notes, not a polished publication archive.</p>
    </PageIntro>
    <div className="interest-detail-list note-list">
      {notes.map(note => <article key={note.number}><span>{note.number}</span><div><h2>{note.title}</h2><p>{note.copy}</p></div></article>)}
    </div>
  </div>
}

export function UsesPage() {
  return <div className="inner-page">
    <PageIntro number="04" label="USES" title={<>The tools on<br /><em>my workbench.</em></>}>
      <p>A practical snapshot of the software and environments I use. This is a working toolkit, not a list of endorsements or skill rankings.</p>
    </PageIntro>
    <div className="toolkit-list uses-list">
      {toolkit.map(item => <div className="toolkit-row" key={item.group}><span>{item.group}</span><p>{item.items}</p></div>)}
      <div className="toolkit-row"><span>DAILY TOOLS</span><p>VS Code · GitHub · Browser developer tools</p></div>
      <div className="toolkit-row"><span>EXPERIMENTS</span><p>Termux · Ubuntu · Raspberry Pi · Android development tools</p></div>
    </div>
    <p className="page-footnote">The exact setup changes from project to project. I prefer tools that are understandable, reliable and easy to maintain.</p>
  </div>
}

export function NowPage() {
  return <div className="inner-page">
    <PageIntro number="05" label="NOW" title={<>What I’m<br /><em>working towards.</em></>}>
      <p>A living snapshot of the topics I’m spending time on at the moment. Updated as my focus changes.</p>
    </PageIntro>
    <div className="now-focus-list">
      <article><span>01 / FRONTEND</span><h2>Interfaces with intention</h2><p>Improving my eye for typography, responsive layout, accessibility and the small interaction details that make a site feel considered.</p></article>
      <article><span>02 / SYSTEMS</span><h2>Understanding the layers</h2><p>Practising with Linux, command-line tools, networking concepts and the way services communicate.</p></article>
      <article><span>03 / ENGINEERING</span><h2>Building reliable software</h2><p>Working through application structure, APIs, data handling, testing and local-first development patterns.</p></article>
    </div>
    <p className="page-footnote">Last reviewed: December 2026.</p>
  </div>
}

export function ContactPage() {
  return <div className="inner-page contact-page">
    <PageIntro number="06" label="CONTACT" title={<>Have something<br /><em>on your mind?</em></>}>
      <p>Questions, thoughtful feedback, interesting ideas or a conversation about building software are all welcome.</p>
    </PageIntro>
    <a className="contact-destination" href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">
      <span><small>PUBLIC PROFILE</small><strong>GitHub / TEJAS-MK2</strong></span><span aria-hidden="true">↗</span>
    </a>
    <p className="page-footnote">GitHub is the public contact route linked here. I don’t publish a personal email address on this site.</p>
  </div>
}

export function NotFoundPage() {
  return <div className="inner-page not-found-page">
    <PageIntro number="404" label="NOT FOUND" title={<>This page<br /><em>isn’t here.</em></>} />
    <a className="button-link" href="/">Back to the homepage <span aria-hidden="true">↗</span></a>
  </div>
}

import type { ReactNode } from 'react'

function PageIntro({ index, eyebrow, title, children }: {
  index: string; eyebrow: string; title: ReactNode; children?: ReactNode
}) {
  return <header className="page-intro">
    <p className="eyebrow">{index} / {eyebrow}</p>
    <h1>{title}</h1>
    {children && <div className="page-lede">{children}</div>}
  </header>
}

const focusAreas = [
  { number: '01', title: 'Systems & networking', copy: 'Tracing how services communicate, how data moves and where reliability problems begin.' },
  { number: '02', title: 'Web interfaces', copy: 'Building with HTML, CSS, JavaScript and React, with attention to layout, accessibility and the details of interaction.' },
  { number: '03', title: 'Developer tools', copy: 'Exploring editors, command-line workflows and small utilities that make everyday development easier.' },
]

export function HomePage() {
  return <div className="reference-home">
    <section className="reference-hero">
      <div className="reference-hero-top"><span>PERSONAL SITE</span><span>COMPUTER SCIENCE · SOFTWARE</span></div>
      <div className="reference-hero-main">
        <div className="reference-hero-copy">
          <p className="reference-eyebrow"><i /> STUDENT DEVELOPER</p>
          <h1>Pijush<br /><em>Chakraborty.</em></h1>
          <p className="reference-hero-lede">I study computer science and build software to understand it better — from browser interfaces and developer tools to the systems that support them.</p>
          <div className="reference-hero-links">
            <a href="#work" className="reference-primary-link">A little about my work <span>↓</span></a>
            <a href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer" className="reference-secondary-link">GitHub ↗</a>
          </div>
          <div className="reference-toolkit-preview" aria-label="Current technology toolkit">
            <span className="reference-toolkit-label">CURRENT TOOLKIT</span>
            <div className="reference-toolkit-tags"><span>TypeScript</span><span>React</span><span>Node.js</span><span>Python</span><span>Flutter</span></div>
          </div>
        </div>
        <div className="reference-profile-visual">
          <div className="reference-profile-frame">
            <img src="https://avatars.githubusercontent.com/u/300078060?v=4" alt="Pijush's public GitHub avatar" />
            
          </div>
          <div className="reference-profile-caption"><span>STUDENT DEVELOPER</span><span>SOFTWARE & SYSTEMS</span></div>
        </div>
      </div>
      <div className="reference-hero-bottom"><span>SELECTED INTERESTS BELOW ↓</span><span>LEARNING THROUGH PRACTICE</span></div>
    </section>

    <section className="reference-intro-line">
      <span>HOW I LEARN</span>
      <p>I learn best by taking things apart, reading how they work and building small versions of my own. That process keeps me curious about both the engineering and the experience of software.</p>
    </section>

    <section className="reference-section reference-focus" id="work" aria-labelledby="focus-title">
      <div className="reference-section-meta"><span>01 / WHAT I EXPLORE</span><span>ALWAYS LEARNING</span></div>
      <div className="reference-section-title">
        <h2 id="focus-title">Areas I’m<br /><em>exploring.</em></h2>
        <p>A few subjects I return to while studying computer science and making things.</p>
      </div>
      <div className="reference-focus-list">{focusAreas.map(item => <article key={item.number}>
        <span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p><span className="reference-focus-arrow" aria-hidden="true">↗</span>
      </article>)}</div>
    </section>

    <section className="reference-contact" id="contact">
      <div className="reference-section-meta"><span>02 / CONTACT</span><span>OPEN TO A GOOD CONVERSATION</span></div>
      <h2>Let’s talk<br /><em>software.</em></h2>
      <p>If you’re building something interesting, have feedback or want to exchange ideas, you can find me on GitHub.</p>
      <a className="reference-primary-link" href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">Find me on GitHub <span>↗</span></a>
    </section>
  </div>
}

export function AboutPage() {
  return <div className="reference-subpage">
    <PageIntro index="01" eyebrow="ABOUT" title={<>A little<br /><em>about me.</em></>}>
      <p>I’m a computer science student interested in practical software engineering. I like understanding what happens behind an interface as much as thinking about how the interface feels to use.</p>
    </PageIntro>
    <section className="reference-subcopy"><h2>What keeps me curious</h2>
      <p>Developer tools, networks, browser interfaces, practical automation and the small details that make a product feel considered.</p>
    </section>
  </div>
}

export function ExperimentsPage() {
  return <div className="reference-subpage">
    <PageIntro index="02" eyebrow="INTERESTS" title={<>What I’m<br /><em>exploring.</em></>}>
      <p>Systems, creative web experiences, developer tools and the craft of making software feel clear.</p>
    </PageIntro>
  </div>
}

export function WritingPage() {
  return <div className="reference-subpage">
    <PageIntro index="03" eyebrow="NOTES" title={<>Notes and<br /><em>observations.</em></>}>
      <p>Technical notes and observations will appear here as they are ready to share.</p>
    </PageIntro>
  </div>
}

export function UsesPage() {
  return <div className="reference-subpage">
    <PageIntro index="04" eyebrow="USES" title={<>Tools I<br /><em>work with.</em></>}>
      <p>VS Code, Git, GitHub, JavaScript, TypeScript, React, Vite, Node.js, Python and Flutter are part of my current toolkit.</p>
    </PageIntro>
  </div>
}

export function NowPage() {
  return <div className="reference-subpage">
    <PageIntro index="05" eyebrow="NOW" title={<>Current<br /><em>focus.</em></>}>
      <p>Building useful developer experiences, exploring expressive web interfaces and improving the craft behind reliable applications.</p>
    </PageIntro>
  </div>
}

export function ContactPage() {
  return <div className="reference-subpage">
    <PageIntro index="06" eyebrow="CONTACT" title={<>Say<br /><em>hello.</em></>}>
      <p>For a thoughtful exchange, collaboration or just to say hello, GitHub is the best verified public starting point.</p>
    </PageIntro>
    <a className="reference-text-link" href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">Find me on GitHub ↗</a>
  </div>
}

export function NotFoundPage() {
  return <div className="reference-subpage">
    <PageIntro index="404" eyebrow="NOT FOUND" title={<>This path<br /><em>goes nowhere.</em></>} />
    <a className="reference-text-link" href="/">Return home ↗</a>
  </div>
}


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
  { number: '01', title: 'Systems & infrastructure', copy: 'Understanding the layers beneath an interface: architecture, data, networking and the decisions that make software dependable.' },
  { number: '02', title: 'Creative web', copy: 'Building expressive browser experiences where interaction, motion and visual clarity work together.' },
  { number: '03', title: 'Developer tools', copy: 'Exploring editors, utilities and workflows that make building software more accessible and enjoyable.' },
]

export function HomePage() {
  return <div className="reference-home">
    <section className="reference-hero">
      <div className="reference-hero-top"><span>STUDENT DEVELOPER</span><span>INDEPENDENT / EST. 2026</span></div>
      <div className="reference-hero-main">
        <div className="reference-hero-copy">
          <p className="reference-eyebrow"><i /> HELLO, I'M PIJUSH</p>
          <h1>Pijush<br /><em>Chakraborty.</em></h1>
          <p className="reference-hero-lede">I build things for the web, explore how technology works and learn by turning curious ideas into real, working software.</p>
          <div className="reference-hero-links">
            <a href="#work" className="reference-primary-link">Explore what I do <span>↓</span></a>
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
            <span className="reference-profile-index">FIG. 01 / PROFILE</span>
          </div>
          <div className="reference-profile-caption"><span>CURIOUS BY DEFAULT</span><span>BUILD / LEARN / REPEAT</span></div>
        </div>
      </div>
      <div className="reference-hero-bottom"><span>SCROLL TO EXPLORE ↓</span><span>BASED IN INDIA · BUILDING IN PUBLIC</span></div>
    </section>

    <section className="reference-intro-line">
      <span>A LITTLE ABOUT ME</span>
      <p>Technology is a playground for questions. I like learning how things work, then making something useful with what I discover.</p>
    </section>

    <section className="reference-section reference-focus" id="work" aria-labelledby="focus-title">
      <div className="reference-section-meta"><span>01 / WHAT I EXPLORE</span><span>ALWAYS LEARNING</span></div>
      <div className="reference-section-title">
        <h2 id="focus-title">Things I keep<br /><em>coming back to.</em></h2>
        <p>Different disciplines, one shared instinct: understand how things work, then see what else they can do.</p>
      </div>
      <div className="reference-focus-list">{focusAreas.map(item => <article key={item.number}>
        <span>{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div><span className="reference-focus-arrow" aria-hidden="true">↗</span>
      </article>)}</div>
    </section>

    <section className="reference-contact" id="contact">
      <div className="reference-section-meta"><span>02 / SAY HELLO</span><span>THE INTERNET IS SMALL</span></div>
      <h2>Have a good<br /><em>idea to share?</em></h2>
      <p>If you want to talk about technology, share an idea or compare notes on something you’re building, find me on GitHub.</p>
      <a className="reference-primary-link" href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">Find me on GitHub <span>↗</span></a>
    </section>
  </div>
}

export function AboutPage() {
  return <div className="reference-subpage">
    <PageIntro index="01" eyebrow="ABOUT" title={<>A person behind<br /><em>the pixels.</em></>}>
      <p>I’m Pijush, a student developer who learns by building. I’m interested in the way software works beneath the surface and how people experience it on the screen.</p>
    </PageIntro>
    <section className="reference-subcopy"><h2>What keeps me curious</h2>
      <p>Developer tools, networks, browser interfaces, practical automation and the small details that make a product feel considered.</p>
    </section>
  </div>
}

export function ExperimentsPage() {
  return <div className="reference-subpage">
    <PageIntro index="02" eyebrow="INTERESTS" title={<>Ideas in<br /><em>motion.</em></>}>
      <p>Systems, creative web experiences, developer tools and the craft of making software feel clear.</p>
    </PageIntro>
  </div>
}

export function WritingPage() {
  return <div className="reference-subpage">
    <PageIntro index="03" eyebrow="NOTES" title={<>Notes from<br /><em>the process.</em></>}>
      <p>Technical notes and observations will appear here as they are ready to share.</p>
    </PageIntro>
  </div>
}

export function UsesPage() {
  return <div className="reference-subpage">
    <PageIntro index="04" eyebrow="USES" title={<>Tools of<br /><em>the trade.</em></>}>
      <p>VS Code, Git, GitHub, JavaScript, TypeScript, React, Vite, Node.js, Python and Flutter are part of my current toolkit.</p>
    </PageIntro>
  </div>
}

export function NowPage() {
  return <div className="reference-subpage">
    <PageIntro index="05" eyebrow="NOW" title={<>What I’m<br /><em>focused on.</em></>}>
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


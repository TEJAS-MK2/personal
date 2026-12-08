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
  { number: '01', title: 'Systems & networking', copy: 'Understanding how services communicate, how data moves and what makes infrastructure dependable.' },
  { number: '02', title: 'Web interfaces', copy: 'Building with the web platform and React, with care for accessibility, performance and the details of interaction.' },
  { number: '03', title: 'Developer tools', copy: 'Exploring editors, command-line workflows and small utilities that make the work of building software better.' },
]

const principles = [
  { number: '01', title: 'Understand before abstracting', copy: 'Start with the fundamentals, inspect how things work and reach for a tool when its trade-offs make sense.' },
  { number: '02', title: 'Make the interface clear', copy: 'Prefer useful hierarchy, readable content and predictable interactions over decoration that gets in the way.' },
  { number: '03', title: 'Learn by making', copy: 'Turn questions into small experiments, test the result and keep improving what is useful.' },
]

export function HomePage() {
  return <div className="reference-home">
    <section className="reference-hero">
      <div className="reference-hero-top"><span>PERSONAL WEBSITE</span><span>COMPUTER SCIENCE · SOFTWARE</span></div>
      <div className="reference-hero-main">
        <div className="reference-hero-copy">
          <p className="reference-eyebrow"><i /> STUDENT DEVELOPER</p>
          <h1>Pijush<br /><em>Chakraborty.</em></h1>
          <p className="reference-hero-lede">I study computer science and build software to understand it better — from browser interfaces and developer tools to the systems that support them.</p>
          <div className="reference-hero-links">
            <a href="#exploring" className="reference-primary-link">What I’m exploring <span>↓</span></a>
            <a href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer" className="reference-secondary-link">GitHub ↗</a>
          </div>
          <div className="reference-toolkit-preview" aria-label="Current technology toolkit">
            <span className="reference-toolkit-label">TOOLS I’M LEARNING WITH</span>
            <div className="reference-toolkit-tags"><span>TypeScript</span><span>React</span><span>Node.js</span><span>Python</span><span>Flutter</span></div>
          </div>
        </div>
        <figure className="reference-profile-visual">
          <div className="reference-profile-frame">
            <img src="/profile-photo.jpg" alt="Portrait of Pijush Chakraborty" width="1050" height="1472" fetchPriority="high" />
          </div>
          <figcaption className="reference-profile-caption"><span>PIJUSH CHAKRABORTY</span><span>STUDENT DEVELOPER</span></figcaption>
        </figure>
      </div>
      <div className="reference-hero-bottom"><span>BUILT A LITTLE AT A TIME ↓</span><span>LEARNING THROUGH PRACTICE</span></div>
    </section>

    <section className="reference-intro-line" aria-label="A note about this website">
      <span>A NOTE ON THIS SITE</span>
      <p>This is my small corner of the web: a place to introduce myself, share what I’m curious about and collect notes as I learn. It will keep changing as I do.</p>
    </section>

    <section className="reference-section reference-focus" id="exploring" aria-labelledby="focus-title">
      <div className="reference-section-meta"><span>01 / WHAT I EXPLORE</span><span>ALWAYS LEARNING</span></div>
      <div className="reference-section-title">
        <h2 id="focus-title">Things I keep<br /><em>coming back to.</em></h2>
        <p>A few subjects I return to while studying computer science and making things.</p>
      </div>
      <div className="reference-focus-list">{focusAreas.map(item => <article key={item.number}>
        <span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p><span className="reference-focus-arrow" aria-hidden="true">↗</span>
      </article>)}</div>
      <a className="reference-section-link" href="/experiments">More about my interests <span>↗</span></a>
    </section>

    <section className="reference-section reference-approach" aria-labelledby="approach-title">
      <div className="reference-section-meta"><span>02 / HOW I WORK</span><span>MY APPROACH</span></div>
      <div className="reference-section-title">
        <h2 id="approach-title">Curiosity,<br /><em>put to work.</em></h2>
        <p>I try to keep the process grounded: understand the problem, make the useful thing and pay attention to the details.</p>
      </div>
      <div className="reference-principles">{principles.map(item => <article key={item.number}>
        <span>{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div>
      </article>)}</div>
    </section>

    <section className="reference-contact" id="contact">
      <div className="reference-section-meta"><span>03 / CONTACT</span><span>OPEN TO A GOOD CONVERSATION</span></div>
      <h2>Have an idea?<br /><em>Say hello.</em></h2>
      <p>If you’re building something interesting, have feedback or want to exchange ideas, you can find me on GitHub.</p>
      <a className="reference-primary-link" href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">Find me on GitHub <span>↗</span></a>
    </section>
  </div>
}

export function AboutPage() {
  return <div className="reference-subpage">
    <PageIntro index="01" eyebrow="ABOUT" title={<>A little<br /><em>about me.</em></>}>
      <p>I’m a computer science student interested in practical software engineering. I enjoy understanding what happens behind an interface just as much as thinking about how the interface feels to use.</p>
    </PageIntro>
    <section className="reference-subcopy"><h2>What keeps me curious</h2>
      <p>Developer tools, networks, browser interfaces, practical automation and the small details that make software easier to understand and use.</p>
    </section>
    <section className="reference-subcopy"><h2>How I like to learn</h2>
      <p>I learn by reading, experimenting and building. Working through a real problem helps me connect concepts that can otherwise feel abstract.</p>
    </section>
  </div>
}

export function ExperimentsPage() {
  return <div className="reference-subpage">
    <PageIntro index="02" eyebrow="INTERESTS" title={<>What I’m<br /><em>exploring.</em></>}>
      <p>Systems, creative web experiences, developer tools and the craft of making software feel clear.</p>
    </PageIntro>
    <div className="reference-principles reference-interest-list">
      <article><span>01</span><div><h3>Systems & infrastructure</h3><p>Networks, operating systems, services and the layers that keep software running.</p></div></article>
      <article><span>02</span><div><h3>Creative web</h3><p>Interfaces that balance expressive visual ideas with accessibility and performance.</p></div></article>
      <article><span>03</span><div><h3>Developer experience</h3><p>Tools and workflows that make it easier to write, understand and maintain code.</p></div></article>
    </div>
  </div>
}

export function WritingPage() {
  return <div className="reference-subpage">
    <PageIntro index="03" eyebrow="NOTES" title={<>Notes and<br /><em>observations.</em></>}>
      <p>I’m collecting technical notes and observations as I learn. I’ll publish them here when they’re useful to share.</p>
    </PageIntro>
  </div>
}

export function UsesPage() {
  return <div className="reference-subpage">
    <PageIntro index="04" eyebrow="USES" title={<>Tools I<br /><em>work with.</em></>}>
      <p>VS Code, Git, GitHub, JavaScript, TypeScript, React, Vite, Node.js, Python and Flutter are part of my current toolkit.</p>
    </PageIntro>
    <section className="reference-subcopy"><h2>A practical toolkit</h2>
      <p>The tools change with the problem. I value understanding the platform underneath them and choosing a setup that stays useful rather than complicated.</p>
    </section>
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

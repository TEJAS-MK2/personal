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

export function WritingPage() {
  return <div className="inner-page writing-page">
    <PageIntro number="03" label="FIELD NOTES / DECEMBER 2026" title={<>Will AI end the world<br /><em>before 2030?</em></>}>
      <p>It is a fair question. The headlines swing between miracle and apocalypse; the evidence is less tidy, and more interesting, than either extreme.</p>
    </PageIntro>
    <article className="writing-article">
      <p className="writing-deck">My short answer: there is no solid basis for saying that AI is likely to end the world by 2030. But there are serious risks worth taking seriously now — including a few that are difficult to measure and even harder to reverse.</p>
      <p className="writing-meta">AN ESSAY ON AI RISK, UNCERTAINTY AND THE NEXT FOUR YEARS · 8 MIN READ</p>

      <h2>First, what do we mean by “end the world”?</h2>
      <p>People often use one sentence to describe several very different fears. One is that AI could contribute to human extinction. Another is that people might lose meaningful control over powerful systems, or that a small number of organisations could gain extraordinary influence. Then there are harms that are already much less hypothetical: fraud, manipulation, cyberattacks, biased decisions and disruption to work.</p>
      <p>Those outcomes matter, but they are not interchangeable. A convincing essay about AI should not quietly turn a risk of serious social damage into a prediction of human extinction. The distinction matters because the evidence, the timescale and the ways to reduce each risk are different.</p>

      <h2>What the evidence says today</h2>
      <p>The 2026 <a href="https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026" target="_blank" rel="noreferrer">International AI Safety Report</a>, prepared with input from more than 100 independent experts and nominees from over 30 countries and organisations, describes a field moving quickly — but not in a way that makes the future easy to call. Systems have improved at coding, reasoning and scientific tasks. At the same time, their abilities remain uneven: a model can perform impressively on a difficult benchmark and still make a basic mistake in a longer, messy task.</p>
      <p>The report lays out several plausible paths to 2030. Progress could slow because of limits in data, chips, energy or investment. It could continue at roughly the current pace. Or it could accelerate if AI systems become useful enough to speed up AI research itself. The report does not claim to know which path will win. That uncertainty is not a footnote; it is the central fact.</p>
      <p>There is also evidence of real harm already. The report documents AI being used in scams, fraud, influence operations and cyber activity, while warning that measuring the full scale of these harms remains difficult. These are not science-fiction scenarios. They are practical problems for people, companies and governments right now.</p>

      <h2>So why do serious people worry about catastrophe?</h2>
      <p>Because capability is only one part of the story. A powerful system could be misused by a person, behave in an unexpected way, or be deployed in an environment where nobody has a reliable way to supervise it. If systems become more autonomous and are given access to important tools, mistakes or misuse could travel further before a human notices.</p>
      <p>A 2026 Delphi study involving 272 international AI experts asked participants to assess 24 categories of risk. In its business-as-usual scenario, experts judged that 18 categories had at least a 10% chance of a catastrophic outcome over the following five years. The study defines catastrophic outcomes broadly — for example, more than one million deaths or over 100 billion US dollars in financial loss. That is a serious warning, but it is not a finding that AI has a 10% chance of making humanity extinct. Reading the number carefully is part of taking it seriously.</p>
      <p>There are also disagreements about how likely loss-of-control scenarios are, how soon they could become relevant, and whether current technical safeguards will scale to much more capable systems. Experts do not share one countdown clock. Some see a narrow window for prevention; others think the most dramatic scenarios are uncertain or overstated. Pretending that this debate is settled would be misleading.</p>

      <h2>Why 2030 is a useful horizon — not a deadline</h2>
      <p>Four years is close enough to make planning concrete, but far enough away that technology, policy and public choices can change the outcome. The UK Government Office for Science has published several AI scenarios for 2030 and is explicit that they are tools for stress-testing decisions, not predictions. That is a healthier way to think about the date: as a planning horizon, not an appointment with destiny.</p>
      <p>One scenario can imagine very capable systems; another can imagine slower progress and stubborn limitations. Neither becomes true just because someone writes it vividly. Forecasts help us ask better questions, but they are not evidence that a particular future is inevitable.</p>

      <h2>What would actually make the next few years safer?</h2>
      <p>Not panic, and not blind confidence. We need independent evaluations of powerful systems before and after release; meaningful reporting when models show dangerous capabilities; security practices that make theft and misuse harder; and clear responsibility when companies deploy systems into high-stakes settings. Researchers also need room to test systems honestly, including publishing failures rather than only impressive demonstrations.</p>
      <p>Governments have a role in setting expectations and coordinating across borders. Developers have a responsibility to understand what their systems can do, where they fail and what happens when safeguards are bypassed. The public deserves plain explanations instead of marketing promises or cinematic predictions.</p>
      <p>And there is a quieter point: the future is not made by AI companies alone. Choices about where systems are used, what decisions they are allowed to make, who benefits and who carries the risk are human choices. We should not describe those choices as if they were weather.</p>

      <h2>My conclusion</h2>
      <p>Will AI end the world before 2030? I don't think the available evidence lets anyone responsibly answer “yes”. It also does not justify a casual “impossible”. The honest answer is that extinction is an uncertain, high-impact possibility discussed by some researchers, while nearer-term harms are already visible and deserve immediate attention.</p>
      <p>I would rather we spend less time arguing over a dramatic date and more time building systems that can be checked, limited and held accountable. If AI becomes enormously capable, that work will matter even more. If progress slows, it will still have made the technology safer and more useful.</p>
      <p>Four years from now, I hope the important question is not whether we predicted the apocalypse correctly. I hope it is whether we were sensible enough to reduce the risks while there was still time to make choices.</p>

      <div className="writing-sources">
        <p className="eyebrow">SOURCES & FURTHER READING</p>
        <ol>
          <li><a href="https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026" target="_blank" rel="noreferrer">International AI Safety Report 2026</a> — an international scientific assessment of capabilities, emerging risks and risk management.</li>
          <li><a href="https://airisk.mit.edu/priorities" target="_blank" rel="noreferrer">Prioritizing the risks from Artificial Intelligence</a> — a Delphi study of 272 international experts, including its definitions and findings.</li>
          <li><a href="https://www.gov.uk/government/publications/ai-scenarios-2030-helping-policymakers-plan-for-the-future-of-ai/ai-scenarios-2030-helping-policymakers-plan-for-the-future-of-ai" target="_blank" rel="noreferrer">AI Scenarios 2030</a> — UK Government scenarios designed to explore uncertainty, not predict a single future.</li>
          <li><a href="https://ai-2027.com/" target="_blank" rel="noreferrer">AI 2027</a> — one detailed forecasting scenario; useful to consider, but not a consensus forecast.</li>
        </ol>
      </div>
      <p className="page-footnote">Written in December 2026. This is an independent student essay, not a scientific forecast. Claims and figures are linked to the original research so readers can check the context themselves.</p>
    </article>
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

import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const app = read('../src/App.tsx')
const shell = read('../src/components/SiteShell.tsx')
const router = read('../src/pages/RoutePages.tsx')
const pages = read('../src/pages/Pages.tsx')
const styles = read('../src/mobbin-style.css')
const policies = read('../supabase/storage-policies.sql')
const packageJson = JSON.parse(read('../package.json'))

test('all published routes are explicitly routed and unknown routes resolve to not-found', () => {
  for (const route of ['/about', '/experiments', '/writing', '/uses', '/now', '/contact', '/terms', '/privacy']) {
    assert.ok(router.includes(`'${route}'`), `Missing route ${route}`)
  }
  for (const route of ['/about', '/experiments', '/writing', '/uses', '/now', '/contact']) {
    assert.ok(shell.includes(`'${route}'`), `Missing navigation route ${route}`)
  }
  assert.match(router, /default: return <NotFoundPage \/>/)
})

test('Writing page metadata matches the direct-route document during client navigation', () => {
  assert.ok(app.includes("'/writing': { title: 'Field notes — Pijush Chakraborty', description: 'Working notes and observations about learning and building software.' }"))
})

test('navigation is route-aware and exposes active-page semantics', () => {
  assert.match(shell, /aria-current=\{pathname === item\.path \? 'page' : undefined\}/)
  assert.match(shell, /navigate\(path\)/)
  assert.match(shell, /Main navigation/)
})

test('homepage is a personal introduction and does not publish a project catalogue or timeline', () => {
  assert.doesNotMatch(pages, /GitHubTimeline|reference-timeline|id="projects"/)
  assert.match(pages, /Pijush/)
  assert.match(pages, /Systems & networking/)
  assert.match(pages, /Web interfaces/)
  assert.match(pages, /Developer tools/)
})

test('legacy storage policies remain present and idempotent during frontend cleanup', () => {
  const names = [
    'VAULT users can read their own files',
    'VAULT users can upload to their own folder',
    'VAULT users can update their own files',
    'VAULT users can delete their own files',
  ]
  for (const name of names) {
    assert.ok(policies.includes(`drop policy if exists "${name}" on storage.objects;`), `Missing idempotent drop for ${name}`)
    assert.equal((policies.match(new RegExp(`create policy "${name}"`, 'g')) ?? []).length, 1)
  }
})

test('portfolio dependencies do not include the unused Supabase client', () => {
  assert.equal(packageJson.dependencies?.['@supabase/supabase-js'], undefined)
  assert.equal(existsSync(new URL('../src/lib/supabase.ts', import.meta.url)), false)
})

test('site remains light-only, contains no dormant theme controls and exposes active navigation accessibly', () => {
  assert.doesNotMatch(shell, /pijush-theme|theme-toggle|aria-pressed/)
  assert.doesNotMatch(app, /pijush-theme|data-theme/)
  assert.doesNotMatch(styles, /:root\[data-theme=['"]dark['"]\]/)
  assert.doesNotMatch(styles, /theme-toggle|data-theme|color-scheme:\s*dark/)
  assert.equal(existsSync(new URL('../src/reference-style.css', import.meta.url)), false)
  assert.equal(existsSync(new URL('../src/components/CommandPalette.tsx', import.meta.url)), false)
  assert.equal(existsSync(new URL('../src/components/AgentMode.tsx', import.meta.url)), false)
  assert.match(shell, /aria-current/)
  assert.match(styles, /prefers-reduced-motion/)
})

test('route metadata is synchronized for search and social previews, and skip navigation can focus main', () => {
  assert.match(app, /og:title/)
  assert.match(app, /og:description/)
  assert.match(app, /twitter:title/)
  assert.match(app, /twitter:description/)
  assert.match(app, /og:url/)
  assert.match(shell, /<main id="main" tabIndex=\{-1\}>/)
  assert.match(styles, /min-height:40px/)
})

test('mobile layout keeps primary navigation visible and scales the hero and portrait on narrow screens', () => {
  assert.match(styles, /grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/)
  assert.match(styles, /\.main-nav a:nth-child\(5\)\{grid-column:2\}/)
  assert.match(styles, /\.hero h1\{margin:27px 0 19px;font-size:clamp\(48px,11\.5vw,68px\)/)
  assert.match(styles, /\.portrait-frame\{width:min\(72%,260px\)/)
  assert.match(styles, /@media\(max-width:380px\)/)
})


test('homepage uses the newly uploaded original portrait and permits only its exact image host', () => {
  const portraitUrl = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3JYUOupfnbfGuibIt7uE53FdEg8/3697d0d4-5f7e-482e-b45d-4126bb77bf9a.webp'
  assert.ok(pages.includes(`src="${portraitUrl}"`))
  assert.ok(pages.includes('width="1096" height="1536"'))
  assert.ok(!pages.includes('/profile-photo.webp'))
  assert.ok(!pages.includes('/profile-photo.avif'))
  assert.ok(read('../index.html').includes('https://d2ol7oe51mr4n9.cloudfront.net'))
})


test('homepage name has no decorative orange dot and uses the larger label size', () => {
  const homeStyles = read('../src/reference-home.css')
  assert.doesNotMatch(homeStyles, /\.reference-name:before/)
  assert.match(homeStyles, /\.reference-name\{[\s\S]*?font-size:14px/)
})

test('site-wide editorial polish keeps page folios, removes misleading card affordances and remains light-only', () => {
  assert.match(pages, /className="page-folio"/)
  assert.doesNotMatch(pages, /className="card-arrow"/)
  assert.doesNotMatch(shell, /theme-toggle|aria-pressed|pijush-theme/)
  assert.doesNotMatch(styles, /:root\[data-theme=['"]dark['"]\]/)
  assert.match(styles, /--paper:#fff/)
  assert.match(styles, /--paper-deep:#F7F7F7/)
  assert.match(styles, /--surface:#fff/)
  assert.doesNotMatch(styles, /radial-gradient\(#172943/)
  assert.match(app, /internet-becoming-less-human\.html/)
  assert.match(styles, /--accent:#315BD6/)
  assert.match(styles, /\.page-intro/)
  assert.match(styles, /\.portrait-frame img\{aspect-ratio:1096\/1536/)
  assert.match(styles, /@media\(max-width:650px\)/)
  assert.match(styles, /@media\(max-width:380px\)/)
})


test('mobile navigation uses an accessible hamburger dropdown and supports Escape and route-close behaviour', () => {
  assert.match(shell, /className="menu-toggle"/)
  assert.match(shell, /aria-expanded=\{menuOpen\}/)
  assert.match(shell, /aria-controls="site-navigation"/)
  assert.match(shell, /aria-label=\{menuOpen \? 'Close navigation menu' : 'Open navigation menu'\}/)
  assert.match(shell, /event\.key === 'Escape'/)
  assert.match(shell, /setMenuOpen\(false\) \}, \[pathname\]\)/)
  assert.match(shell, /mobile-menu-open/)
  assert.match(styles, /\.main-nav\.mobile-menu-open\{display:grid\}/)
  assert.match(styles, /\.menu-toggle-lines/)
  assert.match(styles, /@media\(max-width:650px\)/)
})


test('homepage uses an editorial portrait composition and a readable numbered interest index', () => {
  assert.match(pages, /className="interest-index"/)
  assert.match(pages, /className="interest-entry"/)
  assert.match(pages, /PERSONAL NOTEBOOK/)
  assert.doesNotMatch(pages, /className="orbit orbit-one"/)
  assert.doesNotMatch(pages, /className="visual-stamp"/)
  assert.match(styles, /\.interest-entry/)
  assert.match(styles, /\.hero-visual:before/)
  assert.match(styles, /filter:none/)
  assert.match(styles, /prefers-reduced-motion:reduce/)
})


test('all nine essays are linked from the homepage and discoverable to readers and crawlers', () => {
  const homepage = read('../src/App.tsx')
  const sitemap = read('../public/sitemap.xml')
  const guide = read('../public/llms.txt')
  assert.match(homepage, /The Internet Is Becoming Less Human/)
  assert.match(homepage, /Accessibility Is Not a Finishing Touch/)
  assert.match(homepage, /The Riemann Hypothesis, Prime Numbers, and the AI Proof Debate/)
  assert.match(sitemap, /writing\/internet-becoming-less-human\.html/)
  assert.match(guide, /The Internet Is Becoming Less Human/)
  assert.match(guide, /Accessibility Is Not a Finishing Touch/)
  assert.match(guide, /The Riemann Hypothesis, Prime Numbers, and the AI Proof Debate/)
  for (const slug of ['ai-before-2030', 'thinking-for-ourselves', 'future-of-human-judgement', 'understanding-technology', 'quiet-responsibility-of-software', 'internet-becoming-less-human', 'accessibility-is-not-a-finishing-touch', 'what-a-good-interface-leaves-out', 'riemann-hypothesis-ai-and-prime-numbers']) {
    assert.ok(sitemap.includes('/writing/' + slug + '.html'), 'Missing essay from sitemap: ' + slug)
    assert.ok(guide.includes('/writing/' + slug + '.html'), 'Missing essay from public guide: ' + slug)
  }
})

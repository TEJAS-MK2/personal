import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')

test('the reading library, not-found page, and legal pages use the homepage editorial design', () => {
  const pages = read('../src/pages/Pages.tsx')
  const styles = read('../src/pages/editorial-pages.css')
  const app = read('../src/App.tsx')
  const routePages = read('../src/pages/RoutePages.tsx')
  const shell = read('../src/components/SiteShell.tsx')

  assert.match(pages, /className="inner-page editorial-page writing-page"/)
  assert.match(pages, /className="inner-page editorial-page not-found-page"/)
  assert.match(pages, /export function TermsPage\(\)/)
  assert.match(pages, /export function PrivacyPage\(\)/)
  assert.match(styles, /var\(--reference-serif/)
  assert.match(styles, /var\(--reference-accent/)
  assert.match(styles, /--reference-rule/)
  assert.match(styles, /@media\(max-width:650px\)/)
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)/)
  assert.match(routePages, /import '\.\.\/mobbin-style\.css'/)
  assert.match(routePages, /import '\.\/editorial-pages\.css'/)
  assert.match(shell, /href="\/terms">TERMS/)
  assert.match(shell, /href="\/privacy">PRIVACY/)
  assert.match(app, /href="\/terms">Terms &amp; Conditions/)
  assert.match(app, /href="\/privacy">Privacy Policy/)
})

test('terms and privacy pages describe the implemented personal-site features accurately', () => {
  const pages = read('../src/pages/Pages.tsx')
  assert.match(pages, /LAST UPDATED · 21 DECEMBER 2026/)
  assert.match(pages, /pijush:reading-bookmarks:v1/)
  assert.match(pages, /pijush:reading-progress:v1/)
  assert.match(pages, /browser profile/)
  assert.match(pages, /does not send those bookmark or progress values/)
  assert.match(pages, /hosting and content-delivery services/)
  assert.match(pages, /does not include advertising pixels or a configured visitor-analytics script/)
  assert.match(pages, /mailto:omarchyhyprland@gmail\.com/)
})

test('legal routes are indexable, while a generated 404 has no misleading canonical URL', () => {
  const app = read('../src/App.tsx')
  const prepare = read('./prepare-pages.mjs')
  const smoke = read('./smoke-test.mjs')
  assert.match(app, /'\/terms', '\/privacy'/)
  assert.match(app, /'\/terms': \{ title: 'Terms & Conditions/)
  assert.match(app, /'\/privacy': \{ title: 'Privacy Policy/)
  assert.match(prepare, /terms: \['Terms & Conditions/)
  assert.match(prepare, /privacy: \['Privacy Policy/)
  assert.match(prepare, /if \(indexable\)/)
  assert.match(prepare, /<link rel="canonical"/)
  assert.match(prepare, /noindex,nofollow/)
  assert.match(smoke, /The 404 fallback must not canonicalise/)
  assert.match(smoke, /The 404 fallback must not publish a misleading Open Graph URL/)
})

test('the sitemap contains the two legal pages and keeps their revision dates current', () => {
  const generator = read('./generate-sitemap.mjs')
  const sitemap = read('../public/sitemap.xml')
  assert.match(generator, /\['\/terms', '2026-12-21'\]/)
  assert.match(generator, /\['\/privacy', '2026-12-21'\]/)
  assert.match(sitemap, /<loc>https:\/\/pijush\.runs-on\.dev\/terms<\/loc><lastmod>2026-12-21<\/lastmod>/)
  assert.match(sitemap, /<loc>https:\/\/pijush\.runs-on\.dev\/privacy<\/loc><lastmod>2026-12-21<\/lastmod>/)
})

test('the contact page and homepage expose consistent public contact routes', () => {
  const pages = read('../src/pages/Pages.tsx')
  const app = read('../src/App.tsx')
  assert.match(pages, /href="mailto:omarchyhyprland@gmail\.com"/)
  assert.match(pages, /href="https:\/\/github\.com\/TEJAS-MK2"/)
  assert.match(app, /href="mailto:omarchyhyprland@gmail\.com"/)
})


test('terms and privacy use the homepage narrow sans-serif editorial layout rather than legacy interior cards', () => {
  const styles = read('../src/pages/editorial-pages.css')
  assert.match(styles, /\.editorial-page\.legal-page\{[\s\S]*?width:min\(calc\(100% - 48px\),640px\)/)
  assert.match(styles, /\.editorial-page\.legal-page \.page-intro h1\{[\s\S]*?var\(--reference-sans/)
  assert.match(styles, /\.editorial-page\.legal-page \.page-folio\{display:none\}/)
  assert.match(styles, /\.editorial-page\.legal-page \.legal-section\{\s*display:block/)
  assert.match(styles, /\.editorial-page\.legal-page \.legal-section-content h2\{[\s\S]*?var\(--reference-sans/)
  assert.match(styles, /@media\(max-width:600px\)[\s\S]*?\.editorial-page\.legal-page/)
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)[\s\S]*?\.editorial-page\.legal-page/)
})


test('legal pages use the exact homepage white, text, muted, rule and link colours', () => {
  const styles = read('../src/pages/editorial-pages.css')
  assert.match(styles, /\.editorial-page\.legal-page\{\s*background:#fff;\s*color:#283445;/)
  assert.match(styles, /\.editorial-page\.legal-page \.page-intro \.page-lede,\s*\.editorial-page\.legal-page \.legal-section-copy\{color:#465365}/)
  assert.match(styles, /\.editorial-page\.legal-page \.legal-content,\s*\.editorial-page\.legal-page \.legal-section\{border-color:#e5e1d9}/)
  assert.match(styles, /\.editorial-page\.legal-page \.legal-section-copy a\{\s*color:#4263a8;/)
})

test('interior routes and standalone essays inherit the homepage editorial design tokens', () => {
  const shellStyles = read('../src/mobbin-style.css')
  const editorialStyles = read('../src/pages/editorial-pages.css')
  const articleStyles = read('../public/styles.css')
  for (const [styles, selectors] of [
    [shellStyles, ['.reference-site-frame .inner-page .page-intro h1', '.reference-site-frame .inner-page .page-lede', '.reference-site-frame .inner-page .contact-destination']],
    [editorialStyles, ['.reference-site-frame .editorial-page .page-intro h1', '.reference-site-frame .editorial-page .writing-entry-title']],
    [articleStyles, ['.article-header h1', '.article-body', '.related-reading-link strong']],
  ]) {
    for (const selector of selectors) assert.ok(styles.includes(selector), 'Missing shared editorial rule: ' + selector)
  }
  assert.match(shellStyles, /color:#283445/)
  assert.match(shellStyles, /color:#465365/)
  assert.match(shellStyles, /border-color:#e5e1d9/)
  assert.match(editorialStyles, /font:500 clamp\(28px,5vw,35px\)\/1\.24 Inter/)
  assert.match(articleStyles, /width:min\(100% - 48px,640px\)/)
})

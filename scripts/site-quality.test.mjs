import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')

test('the shared site canvas stays pure white across every route', () => {
  const styles = read('../src/reference-home.css')
  assert.match(styles, /--paper:\s*#fff\s*;/)
  assert.match(styles, /--paper-deep:\s*#fff\s*;/)
  assert.match(styles, /--surface:\s*#fff\s*;/)
  assert.match(styles, /html,body\s*\{background:#fff\}/)
  assert.match(styles, /body:before\s*\{display:none\}/)
})

test('desktop navigation stays available to keyboard and assistive-technology users', () => {
  const shell = read('../src/components/SiteShell.tsx')
  const styles = read('../src/mobbin-style.css')
  assert.match(shell, /aria-expanded=\{menuOpen\}/)
  assert.match(shell, /aria-controls="site-navigation"/)
  assert.match(shell, /aria-current=\{pathname === item\.path \? 'page' : undefined\}/)
  assert.doesNotMatch(shell, /aria-hidden=\{!menuOpen\}/)
  assert.doesNotMatch(shell, /tabIndex=\{menuOpen \? 0 : -1\}/)
  assert.match(styles, /\.main-nav\{display:flex/)
  assert.match(styles, /\.main-nav\{[\s\S]*?display:none/)
  assert.match(styles, /\.main-nav\.mobile-menu-open\{display:grid\}/)
  assert.match(shell, /event\.key === 'Escape'/)
  assert.match(shell, /menuButtonRef\.current\?\.focus\(\)/)
})

test('the secret playground manages keyboard focus, restoration, and background scrolling', () => {
  const app = read('../src/App.tsx')
  assert.match(app, /function getDialogFocusableElements/)
  assert.match(app, /aria-modal="true"/)
  assert.match(app, /dialogFocusableSelector/)
  assert.match(app, /event\.key !== 'Tab'/)
  assert.match(app, /event\.shiftKey/)
  assert.match(app, /previousActiveElement\?\.focus\(\)/)
  assert.match(app, /document\.body\.style\.overflow = 'hidden'/)
  assert.match(app, /tabIndex=\{-1\}/)
})

test('the homepage portrait retains descriptive alternative text and intrinsic dimensions', () => {
  const app = read('../src/pages/Pages.tsx')
  assert.match(app, /alt="Portrait of Pijush Chakraborty"/)
  assert.match(app, /width="1096" height="1536"/)
  assert.match(app, /fetchPriority="high" decoding="async"/)
})


const publishedEssays = [
  'ai-before-2030',
  'thinking-for-ourselves',
  'future-of-human-judgement',
  'understanding-technology',
  'quiet-responsibility-of-software',
  'internet-becoming-less-human',
  'accessibility-is-not-a-finishing-touch',
  'what-a-good-interface-leaves-out',
  'riemann-hypothesis-ai-and-prime-numbers',
]

test('all nine published essays follow the same editorial and structured-data standard', () => {
  for (const slug of publishedEssays) {
    const article = read(`../public/writing/${slug}.html`)
    const publishedMeta = article.match(/<meta property="article:published_time" content="([^"]+)">/)
    const publishedTime = article.match(/<time datetime="([^"]+)">/)
    assert.ok(publishedMeta, `${slug}: missing published-time metadata`)
    assert.ok(publishedTime, `${slug}: missing semantic publication time`)
    assert.equal(publishedTime[1], publishedMeta[1], slug)
    assert.match(article, /<meta property="article:section"/, slug)
    assert.match(article, /class="article-topic"/, slug)
    assert.match(article, /class="source-note" aria-labelledby="sources-title"/, slug)
    assert.match(article, /id="sources-title">Sources and further reading/, slug)
    assert.match(article, /class="related-reading"/, slug)

    const schemaStart = article.indexOf('<script type="application/ld+json">')
    const schemaContentStart = article.indexOf('>', schemaStart) + 1
    const schemaContentEnd = article.indexOf('</script>', schemaContentStart)
    assert.ok(schemaStart >= 0 && schemaContentEnd > schemaContentStart, `${slug}: missing structured data`)
    const schema = JSON.parse(article.slice(schemaContentStart, schemaContentEnd))
    assert.equal(schema['@type'], 'BlogPosting', slug)
    assert.equal(schema.author.name, 'Pijush Chakraborty', slug)
    assert.equal(schema.datePublished, publishedMeta[1], slug)
    const modifiedMeta = article.match(/<meta property="article:modified_time" content="([^"]+)">/)
    if (modifiedMeta) assert.equal(schema.dateModified, modifiedMeta[1], slug)
    else assert.equal(schema.dateModified, undefined, slug)
    assert.equal(schema.mainEntityOfPage['@id'], `https://pijush.runs-on.dev/writing/${slug}.html`, slug)

    const relatedMatch = article.match(/class="related-reading-link" href="\/writing\/([^"]+)"/)
    assert.ok(relatedMatch, `${slug}: missing related essay link`)
    assert.notEqual(relatedMatch[1], `${slug}.html`, slug)
    assert.ok(read(`../public/writing/${relatedMatch[1]}`).includes('<title>'), `${slug}: related essay target is missing`)
  }
})

test('the writing archive and generated sitemap stay in sync with all published essays', () => {
  const pages = read('../src/pages/Pages.tsx')
  assert.equal((pages.match(/dateTime: '2026-12-09'/g) || []).length, 6)
  assert.equal((pages.match(/dateTime: '2026-12-10'/g) || []).length, 3)
  assert.match(pages, /<time dateTime=\{entry\.dateTime\}>\{entry\.date\}<\/time>/)

  const sitemap = read('../public/sitemap.xml')
  const entries = [...sitemap.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>/g)]
  const sitemapDates = new Map(entries.map(([, url, lastmod]) => [url, lastmod]))
  assert.equal(entries.length, 18, 'Sitemap should contain nine site pages and nine essays')
  assert.equal(sitemapDates.get('https://pijush.runs-on.dev/writing'), '2026-12-21', 'The archive timestamp should reflect the reading-library update')

  const siteRoutes = ['/', '/about', '/experiments', '/writing', '/uses', '/now', '/contact', '/terms', '/privacy']
  for (const route of siteRoutes) {
    const expected = ['/writing', '/terms', '/privacy'].includes(route) ? '2026-12-21' : '2026-12-10'
    assert.equal(sitemapDates.get('https://pijush.runs-on.dev' + route), expected, route)
  }

  const publicEssayFiles = readdirSync(new URL('../public/writing/', import.meta.url))
    .filter(name => name.endsWith('.html'))
    .sort()
  assert.deepEqual(publicEssayFiles, publishedEssays.map(slug => slug + '.html').sort(), 'The site-quality suite must cover every public essay')
  for (const slug of publishedEssays) {
    const article = read(`../public/writing/${slug}.html`)
    const schemaMatch = article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    assert.ok(schemaMatch, `${slug}: missing schema`)
    const schema = JSON.parse(schemaMatch[1])
    assert.equal(sitemapDates.get(`https://pijush.runs-on.dev/writing/${slug}.html`), schema.dateModified || schema.datePublished, slug)
  }
})



function luminance(hex) {
  const channels = hex.slice(1).match(/.{2}/g).map(value => parseInt(value, 16) / 255)
  const linear = channels.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
}

function contrastAgainstWhite(hex) {
  return 1.05 / (luminance(hex) + 0.05)
}

test('small muted and warm accent text colours meet WCAG AA contrast on white', () => {
  const checks = [
    ['../src/mobbin-style.css', ['--faint', '--coral']],
    ['../src/reference-home.css', ['--reference-muted']],
    ['../public/styles.css', ['--muted']],
  ]
  for (const [path, tokens] of checks) {
    const css = read(path)
    for (const token of tokens) {
      const values = [...css.matchAll(new RegExp(token + ':\\s*(#[0-9a-fA-F]{6})', 'g'))].map(match => match[1])
      assert.ok(values.length > 0, path + ' must define ' + token)
      for (const value of values) {
        assert.ok(contrastAgainstWhite(value) >= 4.5, path + ' ' + token + ' ' + value + ' must meet 4.5:1 contrast')
      }
    }
  }
})

test('homepage portrait connection is warmed without changing the image or its priority', () => {
  const html = read('../index.html')
  const app = read('../src/pages/Pages.tsx')
  assert.ok(html.includes('<link rel="preconnect" href="https://d2ol7oe51mr4n9.cloudfront.net" crossorigin />'))
  assert.match(app, /fetchPriority="high" decoding="async"/)
  assert.match(app, /width="1096" height="1536"/)
})

test('small-screen layouts retain a fluid container and visible keyboard focus', () => {
  const css = read('../src/mobbin-style.css')
  const home = read('../src/reference-home.css')
  const articles = read('../public/styles.css')
  assert.ok(css.includes(".site-frame{width:calc(100% - 34px)}"))
  assert.ok(css.includes(":focus-visible{outline:2px solid var(--accent);"))
  assert.ok(home.includes(".reference-home a:focus-visible"))
  assert.ok(articles.includes("a:focus-visible"))
})


test('homepage publishes a verified Person identity and social preview image', () => {
  const html = read('../index.html')
  assert.match(html, /<meta property="og:image" content="https:\/\/d2ol7oe51mr4n9\.cloudfront\.net\//)
  assert.match(html, /<meta name="twitter:image" content="https:\/\/d2ol7oe51mr4n9\.cloudfront\.net\//)
  const schemaMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(schemaMatch, 'homepage must include Person structured data')
  const schema = JSON.parse(schemaMatch[1])
  assert.equal(schema['@type'], 'Person')
  assert.equal(schema.name, 'Pijush Chakraborty')
  assert.equal(schema.url, 'https://pijush.runs-on.dev/')
  assert.ok(schema.sameAs.includes('https://github.com/TEJAS-MK2'))
  assert.ok(schema.sameAs.includes('https://www.instagram.com/koi.nam.nai.mila'))
})

test('static route generation keeps social preview metadata for non-JavaScript crawlers', () => {
  const script = read('./prepare-pages.mjs')
  for (const token of ["og:image", "og:image:alt", "twitter:image", "twitter:image:alt"]) {
    assert.ok(script.includes(token), 'static route generator must include ' + token)
  }
})

test('every published essay includes a social image and matching BlogPosting image data', () => {
  for (const slug of publishedEssays) {
    const article = read(`../public/writing/${slug}.html`)
    assert.match(article, /<meta property="og:image" content="https:\/\/d2ol7oe51mr4n9\.cloudfront\.net\//, slug)
    assert.match(article, /<meta name="twitter:image" content="https:\/\/d2ol7oe51mr4n9\.cloudfront\.net\//, slug)
    const schemaStart = article.indexOf('<script type="application/ld+json">')
    const schemaContentStart = article.indexOf('>', schemaStart) + 1
    const schemaContentEnd = article.indexOf('</script>', schemaContentStart)
    assert.ok(schemaStart >= 0 && schemaContentEnd > schemaContentStart, `${slug}: missing structured data`)
    const schema = JSON.parse(article.slice(schemaContentStart, schemaContentEnd))
    assert.equal(schema['@type'], 'BlogPosting', slug)
    assert.ok(schema.image.startsWith('https://d2ol7oe51mr4n9.cloudfront.net/'), slug)
  }
})

test('homepage omits the top navigation bar while keeping its editorial spacing', () => {
  const app = read('../src/App.tsx')
  const homeCss = read('../src/reference-home.css')
  assert.doesNotMatch(app, /reference-site-nav/)
  assert.doesNotMatch(homeCss, /\.reference-site-nav/)
})

test('interior routes, standalone essays, SVGs, and favicons stay aligned to the homepage palette', () => {
  const shellCss = read('../src/mobbin-style.css')
  const essayCss = read('../public/styles.css')
  const editorialCss = read('../src/pages/editorial-pages.css')
  const faviconSvg = read('../public/favicon.svg')

  assert.ok(shellCss.includes('::selection{background:#dce4f2;color:#23334e}'))
  assert.ok(shellCss.includes('.reference-site-frame .inner-page .page-intro{\n  display:block;\n}'))
  assert.ok(shellCss.includes('.reference-site-frame .nav-link-label{'))
  assert.ok(essayCss.includes('::selection{background:#dce4f2;color:#23334e}'))
  assert.ok(essayCss.includes('h1 span,.article-header h1 span{color:#d8a18a}'))
  assert.ok(essayCss.includes('.reading-progress{color:#4263a8}'))
  assert.doesNotMatch(editorialCss, /#dedfe3|#f7f9fc|#586477|#d7dce5|#e9ebef|#9a765f|#f4f5f7/)
  assert.match(faviconSvg, /#283445/)
  assert.match(faviconSvg, /#d8a18a/)
  assert.doesNotMatch(faviconSvg, /#090a0d|#b6f36b|#8b7cff/)
  assert.ok(existsSync(new URL('../public/favicon.ico', import.meta.url)))
  for (const slug of publishedEssays) {
    const html = read(`../public/writing/${slug}.html`)
    assert.ok(html.includes('href="/favicon.svg"'), `${slug}: should reuse shared /favicon.svg`)
  }
})

test('secret playground help executes directly, odd-one-out uses a consistent base shape, and landmarks/headings are valid', () => {
  const app = read('../src/App.tsx')
  const pages = read('../src/pages/Pages.tsx')
  const progress = read('../public/reading-progress.js')
  assert.match(app, /executeCommand\('help'\)/)
  assert.match(app, /index === oddIndex \? oddSymbol : baseSymbol/)
  assert.doesNotMatch(app, /<header className="reference-introduction">/)
  assert.doesNotMatch(pages, /<header className="page-intro">/)
  assert.match(pages, /<h2>\{item\.group\}<\/h2>/)
  assert.match(progress, /aria-valuenow/)
})



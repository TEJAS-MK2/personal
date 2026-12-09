import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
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

test('the mobile navigation exposes its expanded state and supports keyboard dismissal', () => {
  const shell = read('../src/components/SiteShell.tsx')
  assert.match(shell, /aria-expanded=\{menuOpen\}/)
  assert.match(shell, /aria-controls="site-navigation"/)
  assert.match(shell, /aria-hidden=\{!menuOpen\}/)
  assert.match(shell, /tabIndex=\{menuOpen \? 0 : -1\}/)
  assert.match(shell, /event\.key === 'Escape'/)
  assert.match(shell, /menuButtonRef\.current\?\.focus\(\)/)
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
]

test('all published essays follow the same editorial and structured-data standard', () => {
  for (const slug of publishedEssays) {
    const article = read(`../public/writing/${slug}.html`)
    assert.match(article, /<meta property="article:published_time" content="2026-12-09">/, slug)
    assert.match(article, /<meta property="article:modified_time" content="2026-12-10">/, slug)
    assert.match(article, /<meta property="article:section"/, slug)
    assert.match(article, /<meta property="article:tag"/, slug)
    assert.match(article, /class="article-topic"/, slug)
    assert.match(article, /<time datetime="2026-12-09">/, slug)
    assert.match(article, /class="source-note" aria-labelledby="sources-title"/, slug)
    assert.match(article, /id="sources-title">Sources and further reading/, slug)
    assert.match(article, /class="related-reading"/, slug)

    const schemaMatch = article.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    assert.ok(schemaMatch, `${slug}: missing BlogPosting structured data`)
    const schema = JSON.parse(schemaMatch[1])
    assert.equal(schema['@type'], 'BlogPosting', slug)
    assert.equal(schema.author.name, 'Pijush Chakraborty', slug)
    assert.equal(schema.datePublished, '2026-12-09', slug)
    assert.equal(schema.dateModified, '2026-12-10', slug)
    assert.equal(schema.mainEntityOfPage['@id'], `https://pijush.runs-on.dev/writing/${slug}.html`, slug)

    const relatedMatch = article.match(/class="related-reading-link" href="\/writing\/([^"]+)"/)
    assert.ok(relatedMatch, `${slug}: missing related essay link`)
    assert.notEqual(relatedMatch[1], `${slug}.html`, slug)
    assert.ok(read(`../public/writing/${relatedMatch[1]}`).includes('<title>'), `${slug}: related essay target is missing`)
  }
})

test('the writing archive uses semantic publication dates and the sitemap records freshness', () => {
  const pages = read('../src/pages/Pages.tsx')
  assert.equal((pages.match(/dateTime: '2026-12-09'/g) || []).length, 6)
  assert.match(pages, /<time dateTime=\{entry\.dateTime\}>\{entry\.date\}<\/time>/)

  const sitemap = read('../public/sitemap.xml')
  assert.equal((sitemap.match(/<url>/g) || []).length, 13)
  assert.equal((sitemap.match(/<lastmod>2026-12-10<\/lastmod>/g) || []).length, 13)
})

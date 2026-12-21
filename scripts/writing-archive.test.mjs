import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const pages = read('../src/pages/Pages.tsx')
const archive = pages.slice(pages.indexOf('const writingEntries'), pages.indexOf('export function UsesPage()'))

const essays = [
  ['ai-before-2030', 'Will AI end the world before 2030?'],
  ['thinking-for-ourselves', 'Are we still thinking for ourselves?'],
  ['future-of-human-judgement', 'The future of intelligence is not a contest'],
  ['understanding-technology', 'Understanding technology, not just using it'],
  ['quiet-responsibility-of-software', 'The quiet responsibility of building software'],
  ['internet-becoming-less-human', 'The Internet Is Becoming Less Human'],
  ['accessibility-is-not-a-finishing-touch', 'Accessibility Is Not a Finishing Touch'],
  ['what-a-good-interface-leaves-out', 'The Things a Good Interface Doesn’t Ask You to Notice'],
  ['riemann-hypothesis-ai-and-prime-numbers', 'The Riemann Hypothesis, Prime Numbers, and the AI Proof Debate'],
]

test('writing archive lists all nine published essays and links to their standalone pages', () => {
  assert.ok(archive.includes('Ideas worth'))
  assert.ok(archive.includes('Published essays'))
  assert.ok(!archive.includes('AN ESSAY ON AI RISK, UNCERTAINTY AND THE NEXT FOUR YEARS'))
  for (const [slug, title] of essays) {
    assert.ok(archive.includes('/writing/' + slug + '.html'), 'Missing archive link: ' + slug)
    assert.ok(archive.includes(title), 'Missing archive title: ' + title)
  }
})

test('each published essay has a research trail, research date, and reading metadata', () => {
  for (const [slug] of essays) {
    const html = read('../public/writing/' + slug + '.html')
    assert.ok(html.includes('<title>'), slug + ' needs a document title')
    assert.ok(html.includes('class="article-meta"'), slug + ' needs reading metadata')
    assert.ok(html.includes('Sources and further reading'), slug + ' needs a source section')
    assert.ok(html.includes('class="research-date"'), slug + ' needs a research review date')
    assert.ok(html.split('href="https://').length - 1 >= 2, slug + ' needs verifiable external references')
    const footerStart = html.indexOf('<footer class="article-footer">')
    const footerEnd = html.indexOf('</footer>', footerStart)
    const footer = html.slice(footerStart, footerEnd)
    assert.ok(footer.includes('href="/writing"'), slug + ' should link back to the writing archive')
  }
})


test('writing archive provides accessible search, topic filtering, and an honest empty state', () => {
  assert.ok(archive.includes('id="writing-search"'), 'Search input needs a stable label target')
  assert.ok(archive.includes('type="search"'), 'Search should use the native search input')
  assert.ok(archive.includes('id="writing-topic"'), 'Topic filter needs a stable label target')
  assert.ok(archive.includes('FILTER BY TOPIC'), 'Topic filter should be visibly labelled')
  assert.ok(archive.includes('role="status" aria-live="polite"'), 'Result count should be announced politely')
  assert.ok(archive.includes('entry.topic'), 'Topic options should come from published essay metadata')
  assert.ok(archive.includes('No essays match those filters.'), 'Empty results should explain what happened')
  assert.ok(archive.includes('clearFilters'), 'The archive should provide a way to reset filters')
})

test('writing archive search styling remains responsive and keyboard visible', () => {
  const styles = read('../src/pages/writing-archive.css')
  assert.match(styles, /@media\(max-width:650px\)/)
  assert.match(styles, /:focus-visible/)
  assert.match(styles, /prefers-reduced-motion:reduce/)
})


test('the archive supports saved-only filtering and persistent bookmarks', () => {
  assert.ok(archive.includes("pijush:reading-bookmarks:v1"))
  assert.ok(archive.includes('localStorage.setItem(BOOKMARKS_KEY'))
  assert.ok(archive.includes('aria-pressed={savedOnly}'))
  assert.ok(archive.includes('aria-pressed={saved}'))
  assert.ok(archive.includes('savedOnly'))
  assert.ok(archive.includes('Nothing saved yet.'))
  assert.ok(archive.includes('Bookmarks and reading progress stay in this browser.'))
})

test('the archive offers a resume card, per-essay progress, and remaining-time estimates', () => {
  assert.ok(archive.includes("pijush:reading-progress:v1"))
  assert.ok(archive.includes("entry.minutes * (100 - continueEntry.progress.percent) / 100"))
  assert.ok(archive.includes("entry.href + '#continue-reading'"))
  assert.ok(archive.includes('role="progressbar"'))
  assert.ok(archive.includes('ABOUT ${remaining} MIN LEFT'))
  assert.ok(archive.includes("minutes: 8"), 'Every article needs a numeric reading-time estimate')
})

test('every essay links to a real related reading destination', () => {
  for (const [slug] of essays) {
    const html = read('../public/writing/' + slug + '.html')
    assert.ok(html.includes('class="related-reading-link"'), slug + ' needs a related essay recommendation')
    const match = html.match(/class="related-reading-link" href="([^"]+)"/)
    assert.ok(match, slug + ' needs a related reading URL')
    assert.ok(match[1].startsWith('/writing/'), slug + ' should link within the writing library')
    assert.ok(read('../public' + match[1]), slug + ' related essay target must exist')
  }
})

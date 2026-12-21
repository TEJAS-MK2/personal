import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const articles = ["ai-before-2030.html","thinking-for-ourselves.html","future-of-human-judgement.html","understanding-technology.html","quiet-responsibility-of-software.html","internet-becoming-less-human.html","accessibility-is-not-a-finishing-touch.html","what-a-good-interface-leaves-out.html","riemann-hypothesis-ai-and-prime-numbers.html"]

test('every essay exposes an accessible reading progress indicator and loads it without inline scripts', () => {
  for (const article of articles) {
    const html = read('../public/writing/' + article)
    assert.ok(html.includes('<progress class="reading-progress" max="100" value="0" aria-label="Article reading progress">'), article + ' needs accessible reading progress')
    assert.ok(html.includes('<script defer src="../reading-progress.js"></script>'), article + ' needs the external progress script')
    assert.ok(html.includes('<time datetime="2026-12-09">9 December 2026</time>') || html.includes('<time datetime="2026-12-10">10 December 2026</time>'), article + ' needs a semantic publication date')
    assert.ok(html.includes('<a href="/writing">Writing</a>'), article + ' needs a linked writing breadcrumb')
    assert.ok(html.includes('Research checked 10 December 2026') || html.includes('Sources checked 10 December 2026'), article + ' needs its research review date')
  }
})

test('reading progress script is scroll-aware and schedules updates efficiently', () => {
  const script = read('../public/reading-progress.js')
  assert.ok(script.includes('requestAnimationFrame'))
  assert.ok(script.includes("addEventListener('scroll', scheduleUpdate, { passive: true })"))
  assert.ok(script.includes("addEventListener('resize', scheduleUpdate)"))
  assert.ok(script.includes('progress.value = Math.round(currentPercentage * 10) / 10'))
})

test('the reading progress indicator is fixed and does not add layout height', () => {
  const css = read('../public/styles.css')
  const rule = css.slice(css.indexOf('.reading-progress{'), css.indexOf('}', css.indexOf('.reading-progress{')))
  assert.ok(rule.includes('position:fixed'))
  assert.ok(rule.includes('height:3px'))
  assert.ok(css.includes('prefers-reduced-motion: reduce'))
})


test('mobile writing archive keeps metadata readable and rows easy to tap', () => {
  const css = read('../src/mobbin-style.css')
  const mobile = css.slice(css.lastIndexOf('@media(max-width:650px)'))
  assert.match(mobile, /\.writing-entry-topic\{font-size:9px\}/)
  assert.match(mobile, /\.writing-entry-summary\{font-size:12px;line-height:1\.8\}/)
  assert.match(mobile, /\.writing-entry-meta\{[^}]*min-height:24px/)
  assert.match(mobile, /\.writing-entry\{grid-template-columns:34px minmax\(0,1fr\)/)
})

test('mobile essays improve body and source readability without changing the white canvas', () => {
  const css = read('../public/styles.css')
  const mobile = css.slice(css.lastIndexOf('@media (max-width: 600px)'))
  assert.match(mobile, /\.article-body\s*\{\s*font-size:\s*16px;\s*line-height:\s*1\.85;/)
  assert.match(mobile, /\.source-note li\s*\{\s*font-size:\s*13px;/)
  assert.match(mobile, /\.article-body \.research-date\s*\{\s*font-size:\s*12px;/)
  assert.match(mobile, /\.article-body \.essay-figure\s*\{\s*margin:\s*26px 0 29px;\s*padding:\s*15px 0 12px;/)
  assert.match(css, /--background:\s*#fff/)
  assert.match(css, /color-scheme:\s*light/)
})


test('article reading progress is saved locally and exposes a resume target', () => {
  const script = read('../public/reading-progress.js')
  assert.ok(script.includes("pijush:reading-progress:v1"))
  assert.ok(script.includes("link[rel=\"canonical\"]"))
  assert.ok(script.includes("addEventListener('pagehide', saveProgress)"))
  assert.ok(script.includes("window.location.hash !== '#continue-reading'"))
  assert.ok(script.includes('window.scrollTo(0, scrollableHeight * highestSaved / 100)'))
  assert.ok(script.includes('window.localStorage.setItem(STORAGE_KEY'))
  assert.ok(script.includes('updatedAt: Date.now()'))
})

test('reading progress runtime checkpoints scroll position and resumes from the saved percentage', () => {
  const script = read('../public/reading-progress.js')
  const progress = { value: 0 }
  const storage = new Map()
  const windowEvents = {}
  const documentEvents = {}
  const root = { scrollHeight: 1100 }
  const location = {
    href: 'https://pijush.runs-on.dev/writing/ai-before-2030.html',
    pathname: '/writing/ai-before-2030.html',
    search: '',
    hash: '',
  }
  const window = {
    location,
    innerHeight: 100,
    scrollY: 0,
    history: { replaceState(_state, _title, url) { location.hash = ''; location.href = 'https://pijush.runs-on.dev' + url } },
    localStorage: {
      getItem(key) { return storage.has(key) ? storage.get(key) : null },
      setItem(key, value) { storage.set(key, value) },
    },
    addEventListener(name, callback) { windowEvents[name] = callback },
    requestAnimationFrame(callback) { callback(); return 1 },
    setTimeout(callback) { callback(); return 1 },
    scrollTo(_x, y) { window.scrollY = y },
  }
  const document = {
    readyState: 'complete',
    visibilityState: 'visible',
    documentElement: root,
    querySelector(selector) {
      if (selector === 'progress.reading-progress') return progress
      if (selector === 'link[rel="canonical"]') return { href: location.href }
      return null
    },
    addEventListener(name, callback) { documentEvents[name] = callback },
  }
  runInNewContext(script, { window, document, URL, Math, Number, Date, JSON })

  window.scrollY = 320
  windowEvents.scroll()
  const firstCheckpoint = JSON.parse(storage.get('pijush:reading-progress:v1'))
  assert.equal(firstCheckpoint['ai-before-2030'].percent, 32)
  assert.ok(firstCheckpoint['ai-before-2030'].updatedAt > 0)
  assert.equal(progress.value, 32)

  storage.set('pijush:reading-progress:v1', JSON.stringify({
    'ai-before-2030': { percent: 55, updatedAt: 1234 },
  }))
  location.hash = '#continue-reading'
  location.href = 'https://pijush.runs-on.dev/writing/ai-before-2030.html#continue-reading'
  const resumedWindowEvents = {}
  const resumedWindow = {
    ...window,
    location,
    scrollY: 0,
    addEventListener(name, callback) { resumedWindowEvents[name] = callback },
    history: { replaceState(_state, _title, url) { location.hash = ''; location.href = 'https://pijush.runs-on.dev' + url } },
    scrollTo(_x, y) { resumedWindow.scrollY = y },
  }
  const resumedDocument = { ...document, querySelector: document.querySelector.bind(document) }
  runInNewContext(script, { window: resumedWindow, document: resumedDocument, URL, Math, Number, Date, JSON })
  assert.equal(resumedWindow.scrollY, 550)
  assert.equal(progress.value, 55)
  assert.equal(location.hash, '')
})

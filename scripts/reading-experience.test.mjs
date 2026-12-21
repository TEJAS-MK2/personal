import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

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
  assert.ok(script.includes('progress.value = Math.round(percentage * 10) / 10'))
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

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const articles = ["ai-before-2030.html","thinking-for-ourselves.html","future-of-human-judgement.html","understanding-technology.html","quiet-responsibility-of-software.html","internet-becoming-less-human.html"]

test('every essay exposes an accessible reading progress indicator and loads it without inline scripts', () => {
  for (const article of articles) {
    const html = read('../public/writing/' + article)
    assert.ok(html.includes('<progress class="reading-progress" max="100" value="0" aria-label="Article reading progress">'), article + ' needs accessible reading progress')
    assert.ok(html.includes('<script defer src="../reading-progress.js"></script>'), article + ' needs the external progress script')
    assert.ok(html.includes('<time datetime="2026-12-09">9 December 2026</time>'), article + ' needs a semantic publication date')
    assert.ok(html.includes('<a href="/writing">Writing</a>'), article + ' needs a linked writing breadcrumb')
    assert.ok(html.includes('Research checked 10 December 2026'), article + ' needs its research review date')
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

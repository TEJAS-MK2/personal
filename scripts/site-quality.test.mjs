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

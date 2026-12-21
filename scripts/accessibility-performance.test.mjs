import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const app = read('../src/App.tsx')
const shell = read('../src/components/SiteShell.tsx')
const homeStyles = read('../src/reference-home.css')
const siteStyles = read('../src/mobbin-style.css')
const router = read('../src/pages/RoutePages.tsx')
const packageJson = JSON.parse(read('../package.json'))
const ci = read('../.github/workflows/ci.yml')
const pagesWorkflow = read('../.github/workflows/pages.yml')

test('desktop navigation links remain exposed and keyboard-focusable', () => {
  assert.match(shell, /<nav id="site-navigation"[^>]*aria-label="Main navigation"/)
  assert.doesNotMatch(shell, /aria-hidden=\{!menuOpen\}/)
  assert.doesNotMatch(shell, /tabIndex=\{menuOpen \? 0 : -1\}/)
  assert.match(shell, /aria-current=\{pathname === item\.path \? 'page' : undefined\}/)
  assert.match(siteStyles, /\.main-nav\{display:flex/)
  assert.match(siteStyles, /\.main-nav\.mobile-menu-open\{display:grid\}/)
})

test('mobile menu control announces its state and returns focus on Escape', () => {
  assert.match(shell, /aria-expanded=\{menuOpen\}/)
  assert.match(shell, /aria-controls="site-navigation"/)
  assert.match(shell, /event\.key === 'Escape'/)
  assert.match(shell, /menuButtonRef\.current\?\.focus\(\)/)
  assert.match(siteStyles, /\.main-nav\{[\s\S]*?display:none/)
})

test('homepage secret trigger uses a native button and retains a visible focus indicator', () => {
  assert.match(app, /<button type="button" className="reference-name"/)
  assert.match(app, /aria-label="Open the secret playground after five activations"/)
  assert.match(homeStyles, /\.reference-name:focus-visible/)
  assert.match(homeStyles, /font-family:inherit/)
})

test('playground mode controls use standard pressed-button semantics instead of incomplete tabs', () => {
  assert.match(app, /role="group" aria-label="Playground mode"/)
  assert.match(app, /aria-pressed=\{mode === 'terminal'\}/)
  assert.match(app, /aria-pressed=\{mode === 'game'\}/)
  assert.doesNotMatch(app, /role="tablist"|role="tab"|aria-selected=/)
})

test('interior pages and their styles are loaded on demand rather than on the homepage', () => {
  assert.match(app, /lazy\(\(\) => import\('\.\/pages\/RoutePages'\)\)/)
  assert.match(app, /<Suspense fallback=/)
  assert.match(router, /import '\.\.\/mobbin-style\.css'/)
  assert.match(router, /import '\.\/editorial-pages\.css'/)
  assert.match(packageJson.scripts['audit:performance'], /performance-budget\.mjs/)
})

test('both verification and deployment workflows enforce production asset budgets', () => {
  assert.match(ci, /run: npm run audit:performance/)
  assert.match(pagesWorkflow, /run: npm run audit:performance/)
})

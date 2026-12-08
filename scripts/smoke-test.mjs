import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'

const htmlPath = 'dist/index.html'
const fallbackPath = 'dist/404.html'
const assetsPath = 'dist/assets'

assert.ok(existsSync(htmlPath), 'Vite must create dist/index.html')
assert.ok(existsSync(fallbackPath), 'GitHub Pages needs a 404.html SPA fallback')
assert.ok(existsSync(assetsPath), 'Vite must emit an assets directory')
assert.ok(existsSync('dist/llms.txt'), 'The public agent guide must be copied into production output')
assert.ok(existsSync('dist/profile.json'), 'The structured public profile must be copied into production output')
assert.ok(!existsSync('dist/projects'), 'No project catalogue or project directory may be generated')

const html = readFileSync(htmlPath, 'utf8')
const fallback = readFileSync(fallbackPath, 'utf8')
const assets = readdirSync(assetsPath)
const cssAssets = assets.filter(name => name.endsWith('.css'))
const jsAssets = assets.filter(name => name.endsWith('.js'))

assert.match(html, /<title>Pijush Chakraborty — Student developer<\/title>/)
assert.match(html, /\/assets\//)
assert.doesNotMatch(html, /\/Vault\/assets\//)
assert.match(html, /Content-Security-Policy/)
assert.match(html, /twitter:card/)\nassert.match(html, /theme-color.*#f7f7f4/)
assert.doesNotMatch(html, /supabase\.co/)
assert.equal(fallback, html, 'The 404 fallback must load the same router and assets')

for (const route of ['about', 'experiments', 'writing', 'uses', 'now', 'contact']) {
  const routeHtml = `dist/${route}/index.html`
  assert.ok(existsSync(routeHtml), `GitHub Pages must have a direct document for /${route}/`)
  assert.equal(readFileSync(routeHtml, 'utf8'), html)
}

assert.ok(cssAssets.length > 0, 'The application must emit CSS')
assert.ok(jsAssets.length > 0, 'The application must emit JavaScript')
const cssPath = assetsPath + '/' + cssAssets[0]
const css = readFileSync(cssPath, 'utf8')
assert.ok(statSync(cssPath).size > 5000, 'The CSS bundle must contain the site styles')
for (const selector of ['reference-hero', 'reference-focus-list', 'reference-command-dialog', 'reference-agent-view', 'reference-skip', 'reference-nav']) {
  assert.ok(css.includes(selector), `Missing site styling: ${selector}`)
}

const js = jsAssets.map(name => readFileSync(assetsPath + '/' + name, 'utf8')).join('\n')
for (const route of ['/about', '/experiments', '/writing', '/uses', '/now', '/contact', 'Pijush', 'Agent mode']) {
  assert.ok(js.includes(route), `The application route or content ${route} must be included in the production bundle`)
}
assert.doesNotMatch(js, /GitHubTimeline|reference-timeline/, 'The removed project timeline must not ship')\nassert.ok(js.includes('Curiosity,'), 'The homepage approach section must be present')\nassert.ok(js.includes('What I’m exploring'), 'The homepage exploration link must be present')\nassert.ok(existsSync('dist/profile-photo.jpg'), 'The supplied profile photo must be included in production output')
assert.doesNotMatch(js, /supabase-js|supabase\.co/, 'The portfolio must not ship a Supabase integration')

const guide = readFileSync('dist/llms.txt', 'utf8')
const profile = JSON.parse(readFileSync('dist/profile.json', 'utf8'))
assert.match(guide, /Public GitHub account/)
assert.equal(profile.github_username, 'TEJAS-MK2')
assert.equal(profile.privacy.private_activity_exposed, false)
assert.equal(profile.privacy.interactive_agent, false)
console.log('PIJUSH smoke test passed: metadata, CSP, routes, navigation styles, public profile, no project catalogue and no Supabase frontend.')

import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'

const htmlPath = 'dist/index.html'
const fallbackPath = 'dist/404.html'
const assetsPath = 'dist/assets'

assert.ok(existsSync(htmlPath), 'Vite must create dist/index.html')
assert.ok(existsSync(fallbackPath), 'GitHub Pages needs a 404.html SPA fallback')
assert.ok(existsSync(assetsPath), 'Vite must emit an assets directory')
assert.ok(existsSync('dist/llms.txt'), 'The public site guide must be copied to production')
assert.ok(existsSync('dist/profile.json'), 'The structured public profile must be copied to production')
assert.ok(existsSync('dist/profile-photo.webp'), 'The sharper WebP portrait must be included in production')
assert.ok(existsSync('dist/profile-photo@2x.webp'), 'The high-density portrait must be included in production')
assert.ok(!existsSync('dist/projects'), 'No project catalogue may be generated')

assert.ok(statSync('dist/profile-photo@2x.webp').size < 150000, 'The retina portrait should remain reasonably small')

const html = readFileSync(htmlPath, 'utf8')
const fallback = readFileSync(fallbackPath, 'utf8')
const assets = readdirSync(assetsPath)
const cssAssets = assets.filter(name => name.endsWith('.css'))
const jsAssets = assets.filter(name => name.endsWith('.js'))

assert.match(html, /<title>Pijush Chakraborty — Student developer<\/title>/)
assert.match(html, /Content-Security-Policy/)
assert.match(html, /twitter:card/)
assert.match(html, /theme-color.*#F5F1E8/)
assert.match(fallback, /<title>Page not found — Pijush Chakraborty<\/title>/)
assert.match(fallback, /name="robots" content="noindex,nofollow"/)

const routeTitles = {
  about: 'About — Pijush Chakraborty',
  experiments: 'Interests — Pijush Chakraborty',
  writing: 'Field notes — Pijush Chakraborty',
  uses: 'Uses — Pijush Chakraborty',
  now: 'Now — Pijush Chakraborty',
  contact: 'Contact — Pijush Chakraborty',
}
for (const [route, title] of Object.entries(routeTitles)) {
  const routeHtml = 'dist/' + route + '/index.html'
  assert.ok(existsSync(routeHtml), 'GitHub Pages must serve /' + route + '/ directly')
  const document = readFileSync(routeHtml, 'utf8')
  assert.ok(document.includes('<title>' + title + '</title>'), '/' + route + '/ must have route-specific title metadata')
  assert.ok(document.includes('https://pijush.runs-on.dev/' + route), '/' + route + '/ must have a canonical URL')
}

assert.ok(cssAssets.length === 1, 'The site should ship one consolidated stylesheet')
assert.ok(jsAssets.length > 0, 'The app must emit JavaScript')
const css = readFileSync(assetsPath + '/' + cssAssets[0], 'utf8')
assert.ok(statSync(assetsPath + '/' + cssAssets[0]).size > 7000, 'The stylesheet must contain the complete design system')
for (const selector of ['site-header', 'hero-visual', 'interest-grid', 'now-section', 'toolkit-list', 'inner-page', 'contact-destination']) {
  assert.ok(css.includes(selector), 'Missing design styling: ' + selector)
}

const js = jsAssets.map(name => readFileSync(assetsPath + '/' + name, 'utf8')).join('\n')
for (const phrase of ['Pijush', 'what’s', 'Web interfaces', 'Making interfaces feel considered', 'github.com/TEJAS-MK2', 'profile-photo@2x.webp']) {
  assert.ok(js.includes(phrase), 'Missing site content: ' + phrase)
}
for (const route of ['/about', '/experiments', '/writing', '/uses', '/now', '/contact']) {
  assert.ok(js.includes(route), 'Missing route: ' + route)
}
assert.doesNotMatch(js, /Agent mode|reference-agent-view|GitHubTimeline|reference-timeline/, 'The removed agent control and project catalogue must not ship')
assert.doesNotMatch(js, /supabase-js|supabase\.co/, 'The portfolio must not ship a Supabase integration')

const guide = readFileSync('dist/llms.txt', 'utf8')
const profile = JSON.parse(readFileSync('dist/profile.json', 'utf8'))
assert.match(guide, /Public GitHub account/)
assert.equal(profile.github_username, 'TEJAS-MK2')
assert.equal(profile.privacy.private_activity_exposed, false)
assert.equal(profile.privacy.interactive_agent, false)
console.log('PIJUSH production smoke test passed: editorial visual system, route metadata, all routes, portrait integrity, portfolio content and privacy boundaries.')

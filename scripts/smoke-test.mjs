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
assert.ok(!existsSync('dist/projects'), 'No project catalogue may be generated')

const html = readFileSync(htmlPath, 'utf8')
const fallback = readFileSync(fallbackPath, 'utf8')
const assets = readdirSync(assetsPath)
const cssAssets = assets.filter(name => name.endsWith('.css'))
const jsAssets = assets.filter(name => name.endsWith('.js'))

assert.match(html, /<title>Pijush Chakraborty<\/title>/)
assert.match(html, /Content-Security-Policy/)
assert.match(html, /twitter:card/)
assert.match(html, /property="og:image"/)
assert.match(html, /name="twitter:image"/)
const personStart = html.indexOf('<script type="application/ld+json">')
const personContentStart = html.indexOf('>', personStart) + 1
const personContentEnd = html.indexOf('</script>', personContentStart)
assert.ok(personStart >= 0 && personContentEnd > personContentStart, 'Homepage must publish Person structured data')
const person = JSON.parse(html.slice(personContentStart, personContentEnd))
assert.equal(person['@type'], 'Person')
assert.equal(person.name, 'Pijush Chakraborty')
assert.ok(person.sameAs.includes('https://www.instagram.com/koi.nam.nai.mila'))
assert.match(html, /theme-color.*#ffffff/)
assert.match(fallback, /<title>Page not found — Pijush Chakraborty<\/title>/)
assert.match(fallback, /name="robots" content="noindex,nofollow"/)
assert.doesNotMatch(fallback, /rel="canonical"/, 'The 404 fallback must not canonicalise to a fake /404 URL')
assert.doesNotMatch(fallback, /property="og:url"/, 'The 404 fallback must not publish a misleading Open Graph URL')

const routeTitles = {
  about: 'About — Pijush Chakraborty',
  experiments: 'Interests — Pijush Chakraborty',
  writing: 'Field notes — Pijush Chakraborty',
  uses: 'Uses — Pijush Chakraborty',
  now: 'Now — Pijush Chakraborty',
  contact: 'Contact — Pijush Chakraborty',
  terms: 'Terms &amp; Conditions — Pijush Chakraborty',
  privacy: 'Privacy Policy — Pijush Chakraborty',
}
for (const [route, title] of Object.entries(routeTitles)) {
  const routeHtml = 'dist/' + route + '/index.html'
  assert.ok(existsSync(routeHtml), 'GitHub Pages must serve /' + route + '/ directly')
  const document = readFileSync(routeHtml, 'utf8')
  assert.ok(document.includes('<title>' + title + '</title>'), '/' + route + '/ must have route-specific title metadata')
  assert.ok(document.includes('https://pijush.runs-on.dev/' + route), '/' + route + '/ must have a canonical URL')
  assert.ok(document.includes('property="og:image"'), '/' + route + '/ must have an Open Graph image')
  assert.ok(document.includes('name="twitter:image"'), '/' + route + '/ must have a Twitter image')
  assert.ok(document.includes('property="og:title" content="' + title + '"'), '/' + route + '/ must have a route-specific social title')
}

assert.ok(cssAssets.length >= 2, 'Homepage and interior-page styles should be emitted as separate CSS assets')
assert.ok(jsAssets.length > 0, 'The app must emit JavaScript')
const css = cssAssets.map(name => readFileSync(assetsPath + '/' + name, 'utf8')).join('\n')
const totalCssBytes = cssAssets.reduce((total, name) => total + statSync(assetsPath + '/' + name).size, 0)
assert.ok(totalCssBytes > 7000, 'The emitted stylesheets must contain the complete design system')
for (const selector of ['reference-home', 'reference-index-grid', 'reference-now', 'reference-connect']) {
  assert.ok(css.includes(selector), 'Missing design styling: ' + selector)
}
assert.ok(css.includes('editorial-page'), 'Interior-page styles must remain in the lazy-loaded stylesheet')
const initialCssLinks = [...html.matchAll(/<link[^>]+href="([^"]+\.css)"/g)].map(match => match[1])
assert.ok(initialCssLinks.length > 0, 'The homepage must load its own stylesheet')
const initialCss = initialCssLinks.map(href => readFileSync('dist' + href, 'utf8')).join('\n')
assert.ok(initialCss.includes('reference-home'), 'The homepage stylesheet must include its editorial design')
assert.ok(!initialCss.includes('editorial-page'), 'The homepage must not eagerly download interior-page styles')
const js = jsAssets.map(name => readFileSync(assetsPath + '/' + name, 'utf8')).join('\n')
assert.ok(js.includes('Building tools for the web'), 'The homepage must match the PIJUSH reference headline')
assert.ok(js.includes('Main navigation'), 'The homepage and interior pages must expose consistent primary navigation')
assert.ok(js.includes('Pijush Chakraborty'), 'The shared interior header must use the homepage identity')

assert.ok(!js.includes('Web applications'), 'The removed Building section must not appear on the homepage')
assert.ok(!js.includes('>Building</h2>'), 'The removed Building heading must not appear on the homepage')
for (const phrase of ['Pijush', 'systems people depend on', 'independent judgement', 'strengthening the fundamentals', 'Will AI end the world before 2030?', 'Are we still thinking for ourselves?', 'The future of intelligence is not a contest', 'Understanding technology, not just using it', 'The quiet responsibility of building software', 'The Internet Is Becoming Less Human', 'github.com/TEJAS-MK2']) {
  assert.ok(js.includes(phrase), 'Missing site content: ' + phrase)
}
for (const route of ['/about', '/experiments', '/writing', '/uses', '/now', '/contact', '/terms', '/privacy']) {
  assert.ok(js.includes(route), 'Missing route: ' + route)
}
assert.doesNotMatch(js, /Agent mode|reference-agent-view|GitHubTimeline|reference-timeline/, 'The removed agent control and project catalogue must not ship')
assert.doesNotMatch(js, /supabase-js|supabase\.co/, 'The portfolio must not ship a Supabase integration')

assert.ok(existsSync('dist/reading-progress.js'), 'The accessible reading progress script must be copied to production')
const readingProgressScript = readFileSync('dist/reading-progress.js', 'utf8')
assert.ok(readingProgressScript.includes('pijush:reading-progress:v1'), 'Article reading progress must persist locally')
assert.ok(readingProgressScript.includes('#continue-reading'), 'Articles must support resume links')
assert.ok(readingProgressScript.includes('localStorage.setItem'), 'Reading progress must be saved for the archive')
assert.ok(existsSync('dist/styles.css'), 'The reference writing stylesheet must be copied to production')
const expectedEssays = [
  "accessibility-is-not-a-finishing-touch.html",
  "ai-before-2030.html",
  "future-of-human-judgement.html",
  "internet-becoming-less-human.html",
  "quiet-responsibility-of-software.html",
  "riemann-hypothesis-ai-and-prime-numbers.html",
  "thinking-for-ourselves.html",
  "understanding-technology.html",
  "what-a-good-interface-leaves-out.html"
]
const actualEssays = readdirSync('dist/writing').filter(name => name.endsWith('.html') && name !== 'index.html').sort()
assert.deepEqual(actualEssays, [...expectedEssays].sort(), 'Production must contain exactly the nine published essays')
assert.ok(existsSync('dist/sitemap.xml'), 'The generated sitemap must be copied to production')
const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
assert.equal((sitemap.match(/<url>/g) || []).length, 18, 'Sitemap must contain nine site routes and nine essays')
assert.match(sitemap, /<loc>https:\/\/pijush\.runs-on\.dev\/writing<\/loc><lastmod>2026-12-21<\/lastmod>/)
for (const article of expectedEssays) {
  assert.ok(sitemap.includes('https://pijush.runs-on.dev/writing/' + article), 'Sitemap must include ' + article)
  const articlePath = 'dist/writing/' + article
  assert.ok(existsSync(articlePath), 'The reference writing page must be served directly: ' + article)
  const articleHtml = readFileSync(articlePath, 'utf8')
  assert.ok(articleHtml.includes('https://pijush.runs-on.dev/writing/'), 'The article canonical URL must use the custom domain')
  assert.ok(articleHtml.includes('property="og:image"'), 'Every essay must include an Open Graph image')
  assert.ok(articleHtml.includes('name="twitter:image"'), 'Every essay must include a Twitter image')
  const articleSchemaStart = articleHtml.indexOf('<script type="application/ld+json">')
  const articleSchemaContentStart = articleHtml.indexOf('>', articleSchemaStart) + 1
  const articleSchemaContentEnd = articleHtml.indexOf('</script>', articleSchemaContentStart)
  assert.ok(articleSchemaStart >= 0 && articleSchemaContentEnd > articleSchemaContentStart, 'Every essay must include structured data')
  const articleSchema = JSON.parse(articleHtml.slice(articleSchemaContentStart, articleSchemaContentEnd))
  assert.equal(articleSchema['@type'], 'BlogPosting')
  assert.ok(articleSchema.image.startsWith('https://d2ol7oe51mr4n9.cloudfront.net/'))
  assert.ok(articleHtml.includes('Sources and further reading'), 'Every essay must provide its research trail')
  assert.ok(articleHtml.includes('<progress class="reading-progress"'), 'Every essay must expose reading progress')
  assert.ok(articleHtml.includes('reading-progress.js'), 'Every essay must load the reading progress script')
}
const essayOne = readFileSync('dist/writing/future-of-human-judgement.html', 'utf8')
const essayTwo = readFileSync('dist/writing/understanding-technology.html', 'utf8')
assert.match(essayOne, /OECD/)
assert.match(essayOne, /human judgement/i)
assert.match(essayTwo, /digital literacy/i)
assert.match(essayTwo, /OECD/)

const newEssay = readFileSync('dist/writing/quiet-responsibility-of-software.html', 'utf8')
assert.match(newEssay, /OWASP Secure by Design/)
assert.match(newEssay, /NIST Secure Software Development Framework/)
assert.match(newEssay, /What happens when the system fails/)

const guide = readFileSync('dist/llms.txt', 'utf8')
const profile = JSON.parse(readFileSync('dist/profile.json', 'utf8'))
assert.match(guide, /Public GitHub account/)
assert.match(guide, /future-of-human-judgement/)
assert.match(guide, /understanding-technology/)
assert.equal(profile.github_username, 'TEJAS-MK2')
assert.equal(profile.privacy.private_activity_exposed, false)
assert.equal(profile.privacy.interactive_agent, false)
const internetEssay = readFileSync('dist/writing/internet-becoming-less-human.html', 'utf8')
assert.match(internetEssay, /Thales Bad Bot Report/)
assert.match(internetEssay, /Scientific Reports/)
assert.match(internetEssay, /Harvard Kennedy School Misinformation Review/)
assert.match(internetEssay, /Research checked 10 December 2026/)

console.log('PIJUSH production smoke test passed: preserved editorial design, homepage content, all nine essays, research trails, generated sitemap, route metadata and privacy boundaries.')

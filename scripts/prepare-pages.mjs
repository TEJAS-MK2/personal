import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const entry = 'dist/index.html'
assert.ok(existsSync(entry), 'Build the Vite app before preparing GitHub Pages routes')

const routes = {
  about: ['About — Pijush Chakraborty', 'A little context about Pijush and how he approaches learning software.'],
  experiments: ['Interests — Pijush Chakraborty', 'Web interfaces, systems, networks and developer tools.'],
  writing: ['Field notes — Pijush Chakraborty', 'Working notes and observations about learning and building software.'],
  uses: ['Uses — Pijush Chakraborty', 'The tools and environments in Pijush’s current toolkit.'],
  now: ['Now — Pijush Chakraborty', 'A snapshot of what Pijush is currently learning and exploring.'],
  contact: ['Contact — Pijush Chakraborty', 'Get in touch through Pijush’s public profiles.'],
  terms: ['Terms & Conditions — Pijush Chakraborty', 'Terms for using Pijush Chakraborty’s personal website and published writing.'],
  privacy: ['Privacy Policy — Pijush Chakraborty', 'How this personal website handles browser-stored reading preferences, technical requests, and external links.'],
}

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function routeDocument(route, title, description, indexable = true) {
  const url = 'https://pijush.runs-on.dev/' + route
  let html = readFileSync(entry, 'utf8')
  html = html.replace(/<title>[^<]*<\/title>/, '<title>' + escapeAttribute(title) + '</title>')
  const setMeta = (attribute, key, value) => {
    const pattern = new RegExp('<meta\\s+' + attribute + '="' + key + '"\\s+content="[^"]*"\\s*\\/>')
    html = html.replace(pattern, '<meta ' + attribute + '="' + key + '" content="' + escapeAttribute(value) + '" />')
  }
  setMeta('name', 'description', description)
  setMeta('name', 'robots', indexable ? 'index,follow' : 'noindex,nofollow')
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  if (indexable) setMeta('property', 'og:url', url)
  setMeta('property', 'og:image', 'https://d2ol7oe51mr4n9.cloudfront.net/user_3JYUOupfnbfGuibIt7uE53FdEg8/3697d0d4-5f7e-482e-b45d-4126bb77bf9a.webp')
  setMeta('property', 'og:image:secure_url', 'https://d2ol7oe51mr4n9.cloudfront.net/user_3JYUOupfnbfGuibIt7uE53FdEg8/3697d0d4-5f7e-482e-b45d-4126bb77bf9a.webp')
  setMeta('property', 'og:image:type', 'image/webp')
  setMeta('property', 'og:image:width', '1096')
  setMeta('property', 'og:image:height', '1536')
  setMeta('property', 'og:image:alt', 'Portrait of Pijush Chakraborty')
  setMeta('name', 'twitter:image', 'https://d2ol7oe51mr4n9.cloudfront.net/user_3JYUOupfnbfGuibIt7uE53FdEg8/3697d0d4-5f7e-482e-b45d-4126bb77bf9a.webp')
  setMeta('name', 'twitter:image:alt', 'Portrait of Pijush Chakraborty')
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)
  if (indexable) {
    html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, '<link rel="canonical" href="' + url + '" />')
  } else {
    html = html.replace(/<meta property="og:url" content="[^"]*" \/>/, '')
    html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, '')
  }
  return html
}

for (const [route, [title, description]] of Object.entries(routes)) {
  const target = join('dist', route, 'index.html')
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, routeDocument(route, title, description))
}

writeFileSync('dist/404.html', routeDocument('404', 'Page not found — Pijush Chakraborty', 'This page could not be found.', false))
console.log('Prepared ' + Object.keys(routes).length + ' direct GitHub Pages routes with route-specific metadata and a noindex 404 fallback.')

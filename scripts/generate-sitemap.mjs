import assert from 'node:assert/strict'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')
const essayDir = join(publicDir, 'writing')
const sitemapPath = join(publicDir, 'sitemap.xml')
const siteUrl = 'https://pijush.runs-on.dev'

const staticPages = [
  ['/', '2026-12-10'],
  ['/about', '2026-12-10'],
  ['/experiments', '2026-12-10'],
  ['/writing', '2026-12-21'],
  ['/uses', '2026-12-10'],
  ['/now', '2026-12-10'],
  ['/contact', '2026-12-10'],
  ['/terms', '2026-12-21'],
  ['/privacy', '2026-12-21'],
]

function validateDate(value, label) {
  assert.match(value, /^\d{4}-\d{2}-\d{2}$/, label + ' must use YYYY-MM-DD')
  const parsed = new Date(value + 'T00:00:00.000Z')
  assert.ok(Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value, label + ' must be a real calendar date')
  return value
}

function readEssayLastmod(filename) {
  const html = readFileSync(join(essayDir, filename), 'utf8')
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(match, filename + ' must include BlogPosting structured data')
  const schema = JSON.parse(match[1])
  const url = siteUrl + '/writing/' + filename
  assert.equal(schema['@type'], 'BlogPosting', filename + ' must use BlogPosting structured data')
  assert.equal(schema.url, url, filename + ' must have its canonical article URL in structured data')
  assert.equal(schema.mainEntityOfPage?.['@id'], url, filename + ' must agree on its main entity URL')
  return validateDate(schema.dateModified || schema.datePublished, filename + ' last-modified date')
}

const essayFiles = readdirSync(essayDir, { withFileTypes: true })
  .filter(entry => entry.isFile() && entry.name.endsWith('.html'))
  .map(entry => entry.name)
  .sort()

assert.ok(essayFiles.length > 0, 'The sitemap generator requires at least one published essay')

const records = staticPages.map(([path, lastmod]) => ({
  url: siteUrl + (path === '/' ? '/' : path),
  lastmod: validateDate(lastmod, path + ' last-modified date'),
}))
for (const filename of essayFiles) {
  records.push({
    url: siteUrl + '/writing/' + filename,
    lastmod: readEssayLastmod(filename),
  })
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...records.map(record => '  <url><loc>' + record.url + '</loc><lastmod>' + record.lastmod + '</lastmod></url>'),
  '</urlset>',
  '',
].join('\n')

writeFileSync(sitemapPath, xml)
console.log('Generated sitemap with ' + records.length + ' canonical URLs, including ' + essayFiles.length + ' published essays.')

import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { join, resolve } from 'node:path'

const dist = resolve('dist')
const assets = join(dist, 'assets')
const htmlPath = join(dist, 'index.html')
assert.ok(statSync(dist).isDirectory(), 'Run the production build before checking asset budgets')

function collectFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? collectFiles(path) : [path]
  })
}

const builtFiles = collectFiles(assets)
const jsFiles = builtFiles.filter(path => path.endsWith('.js'))
const cssFiles = builtFiles.filter(path => path.endsWith('.css'))
assert.ok(jsFiles.length > 0, 'The production build must emit JavaScript')
assert.ok(cssFiles.length > 0, 'The production build must emit CSS')

const sizeOf = path => statSync(path).size
const gzipSizeOf = path => gzipSync(readFileSync(path), { level: 9 }).length
const sum = values => values.reduce((total, value) => total + value, 0)
const totalJsGzip = sum(jsFiles.map(gzipSizeOf))
const totalCssGzip = sum(cssFiles.map(gzipSizeOf))
const largestJsGzip = Math.max(...jsFiles.map(gzipSizeOf))

const html = readFileSync(htmlPath, 'utf8')
const entry = html.match(/<script[^>]+type="module"[^>]+src="([^"]+)"/)
assert.ok(entry, 'The production HTML must reference an ES module entry point')
const preloads = [...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)].map(match => match[1])
const initialAssets = [...new Set([entry[1], ...preloads])]
const initialJsGzip = sum(initialAssets.map(asset => {
  const path = resolve(dist, asset.replace(/^\//, ''))
  assert.ok(path.startsWith(dist + '/'), 'An initial JavaScript asset must remain inside dist')
  assert.ok(jsFiles.includes(path), 'The HTML references a JavaScript asset that exists in the build')
  return gzipSizeOf(path)
}))

const kib = value => (value / 1024).toFixed(1) + ' KiB'
console.log('Production asset report:')
console.log('  Initial JavaScript (gzip): ' + kib(initialJsGzip))
console.log('  All JavaScript (gzip):     ' + kib(totalJsGzip))
console.log('  Largest JS chunk (gzip):   ' + kib(largestJsGzip))
console.log('  All CSS (gzip):            ' + kib(totalCssGzip))
console.log('  Emitted JS chunks:         ' + jsFiles.length)
console.log('  Emitted CSS files:         ' + cssFiles.length)
console.log('  Raw JS bytes:              ' + sum(jsFiles.map(sizeOf)))
console.log('  Raw CSS bytes:             ' + sum(cssFiles.map(sizeOf)))

assert.ok(initialJsGzip <= 110 * 1024, 'Initial JavaScript must stay below 110 KiB gzip')
assert.ok(totalJsGzip <= 150 * 1024, 'All JavaScript chunks must stay below 150 KiB gzip')
assert.ok(largestJsGzip <= 90 * 1024, 'No single JavaScript chunk may exceed 90 KiB gzip')
assert.ok(totalCssGzip <= 35 * 1024, 'All CSS assets must stay below 35 KiB gzip')

console.log('Production asset budgets passed.')

/**
 * Builds the static site into `public/`.
 *
 * The site's copy lives in `src/lib/copy.ts` as the single source of truth, and the
 * markup lives in `src/lib/render.ts`. This script renders both locales into their
 * own directory so each one is a real page at its own URL, and writes a root index
 * that redirects to the visitor's language.
 *
 *   node src/build.mjs
 */

import { mkdir, writeFile, readFile, copyFile, rm, readdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { renderPage } from './lib/render.ts'

const here = dirname(fileURLToPath(import.meta.url))
const siteRoot = join(here, '..')
const publicDir = join(siteRoot, 'public')

// Start from an empty output directory, so a removed page cannot linger in the build.
await rm(publicDir, { recursive: true, force: true })
await mkdir(join(publicDir, 'zh'), { recursive: true })
await mkdir(join(publicDir, 'en'), { recursive: true })

// The stylesheet is shared by both locales.
await copyFile(join(siteRoot, 'src', 'app', 'globals.css'), join(publicDir, 'globals.css'))
await copyFile(join(siteRoot, 'src', 'favicon.svg'), join(publicDir, 'favicon.svg'))
await copyFile(join(siteRoot, 'src', 'pwa', 'manifest.webmanifest'), join(publicDir, 'manifest.webmanifest'))
await copyFile(join(siteRoot, 'src', 'pwa', 'sw.js'), join(publicDir, 'sw.js'))

// Installers are staged outside public/ so a clean rebuild does not delete them.
// They are only copied into the published site when INCLUDE_INSTALLERS=1: the
// ~550 MB set exceeds the static host's upload limit, so a normal build keeps
// the deploy small and the buttons fall back to the GitHub Releases URLs.
let staged = 0
if (process.env.INCLUDE_INSTALLERS === '1') {
  const releasesDir = join(siteRoot, 'releases')
  const downloadDir = join(publicDir, 'downloads')
  await mkdir(downloadDir, { recursive: true })
  try {
    for (const name of await readdir(releasesDir)) {
      if (name.startsWith('.')) continue
      await copyFile(join(releasesDir, name), join(downloadDir, name))
      staged += 1
    }
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error
  }
}
console.log(`staged installers: ${staged}`)

await writeFile(join(publicDir, 'zh', 'index.html'), renderPage('zh', '/zh'), 'utf8')
await writeFile(join(publicDir, 'en', 'index.html'), renderPage('en', '/en'), 'utf8')

// The root picks a language from the browser, then falls back to English.
const root = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>灵枢 Nexus — 开源的 AI 编排器</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="canonical" href="https://xueao.dev/" />
<script async src="https://cdn.jsdelivr.net/npm/@tencent-ai/workbuddy-analytics@latest/lib/analytics.global.js"></script>
<script>
  // Preserve the hosting sharecode across the language redirect. On a shared
  // preview link the sub-pages are gated; without the query string a brand-new
  // visitor lands on a 403 after being redirected from the root.
  var share = new URLSearchParams(location.search).get('sharecode');
  var suffix = share ? '?sharecode=' + encodeURIComponent(share) : '';
  var lang = (navigator.language || 'en').toLowerCase();
  location.replace((lang.indexOf('zh') === 0 ? '/zh/' : '/en/') + suffix);
</script>
</head>
<body>
<p><a href="/en/">English</a> · <a href="/zh/">中文</a></p>
</body>
</html>
`
await writeFile(join(publicDir, 'index.html'), root, 'utf8')

// A tiny deployment manifest, so a static host knows the routes.
await writeFile(
  join(publicDir, 'routes.json'),
  JSON.stringify({ routes: ['/', '/en/', '/zh/', '/manifest.webmanifest', '/sw.js'] }, null, 2),
  'utf8'
)

const css = await readFile(join(publicDir, 'globals.css'), 'utf8')
console.log(
  `built: /zh/ (${(await readFile(join(publicDir, 'zh', 'index.html'), 'utf8')).length} bytes), ` +
    `/en/ (${(await readFile(join(publicDir, 'en', 'index.html'), 'utf8')).length} bytes), ` +
    `globals.css (${css.length} bytes)`
)

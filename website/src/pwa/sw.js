// Minimal offline cache for the static Nexus site. Installers are served from
// /downloads/ and are deliberately excluded — caching hundreds of MB in the
// browser would waste storage and can break the download.
const CACHE = 'xueao-site-v2'
const SHELL = ['/', '/zh/', '/en/', '/globals.css', '/favicon.svg']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  if (new URL(req.url).pathname.startsWith('/downloads/')) return
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone()
        caches.open(CACHE).then((cache) => cache.put(req, copy))
      }
      return res
    }).catch(() => cached))
  )
})

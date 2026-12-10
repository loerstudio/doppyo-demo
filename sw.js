// generato da scripts/make-sw.mjs
const CACHE = 'doppyo-035bccb6a3'
const FILES = ["./","./assets/allura-latin-400-normal-4sUZKTf1.woff2","./assets/allura-latin-400-normal-DcxZAN6k.woff","./assets/allura-latin-ext-400-normal-CtccLdDz.woff2","./assets/allura-latin-ext-400-normal-DLMC5cc8.woff","./assets/allura-vietnamese-400-normal-CwDpdm6f.woff","./assets/allura-vietnamese-400-normal-DAMfrWGX.woff2","./assets/caveat-cyrillic-400-normal-9cDH9rLW.woff2","./assets/caveat-cyrillic-400-normal-CebvvJET.woff","./assets/caveat-cyrillic-ext-400-normal-3iEGd-c5.woff2","./assets/caveat-cyrillic-ext-400-normal-Cg0RnRQ5.woff","./assets/caveat-latin-400-normal-BzhAQZkN.woff","./assets/caveat-latin-400-normal-D6LQsQ_v.woff2","./assets/caveat-latin-ext-400-normal-D7hBUiug.woff2","./assets/caveat-latin-ext-400-normal-DtiRFvw0.woff","./assets/dancing-script-latin-400-normal--YrtvvVF.woff2","./assets/dancing-script-latin-400-normal-BY5FxJb0.woff","./assets/dancing-script-latin-ext-400-normal-C917Kz-3.woff2","./assets/dancing-script-latin-ext-400-normal-DaWfpMsu.woff","./assets/dancing-script-vietnamese-400-normal-D2srOv8f.woff","./assets/dancing-script-vietnamese-400-normal-lz8MlVep.woff2","./assets/index-CBqRrtpd.js","./assets/index-G7WxLlnS.css","./assets/jsQR-Bl07nzjp.js","./assets/pdf.min-DOSdJXiK.js","./assets/pdf.worker.min-DgRcL-GR.js","./assets/pdf.worker.min-yatZIOMy.mjs","./esempio/registro-esempio.docx","./favicon.svg","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest"]
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('doppyo-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET') return
  const u = new URL(r.url)
  if (u.origin !== location.origin) return // database e servizi esterni: sempre rete
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then((res) => { const cp = res.clone(); caches.open(CACHE).then((c) => c.put('./index.html', cp)); return res }).catch(() => caches.match('./index.html').then((h) => h || caches.match('./'))))
    return
  }
  e.respondWith(caches.match(r, { ignoreVary: true }).then((hit) => hit || fetch(r).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(r, cp)) } return res })))
})

const CACHE = 'contoradar-v3';
const FILES = ['/contoradar/','/contoradar/index.html','/contoradar/comparatore.html','/contoradar/guida-conto-zero-spese.html','/contoradar/blog.html','/contoradar/en/','/contoradar/en/comparatore.html','/contoradar/fr/','/contoradar/fr/comparatore.html','/contoradar/assets/style.css','/contoradar/assets/app.js','/contoradar/assets/data.js','/contoradar/assets/data-real-it.js','/contoradar/assets/pwa.js','/contoradar/assets/logo.svg','/contoradar/manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});

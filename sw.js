// Offline-Zwischenspeicher der Foto-App. Version Ã¤ndert sich mit index.html (web-paket.ps1).
const CACHE = 'fwf-c5d5952952';
const DATEIEN = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fwf-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// zuerst Zwischenspeicher (offline), sonst Netz; Seitenaufrufe ohne Netz bekommen index.html
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch:true }).then(r => r || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
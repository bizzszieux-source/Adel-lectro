const CACHE = 'adel-elec-v2-1-inscription-20261210';
const ASSETS = ["./", "./alternatif.js", "./automatismes.js", "./cours.js", "./dimensionnement.js", "./energies.js", "./favicon.svg", "./icon-192.png", "./icon-512.png", "./index.html", "./index.js", "./logo.svg", "./machines.js", "./maintenance.js", "./manifest.webmanifest", "./protections.js", "./pwa.js", "./qcm.js", "./qr-code.png", "./schemas.js", "./securite.js", "./simulateurs.js", "./style.css"];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url => new Request(url, {cache: 'reload'})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('adel-elec-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') { event.respondWith(fetch(request).catch(() => caches.open(CACHE).then(cache => cache.match('./index.html')))); return; }
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request)).then(cached => cached || fetch(request)));
});

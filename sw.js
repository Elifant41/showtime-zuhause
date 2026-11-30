// Netz zuerst (alle Geräte müssen dieselbe Version haben), Cache nur als Reserve.
const CACHE = 'showtime-v2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('showtime-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    try { const r = await fetch(e.request, { cache: 'no-cache' }); if (r.ok) c.put(e.request.url.split('?')[0], r.clone()); return r; } catch { return (await c.match(e.request.url.split('?')[0])) || Response.error(); }
  }));
});

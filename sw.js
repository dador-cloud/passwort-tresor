// Offline-Speicher: Die App läuft auch ohne Internet.
// Sofort aus dem Speicher laden, im Hintergrund (falls online) still aktualisieren.
const CACHE = 'tresor-v14';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  // Handy: Datei wurde aus OneDrive oder «Downloads» an den Tresor geteilt
  if (e.request.method === 'POST' && new URL(e.request.url).pathname.endsWith('/teilen')){
    e.respondWith((async () => {
      try {
        const f = (await e.request.formData()).get('datei');
        if (f && f.text){ const c = await caches.open('tresor-geteilt'); await c.put('./__geteilt', new Response(await f.text(), {headers:{'x-name': encodeURIComponent(f.name || 'Passwort-Tresor.json')}})); }
      } catch {}
      return Response.redirect('./?geteilt=1', 303);
    })());
    return;
  }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});

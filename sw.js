// Keeps Hands Off working with bad or no Wi-Fi.
// The page: try the network first so updates show up, fall back to the saved copy.
// Voice clips: saved the first time they're played (or with "Save these voices for offline").
const APP = 'hands-off-app-v4';
const VOICES = 'hands-off-voices-v1'; // bump this if a clip with the same name ever gets re-recorded
const CORE = ['./', 'index.html', 'manifest.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(APP).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== APP && k !== VOICES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  // the Focus Pet sync server and anything else off-site go straight to the network
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/v/')) {
    e.respondWith(caches.open(VOICES).then(async (c) => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    }));
    return;
  }
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(APP).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('index.html')))
  );
});

// فَرْز Service Worker
// Strategy: network-first for the app shell and code (so updates actually
// reach installed PWAs), cache fallback for offline use, and
// stale-while-revalidate for icons. The previous cache-first version could
// pin users to an old app.js/index.html indefinitely.
const CACHE_NAME = 'farz-pwa-v6';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

function cachePut(req, res) {
  if (res && res.ok && res.type === 'basic') {
    const clone = res.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
  }
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  const isNavigation = req.mode === 'navigate';
  const isCode = /\.(?:html|js|css|webmanifest)$/.test(url.pathname) || url.pathname.endsWith('/');

  if (isNavigation || isCode) {
    // Network-first: fresh code when online, cached shell when offline.
    event.respondWith(
      fetch(req)
        .then((res) => cachePut(req, res))
        .catch(async () => {
          const cached = await caches.match(req, { ignoreSearch: true });
          if (cached) return cached;
          if (isNavigation) return caches.match('./index.html');
          return new Response('', { status: 504, statusText: 'Offline' });
        })
    );
    return;
  }

  // Icons and other static assets: stale-while-revalidate.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => cachePut(req, res))
        .catch(() => cached);
      return cached || network;
    })
  );
});

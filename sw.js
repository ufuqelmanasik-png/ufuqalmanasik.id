/* Ufuq Almanasik Service Worker — Network-First HTML, Stale-While-Revalidate Modular Assets, bypass /api/ */
const CACHE_NAME = 'ufuq-static-v16';
const PRECACHE_URLS = [
  '/offline.html',
  '/manifest.json',
  '/assets/pages.css?v=20261226i',
  '/assets/css/base.css?v=20261226i',
  '/assets/css/theme.css?v=20261226i',
  '/assets/img/brand-logo.webp',
  '/assets/img/logo-lockup.png',
  '/assets/img/bright-umrah-logo.png',
  '/assets/icon-192.png',
  '/assets/logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  // Navigasi halaman HTML: selalu coba jaringan dulu agar konten CMS & versi terbaru tampil
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('/offline.html')))
    );
    return;
  }

  // Aset statis modular (CSS, JS, gambar): cache dulu sambil perbarui di latar belakang
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});

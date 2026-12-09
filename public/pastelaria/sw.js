const CACHE_NAME = 'sabor-pastelaria-pwa-v1';

const PRECACHE_URLS = [
  '/pastelaria',
  '/pastelaria/manifest.webmanifest',
  '/pastelaria/icon-192.png',
  '/pastelaria/icon-512.png',
  '/pastelaria/apple-touch-icon.png',
  '/images/logo-sabor-dos-coracoes.webp',
  '/images/pastelaria/pastel-hero.webp',
  '/images/pastelaria/pastel-carne.webp',
  '/images/pastelaria/pastel-queijo.webp',
  '/images/pastelaria/pastel-especial.webp',
  '/images/pastelaria/pastel-doce.webp',
  '/images/pastelaria/pao-de-queijo.webp',
  '/images/pastelaria/bebidas.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('sabor-pastelaria-pwa-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept factory video files or non-pastelaria HTML pages
  if (url.pathname.startsWith('/videos/')) return;
  if (
    request.mode === 'navigate' &&
    !url.pathname.startsWith('/pastelaria')
  ) {
    return;
  }

  // Network-first for /pastelaria SPA shell navigation so offline opens cached menu safely
  if (request.mode === 'navigate' && url.pathname.startsWith('/pastelaria')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/pastelaria', copy));
          }
          return response;
        })
        .catch(() => caches.match('/pastelaria'))
    );
    return;
  }

  // Stale-while-revalidate strictly for Pastelaria images, manifest, icons, and Vite app bundle assets
  const isCacheableStatic =
    url.pathname.startsWith('/pastelaria/') ||
    url.pathname.startsWith('/images/pastelaria/') ||
    url.pathname.startsWith('/assets/') ||
    url.pathname === '/images/logo-sabor-dos-coracoes.webp';

  if (!isCacheableStatic) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});

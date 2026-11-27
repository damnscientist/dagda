/* Service worker de la Feuille de Dagda : rend le site utilisable sans réseau.
   - La page (index.html) : réseau d'abord, pour recevoir les mises à jour, puis cache si hors ligne.
   - Le reste (polices, icônes, manifeste) : cache d'abord.
   Changer VERSION à chaque modification de la liste ASSETS ou des fichiers mis en cache. */
const VERSION = 'dagda-v1';

const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'fonts/fonts.css',
  'fonts/bungee-shade-400-latin-ext.woff2',
  'fonts/bungee-shade-400-latin.woff2',
  'fonts/domine-700-latin-ext.woff2',
  'fonts/domine-700-latin.woff2',
  'fonts/poppins-400-latin-ext.woff2',
  'fonts/poppins-400-latin.woff2',
  'fonts/poppins-500-latin-ext.woff2',
  'fonts/poppins-500-latin.woff2',
  'fonts/poppins-600-latin-ext.woff2',
  'fonts/poppins-600-latin.woff2',
  'fonts/poppins-700-latin-ext.woff2',
  'fonts/poppins-700-latin.woff2',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((cache) => cache.put('index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});

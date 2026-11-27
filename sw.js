/* Service worker de la Feuille de Dagda : rend le site utilisable sans réseau.
   - La page (index.html) : réseau d'abord pour recevoir les mises à jour, mais au-delà de
     3 secondes (réseau faible) on sert la copie en cache, et le réseau la rafraîchit en arrière-plan.
   - Le reste (polices, icônes, manifeste) : cache d'abord.
   Changer VERSION à chaque modification de la liste ASSETS ou des fichiers mis en cache.
   Le nom commence par PREFIX : l'origine github.io est partagée avec les autres sites du compte,
   on ne touche donc qu'à nos propres caches. */
const PREFIX = 'dagda-';
const VERSION = PREFIX + 'v2';
const NAV_TIMEOUT = 3000;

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
      /* cache: 'reload' contourne le cache HTTP (max-age de GitHub Pages) : pas de vieille copie figée. */
      .then((cache) => cache.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    /* Seule la page de l'appli est gardée sous la clé index.html : ouvrir un autre fichier
       (licence, icône…) ne doit jamais remplacer la feuille hors ligne. */
    const scope = new URL(self.registration.scope).pathname;
    const isApp = url.pathname === scope || url.pathname === scope + 'index.html';
    const network = fetch(req).then((res) => {
      const type = res.headers.get('content-type') || '';
      if (isApp && res.ok && type.includes('text/html')) {
        const copy = res.clone();
        event.waitUntil(caches.open(VERSION).then((cache) => cache.put('index.html', copy)));
      }
      return res;
    });
    if (!isApp) {
      event.respondWith(network.catch(() => caches.match(req)));
      return;
    }
    const cached = () => caches.match('index.html').then((r) => r || caches.match('./'));
    const timeout = new Promise((resolve) => setTimeout(resolve, NAV_TIMEOUT)).then(cached);
    /* Une erreur serveur (5xx de GitHub Pages…) ne doit pas masquer la copie en cache. */
    const networkOk = network.then((res) => (res.ok ? res : cached().then((r) => r || res)));
    event.respondWith(
      Promise.race([networkOk, timeout])
        .then((res) => res || networkOk)
        .catch(() => cached().then((r) => r || networkOk))
    );
    event.waitUntil(network.then(() => {}, () => {}));
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          event.waitUntil(caches.open(VERSION).then((cache) => cache.put(req, copy)));
        }
        return res;
      });
    })
  );
});
